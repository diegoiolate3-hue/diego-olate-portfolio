import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Conversion formulas for OKLAB/OKLCH to RGB/RGBA for compatible PDF renders in html2canvas
function oklabToRgb(L: number, a: number, b: number, alpha = 1): string {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855414 * b;
  
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  
  const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const b_val = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
  
  const f = (x: number) => (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
  
  const r_byte = Math.min(255, Math.max(0, Math.round(f(r) * 255)));
  const g_byte = Math.min(255, Math.max(0, Math.round(f(g) * 255)));
  const b_byte = Math.min(255, Math.max(0, Math.round(f(b_val) * 255)));
  
  if (alpha === 1) {
    return `rgb(${r_byte},${g_byte},${b_byte})`;
  } else {
    return `rgba(${r_byte},${g_byte},${b_byte},${alpha})`;
  }
}

function oklchToRgb(L: number, C: number, H: number, alpha = 1): string {
  const hRad = (H * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);
  return oklabToRgb(L, a, b, alpha);
}

function parseOklchMatch(match: string): string {
  try {
    const inner = match.substring(6, match.length - 1).trim();
    const parts = inner.split(/[\s,/]+/).filter(Boolean);
    if (parts.length >= 3) {
      const L = parts[0].endsWith('%') ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
      const C = parts[1].endsWith('%') ? parseFloat(parts[1]) / 100 : parseFloat(parts[1]);
      const H = parseFloat(parts[2]);
      const A = parts[3] ? (parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])) : 1;
      return oklchToRgb(L, C, H, A);
    }
  } catch (e) {
    // Ignore error and use default fallback
  }
  return 'rgb(79, 70, 229)';
}

function parseOklabMatch(match: string): string {
  try {
    const inner = match.substring(6, match.length - 1).trim();
    const parts = inner.split(/[\s,/]+/).filter(Boolean);
    if (parts.length >= 3) {
      const L = parts[0].endsWith('%') ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
      const a = parts[1].endsWith('%') ? parseFloat(parts[1]) / 100 : parseFloat(parts[1]);
      const b = parts[2].endsWith('%') ? parseFloat(parts[2]) / 100 : parseFloat(parts[2]);
      const A = parts[3] ? (parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])) : 1;
      return oklabToRgb(L, a, b, A);
    }
  } catch (e) {
    // Ignore error and use default fallback
  }
  return 'rgb(79, 70, 229)';
}

function sanitizeCSS(cssText: string): string {
  if (!cssText) return '';
  let sanitized = cssText;
  
  // Replace OKLCH occurrences
  sanitized = sanitized.replace(/oklch\([^)]+\)/gi, (match) => {
    return parseOklchMatch(match);
  });

  // Replace OKLAB occurrences
  sanitized = sanitized.replace(/oklab\([^)]+\)/gi, (match) => {
    return parseOklabMatch(match);
  });

  return sanitized;
}

// Monkeypatch helper for window.getComputedStyle to translate oklch/oklab to standard rgb/rgba dynamically
function patchWindowGetComputedStyle(win: Window): () => void {
  const originalGetComputedStyle = win.getComputedStyle;
  
  win.getComputedStyle = function (elt: Element, pseudoElt?: string | null): CSSStyleDeclaration {
    const style = originalGetComputedStyle.call(win, elt, pseudoElt);
    return new Proxy(style, {
      get(target, prop) {
        if (prop === 'getPropertyValue') {
          return function(propertyName: string) {
            const originalVal = target.getPropertyValue(propertyName);
            if (originalVal && (originalVal.toLowerCase().includes('oklch') || originalVal.toLowerCase().includes('oklab'))) {
              return sanitizeCSS(originalVal);
            }
            return originalVal;
          };
        }
        const value = Reflect.get(target, prop);
        if (typeof value === 'string') {
          if (value.toLowerCase().includes('oklch') || value.toLowerCase().includes('oklab')) {
            return sanitizeCSS(value);
          }
        } else if (typeof value === 'function') {
          return value.bind(target);
        }
        return value;
      }
    });
  };

  return () => {
    win.getComputedStyle = originalGetComputedStyle;
  };
}

export default function CVPage() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('cv-sheet');
    if (!element) return;

    const unpatchMain = patchWindowGetComputedStyle(window);
    const disabledElements: { element: HTMLStyleElement | HTMLLinkElement; originalDisabled: boolean }[] = [];
    let tempStyle: HTMLStyleElement | null = null;

    try {
      setIsGenerating(true);

      // Collect all stylesheets on the page and sanitize them
      const sanitizedStyles: string[] = [];
      
      // Sanitize inline stylesheets
      const styleElements = Array.from(document.querySelectorAll('style')) as HTMLStyleElement[];
      for (const style of styleElements) {
        if (style.textContent) {
          sanitizedStyles.push(sanitizeCSS(style.textContent));
          disabledElements.push({ element: style, originalDisabled: style.disabled });
          style.disabled = true;
        }
      }

      // Sanitize external stylesheets
      const linkElements = Array.from(document.querySelectorAll('link[rel="stylesheet"]')) as HTMLLinkElement[];
      for (const link of linkElements) {
        try {
          const response = await fetch(link.href);
          if (response.ok) {
            const cssText = await response.text();
            sanitizedStyles.push(sanitizeCSS(cssText));
          }
          disabledElements.push({ element: link, originalDisabled: link.disabled });
          link.disabled = true;
        } catch (err) {
          console.warn('Failed to fetch external stylesheet:', link.href, err);
        }
      }

      // Create a temporary single sanitized style element with standard RGB colors only
      tempStyle = document.createElement('style');
      tempStyle.textContent = sanitizedStyles.join('\n');
      document.head.appendChild(tempStyle);

      // Create a canvas with high scale for vector-like text clarity and exact A4 bounds
      const canvas = await html2canvas(element, {
        width: 794,
        height: 1123,
        scale: 3, // Very high resolution for clean text
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          // Set body and document element dimensions in the clone to guarantee no clipping
          if (clonedDoc.body) {
            clonedDoc.body.style.width = '794px';
            clonedDoc.body.style.height = '1123px';
            clonedDoc.body.style.margin = '0px';
            clonedDoc.body.style.padding = '0px';
          }
          const clonedHtml = clonedDoc.documentElement;
          if (clonedHtml) {
            clonedHtml.style.width = '794px';
            clonedHtml.style.height = '1123px';
            clonedHtml.style.margin = '0px';
            clonedHtml.style.padding = '0px';
          }

          // Monkeypatch cloned window's getComputedStyle too
          if (clonedDoc.defaultView) {
            patchWindowGetComputedStyle(clonedDoc.defaultView);
          }

          // Remove all default stylesheets in cloned document that might contain unparsed colors
          const links = clonedDoc.querySelectorAll('link[rel="stylesheet"]');
          links.forEach(link => link.remove());

          const inlineStyles = clonedDoc.querySelectorAll('style');
          inlineStyles.forEach(style => style.remove());

          // Inject sanitized stylesheets
          const styleElement = clonedDoc.createElement('style');
          styleElement.textContent = tempStyle?.textContent || '';
          clonedDoc.head.appendChild(styleElement);

          const clonedElement = clonedDoc.getElementById('cv-sheet');
          if (clonedElement) {
            clonedElement.style.borderRadius = '0px';
            clonedElement.style.border = 'none';
            clonedElement.style.width = '794px';
            clonedElement.style.height = '1123px';
            clonedElement.style.minHeight = '1123px';
            clonedElement.style.maxHeight = '1123px';
            clonedElement.style.margin = '0px';
            clonedElement.style.padding = '0px';

            // Ensure grid has correct columns
            const gridContainer = clonedElement.querySelector('.grid');
            if (gridContainer) {
              gridContainer.classList.remove('grid-cols-1');
              gridContainer.classList.add('grid-cols-12');
              (gridContainer as HTMLElement).style.minHeight = '1115px';
              (gridContainer as HTMLElement).style.height = '1115px';
              (gridContainer as HTMLElement).style.maxHeight = '1115px';
            }

            // Correct Left Sidebar layout inside clone
            const leftSidebar = clonedElement.querySelector('.col-span-4, .md\\:col-span-4');
            if (leftSidebar) {
              leftSidebar.classList.remove('md:col-span-4');
              leftSidebar.classList.add('col-span-4');
              (leftSidebar as HTMLElement).style.height = '1115px';
              (leftSidebar as HTMLElement).style.maxHeight = '1115px';
              (leftSidebar as HTMLElement).style.padding = '24px';
              (leftSidebar as HTMLElement).style.display = 'flex';
              (leftSidebar as HTMLElement).style.flexDirection = 'column';
              (leftSidebar as HTMLElement).style.justifyContent = 'space-between';
              (leftSidebar as HTMLElement).style.boxSizing = 'border-box';

              // Optimize spacing for left sidebar elements to prevent clipping
              const profileImg = leftSidebar.querySelector('.relative.w-32.h-32') as HTMLElement;
              if (profileImg) {
                profileImg.style.width = '96px';
                profileImg.style.height = '96px';
                profileImg.style.minWidth = '96px';
                profileImg.style.minHeight = '96px';
                profileImg.style.marginBottom = '12px';
              }

              const titleBlock = leftSidebar.querySelector('.text-center.md\\:text-left.mb-8') as HTMLElement;
              if (titleBlock) {
                titleBlock.style.marginBottom = '12px';
              }

              const contactBlock = leftSidebar.querySelector('.space-y-4.mb-8') as HTMLElement;
              if (contactBlock) {
                contactBlock.style.marginBottom = '12px';
                const contactItems = contactBlock.querySelectorAll('.flex.items-center.gap-3');
                contactItems.forEach(item => {
                  (item as HTMLElement).style.marginBottom = '4px';
                });
              }

              const specialtiesBlock = leftSidebar.querySelector('.mb-8:has(h3)') as HTMLElement;
              if (specialtiesBlock) {
                specialtiesBlock.style.marginBottom = '12px';
                const list = specialtiesBlock.querySelector('.space-y-2');
                if (list) {
                  list.classList.remove('space-y-2');
                  list.classList.add('space-y-1');
                }
              }

              const toolsBlock = leftSidebar.querySelector('.flex.flex-wrap.gap-2')?.parentElement as HTMLElement;
              if (toolsBlock) {
                toolsBlock.style.marginBottom = '12px';
              }

              const headers = leftSidebar.querySelectorAll('h3');
              headers.forEach(header => {
                (header as HTMLElement).style.marginBottom = '6px';
              });
            }

            // Correct Right Column layout inside clone
            const rightColumn = clonedElement.querySelector('.col-span-8, .md\\:col-span-8');
            if (rightColumn) {
              rightColumn.classList.remove('md:col-span-8');
              rightColumn.classList.add('col-span-8');
              (rightColumn as HTMLElement).style.height = '1115px';
              (rightColumn as HTMLElement).style.maxHeight = '1115px';
              (rightColumn as HTMLElement).style.padding = '32px';
              (rightColumn as HTMLElement).style.display = 'flex';
              (rightColumn as HTMLElement).style.flexDirection = 'column';
              (rightColumn as HTMLElement).style.justifyContent = 'space-between';
              (rightColumn as HTMLElement).style.boxSizing = 'border-box';
            }
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');

      // Standard A4 sheet dimensions in mm
      const pdfWidth = 210;
      const pdfHeight = 297;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Fit the crisp canvas render precisely to standard A4 sheet size
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Diego_Olate_CV.pdf');
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      unpatchMain();
      // Re-enable and clean up the original stylesheets
      if (tempStyle) {
        tempStyle.remove();
      }
      disabledElements.forEach(({ element, originalDisabled }) => {
        element.disabled = originalDisabled;
      });
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-low py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0">
      {/* Floating Action Bar - Hidden on print */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-outline-variant/20 print:hidden">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-outline hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Volver al Portfolio
        </Link>
        <div className="flex flex-wrap gap-3 justify-end w-full sm:w-auto">
          <Link
            to="/portfolio-pdf"
            className="flex-1 sm:flex-none bg-secondary text-primary px-4 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-1.5 hover:opacity-90 transition-all active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
            Portfolio Completo (.PDF)
          </Link>
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="flex-1 sm:flex-none bg-primary text-on-primary px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md shadow-primary/10 disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 text-on-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generando PDF...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">download_for_offline</span>
                Descargar PDF Directo
              </>
            )}
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 sm:flex-none bg-surface-container-high text-on-surface px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-all active:scale-95 border border-outline-variant/30"
          >
            <span className="material-symbols-outlined text-sm">print</span>
            Imprimir / Guardar (Nativo)
          </button>
        </div>
      </div>

      {/* Main CV Sheet Container */}
      <div 
        id="cv-sheet"
        className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-outline-variant/20 print:shadow-none print:border-none print:rounded-none"
        style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        {/* Top Decorative Border for Screen, hidden/clean for print */}
        <div className="h-2 bg-secondary w-full print:h-1"></div>

        <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12 min-h-[1100px]">
          {/* LEFT COLUMN / SIDEBAR (35%) */}
          <div className="md:col-span-4 print:col-span-4 bg-primary text-on-primary p-8 flex flex-col justify-between print:p-6 print:bg-black print:text-white">
            <div>
              {/* Profile Image with frame */}
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-secondary shadow-lg print:w-28 print:h-28 print:mb-4">
                <img 
                  src="/profile.png" 
                  alt="Diego Olate" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title & Contact */}
              <div className="text-center md:text-left print:text-left mb-8 print:mb-6">
                <h2 className="font-headline font-black text-2xl tracking-tighter text-white mb-1">DIEGO OLATE.</h2>
                <p className="text-secondary font-sans text-xs uppercase font-bold tracking-widest mb-4">Estratega Digital</p>
                <div className="h-[1px] bg-white/20 w-full mb-4"></div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 print:space-y-3 mb-8 print:mb-6 text-sm">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">mail</span>
                  <a href="mailto:diegoiolate3@gmail.com" className="hover:text-secondary transition-colors text-xs print:text-[11px]">
                    diegoiolate3@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">call</span>
                  <a href="tel:+34674250674" className="hover:text-secondary transition-colors text-xs print:text-[11px]">
                    +34 674 250 674
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">location_on</span>
                  <span className="text-xs print:text-[11px]">Málaga, España</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">link</span>
                  <a href="https://linkedin.com/in/diego-olate" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors text-xs print:text-[11px]">
                    linkedin.com/in/diego-olate
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-lg">alternate_email</span>
                  <span className="text-xs print:text-[11px]">@diegoiolate3</span>
                </div>
              </div>

              {/* Core Skills */}
              <div className="mb-8 print:mb-6">
                <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-secondary mb-3">Especialidades</h3>
                <div className="space-y-2">
                  {[
                    'Gestión de Redes Sociales',
                    'Content Strategy',
                    'Paid Media (FB/IG Ads)',
                    'Producción Audiovisual',
                    'E-commerce & Shopify UI',
                    'Análisis de Datos Retail'
                  ].map((skill, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                      <span className="text-xs print:text-[11px] font-medium opacity-90">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Digital Ecosystem */}
              <div className="mb-8 print:mb-6">
                <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-secondary mb-3">Herramientas</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Canva Pro',
                    'CapCut 4K',
                    'Gemini AI',
                    'Magnific AI',
                    'Ableton Live (Audio)',
                    'Meta Business',
                    'TikTok Creator',
                    'Shopify'
                  ].map((tool, index) => (
                    <span 
                      key={index}
                      className="px-2.5 py-1 bg-white/10 rounded-md text-[10px] font-bold uppercase tracking-wider print:bg-white/20 print:text-white"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Languages Block */}
            <div className="border-t border-white/20 pt-4 print:pt-3">
              <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-secondary mb-2">Idiomas</h3>
              <p className="text-xs print:text-[11px]"><strong className="text-white">Español:</strong> Nativo</p>
              <p className="text-xs print:text-[11px]"><strong className="text-white">Inglés:</strong> Profesional</p>
            </div>
          </div>

          {/* RIGHT COLUMN / MAIN BODY (65%) */}
          <div className="md:col-span-8 print:col-span-8 p-10 print:p-8 flex flex-col justify-between">
            <div>
              {/* Professional Profile */}
              <div className="mb-8 print:mb-6">
                <h1 className="font-headline font-black text-4xl print:text-3xl tracking-tight text-primary mb-3">DIEGO OLATE</h1>
                <p className="text-on-surface-variant font-medium text-sm print:text-xs tracking-wide uppercase text-outline">Estratega Digital & Consultor de Retail</p>
                <div className="h-[2px] bg-secondary w-16 mt-3 mb-6 print:mb-4"></div>
                <p className="text-on-surface-variant text-sm print:text-xs leading-relaxed">
                  Estratega digital con profunda experiencia en el ecosistema retail. Especialista en fusionar creatividad visual avanzada y análisis de datos cuantitativos para generar contenido de alto impacto que conecta emocionalmente y convierte eficazmente. Experto en optimización del recorrido del cliente desde la idea inicial hasta la conversión final de venta.
                </p>
              </div>

              {/* Experience */}
              <div className="mb-8 print:mb-6">
                <h3 className="font-headline font-black text-lg tracking-tight text-primary mb-4 pb-2 border-b border-outline-variant/30 uppercase">Experiencia Profesional</h3>
                
                <div className="space-y-6 print:space-y-4">
                  {/* Job 1 */}
                  <div className="relative pl-4 border-l-2 border-secondary/50">
                    <div className="flex justify-between items-start flex-wrap gap-1 mb-2">
                      <h4 className="font-headline font-bold text-base print:text-sm text-primary">Consultor y Estratega Digital Freelance</h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-surface-container-high px-2 py-0.5 rounded text-outline">2023 - Presente</span>
                    </div>
                    <p className="text-xs font-semibold text-outline mb-2">Retail & E-commerce, Remoto / Málaga</p>
                    <ul className="text-xs print:text-[11px] text-on-surface-variant space-y-1.5 list-disc pl-4 leading-relaxed">
                      <li>Liderazgo y ejecución de la transformación digital de marcas físicas a plataformas online.</li>
                      <li>Creación de estrategias integrales de redes sociales (Instagram, TikTok) orientadas a la venta directa.</li>
                      <li>Diseño y desarrollo de plataformas B2B No-code personalizadas con arquitectura ágil y escalable.</li>
                    </ul>
                  </div>

                  {/* Job 2 */}
                  <div className="relative pl-4 border-l-2 border-secondary/50">
                    <div className="flex justify-between items-start flex-wrap gap-1 mb-2">
                      <h4 className="font-headline font-bold text-base print:text-sm text-primary">Creador de Contenido & Media Buyer</h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-surface-container-high px-2 py-0.5 rounded text-outline">2021 - 2023</span>
                    </div>
                    <p className="text-xs font-semibold text-outline mb-2">Especialista en Canales Digitales</p>
                    <ul className="text-xs print:text-[11px] text-on-surface-variant space-y-1.5 list-disc pl-4 leading-relaxed">
                      <li>Producción in situ y edición avanzada de contenidos en video vertical logrando alcances orgánicos de más de 1M de vistas.</li>
                      <li>Planificación, segmentación y análisis de campañas de Paid Media (Meta Ads) con retornos de inversión promedio optimizados.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Featured Case Studies */}
              <div className="mb-8 print:mb-6">
                <h3 className="font-headline font-black text-lg tracking-tight text-primary mb-4 pb-2 border-b border-outline-variant/30 uppercase">Casos de Éxito & Impacto</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4">
                  {/* Case 1 */}
                  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 print:bg-white print:border print:p-3">
                    <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary mb-1">Samoy Nostrum</h4>
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">Transformación Digital B2B</p>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Lideré la migración completa de ventas de pedidos manuales a un portal mayorista automatizado en Shopify. Diseñé el portal y optimicé el catálogo con Canva, logrando mejorar un <strong className="text-primary">+150% de ROI medio por cliente</strong>.
                    </p>
                  </div>

                  {/* Case 2 */}
                  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 print:bg-white print:border print:p-3">
                    <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary mb-1">Impacto Medible</h4>
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">Decisiones de Negocio Basadas en Datos</p>
                    <p className="text-[11px] text-on-surface-variant leading-relaxed">
                      Desplegué tableros interactivos en tiempo real unificando métricas de rendimiento comercial y campañas publicitarias. Esta solución facilitó optimizar presupuestos publicitarios de conversión y acelerar la rotación del inventario de retail.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Metrics Footer */}
            <div className="border-t border-outline-variant/30 pt-6 print:pt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-headline font-black text-2xl print:text-xl text-primary">50+</p>
                <p className="font-sans text-[8px] print:text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Marcas Retail</p>
              </div>
              <div>
                <p className="font-headline font-black text-2xl print:text-xl text-primary">1M+</p>
                <p className="font-sans text-[8px] print:text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Alcance Orgánico</p>
              </div>
              <div>
                <p className="font-headline font-black text-2xl print:text-xl text-primary">150%</p>
                <p className="font-sans text-[8px] print:text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Avg. ROI Cliente</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
