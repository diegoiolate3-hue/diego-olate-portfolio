import { useState } from 'react';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { patchWindowGetComputedStyle, prepareSanitizedStyles } from '../utils/pdfHelpers';

export default function PortfolioPDFPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(0.85);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      setIsGenerating(true);
      setGenerationProgress('Iniciando exportación...');

      const unpatchMain = patchWindowGetComputedStyle(window);
      const { tempStyle, cleanup } = await prepareSanitizedStyles();

      const pageIds = ['pdf-page-1', 'pdf-page-2', 'pdf-page-3', 'pdf-page-4'];
      const pdf = new jsPDF('portrait', 'mm', 'a4');
      const pdfWidth = 210;
      const pdfHeight = 297;

      for (let i = 0; i < pageIds.length; i++) {
        const pageId = pageIds[i];
        setGenerationProgress(`Procesando página ${i + 1} de ${pageIds.length}...`);

        const element = document.getElementById(pageId);
        if (!element) continue;

        // Render each page with html2canvas at high resolution
        const canvas = await html2canvas(element, {
          width: 794,
          height: 1123,
          scale: 2.5,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          onclone: (clonedDoc) => {
            if (clonedDoc.defaultView) {
              patchWindowGetComputedStyle(clonedDoc.defaultView);
            }

            // Remove unparsed stylesheets in clone
            clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach(l => l.remove());
            clonedDoc.querySelectorAll('style').forEach(s => s.remove());

            // Inject sanitized stylesheet
            const styleElement = clonedDoc.createElement('style');
            styleElement.textContent = tempStyle?.textContent || '';
            clonedDoc.head.appendChild(styleElement);

            const clonedPage = clonedDoc.getElementById(pageId);
            if (clonedPage) {
              clonedPage.style.width = '794px';
              clonedPage.style.height = '1123px';
              clonedPage.style.minHeight = '1123px';
              clonedPage.style.maxHeight = '1123px';
              clonedPage.style.transform = 'none';
              clonedPage.style.margin = '0px';
              clonedPage.style.boxShadow = 'none';
            }
          }
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);

        if (i > 0) {
          pdf.addPage('a4', 'portrait');
        }
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      setGenerationProgress('Guardando documento...');
      pdf.save('Diego_Olate_Portfolio_Completo.pdf');

      // Cleanup styles and monkeypatches
      cleanup();
      unpatchMain();
      setGenerationProgress('');
    } catch (error) {
      console.error('Error generando PDF del portfolio:', error);
      alert('Hubo un error al generar el PDF. Puedes utilizar el botón "Guardar / Imprimir PDF" como alternativa directa.');
    } finally {
      setIsGenerating(false);
      setGenerationProgress('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#1E293B] pb-24 pt-6">
      {/* Sticky Top Control Toolbar */}
      <header className="sticky top-0 z-50 bg-[#161B22]/95 backdrop-blur-md border-b border-[#30363D] px-6 py-3.5 shadow-xl print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-white hover:text-amber-400 transition-colors text-sm font-bold uppercase tracking-wider"
            >
              <span className="material-symbols-outlined text-amber-400 text-lg">arrow_back</span>
              Volver al Sitio
            </Link>
            <span className="text-[#8B949E] text-xs">|</span>
            <span className="text-white font-black text-sm tracking-tight font-headline">
              PORTFOLIO PDF <span className="text-amber-400 font-sans text-xs px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30">4 PÁGINAS A4</span>
            </span>
          </div>

          {/* Zoom controls */}
          <div className="hidden lg:flex items-center gap-2 bg-[#21262D] px-3 py-1.5 rounded-lg border border-[#30363D] text-xs text-white">
            <span className="text-[#8B949E]">Zoom:</span>
            <button 
              onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))} 
              className="hover:text-amber-400 font-bold px-1.5"
              title="Reducir"
            >
              -
            </button>
            <span className="font-mono">{Math.round(zoomLevel * 100)}%</span>
            <button 
              onClick={() => setZoomLevel(prev => Math.min(1.2, prev + 0.1))} 
              className="hover:text-amber-400 font-bold px-1.5"
              title="Aumentar"
            >
              +
            </button>
            <button 
              onClick={() => setZoomLevel(0.85)} 
              className="text-[#8B949E] hover:text-white ml-1 text-[11px]"
            >
              Ajustar
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              disabled={isGenerating}
              className="px-4 py-2 bg-[#21262D] hover:bg-[#30363D] text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-[#30363D] transition-all"
            >
              <span className="material-symbols-outlined text-sm">print</span>
              <span>Imprimir / Guardar</span>
            </button>

            <button
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="px-5 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-black rounded-lg text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  <span>{generationProgress || 'Generando PDF...'}</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>Descargar Portfolio (.PDF)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Pages Container */}
      <div 
        className="max-w-[850px] mx-auto px-4 mt-8 flex flex-col items-center gap-12 transition-all"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
      >
        {/* ========================================================
            PAGE 1: PORTADA & PERFIL EJECUTIVO
           ======================================================== */}
        <section 
          id="pdf-page-1"
          className="portfolio-page bg-white w-[794px] h-[1123px] min-h-[1123px] max-h-[1123px] p-[38px] flex flex-col justify-between shadow-2xl relative overflow-hidden box-border print:shadow-none print:m-0"
          style={{ width: '794px', height: '1123px' }}
        >
          {/* Top Brand Banner */}
          <div>
            <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-amber-400 rounded-sm inline-block"></span>
                <span className="font-headline font-black text-xl tracking-tighter text-black">DIEGO OLATE</span>
                <span className="text-gray-400 text-xs tracking-widest font-mono uppercase ml-2">/ PORTFOLIO ESTRATÉGICO</span>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
                  RETAIL & E-COMMERCE • 2026
                </span>
              </div>
            </div>

            {/* Hero Main Grid */}
            <div className="grid grid-cols-12 gap-6 items-start">
              {/* Left Column: Bio & Core Pitch */}
              <div className="col-span-8 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-sans font-black tracking-[0.2em] uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded inline-block mb-3">
                    Estratega Digital & Consultor de Retail
                  </span>
                  <h1 className="font-headline font-black text-4xl text-black tracking-tight leading-[1.05] mb-4">
                    Creatividad visual y datos para conectar y vender<span className="text-amber-500">.</span>
                  </h1>
                  <p className="text-gray-700 text-[13px] leading-relaxed mb-4">
                    Estratega digital con profunda experiencia en el ecosistema retail. Especialista en fusionar creatividad visual avanzada y análisis de datos cuantitativos para generar contenido de alto impacto que conecta emocionalmente y convierte eficazmente. Experto en optimización del recorrido del cliente desde la idea inicial hasta la conversión final de venta.
                  </p>
                  
                  {/* Quote block */}
                  <div className="bg-[#0A0F1C] text-white p-3.5 rounded-xl border-l-4 border-amber-400 mb-4">
                    <p className="text-xs font-medium italic text-gray-200">
                      "De la idea al feed, y del clic a la venta: transformando presencia digital en máquinas de adquisición y fidelización."
                    </p>
                  </div>
                </div>

                {/* Contact Pills */}
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-amber-500 text-base">mail</span>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Email</p>
                      <p className="font-bold text-gray-800 text-[11px]">diegoiolate3@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-amber-500 text-base">call</span>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">WhatsApp / Tel</p>
                      <p className="font-bold text-gray-800 text-[11px]">+34 674 250 674</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-amber-500 text-base">location_on</span>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">Ubicación</p>
                      <p className="font-bold text-gray-800 text-[11px]">Málaga, España (Remoto)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-amber-500 text-base">link</span>
                    <div>
                      <p className="text-[9px] uppercase tracking-wider text-gray-400 font-bold">LinkedIn</p>
                      <p className="font-bold text-gray-800 text-[11px]">linkedin.com/in/diego-olate</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Photo & Key Traits */}
              <div className="col-span-4 flex flex-col items-center">
                <div className="w-[195px] h-[235px] rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-lg relative bg-gray-100 mb-3">
                  <img 
                    src="/profile.png" 
                    alt="Diego Olate"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-black/85 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-white text-center">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-amber-300">Consultor Senior</p>
                    <p className="text-[11px] font-bold">Diego Olate</p>
                  </div>
                </div>

                <div className="w-full space-y-1.5">
                  <div className="bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-center">
                    <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Ecosistemas B2B & B2C</p>
                  </div>
                  <div className="bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-lg text-center">
                    <p className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">Paid Media & Algoritmos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-6 bg-[#0A0F1C] text-white rounded-2xl p-4 shadow-md">
              <div className="grid grid-cols-4 gap-4 divide-x divide-gray-800 text-center">
                <div className="px-2">
                  <p className="font-headline font-black text-3xl text-amber-400">50+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Marcas Retail</p>
                </div>
                <div className="px-2">
                  <p className="font-headline font-black text-3xl text-white">1M+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Alcance Orgánico</p>
                </div>
                <div className="px-2">
                  <p className="font-headline font-black text-3xl text-amber-400">150%</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Avg. ROI Cliente</p>
                </div>
                <div className="px-2">
                  <p className="font-headline font-black text-3xl text-white">24/7</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Soporte Estratégico</p>
                </div>
              </div>
            </div>

            {/* Core Competencies Matrix */}
            <div className="mt-5">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Especialidades & Disciplinas Clave</p>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-gray-50 border border-gray-200 p-2.5 rounded-xl">
                  <p className="font-headline font-bold text-xs text-black flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Estrategia de Redes
                  </p>
                  <p className="text-[10px] text-gray-600 leading-snug">Instagram, TikTok, Meta Business Suite. Construcción de comunidad e interacción.</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 p-2.5 rounded-xl">
                  <p className="font-headline font-bold text-xs text-black flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Producción & Edición
                  </p>
                  <p className="text-[10px] text-gray-600 leading-snug">Grabación profesional in-situ, edición vertical CapCut 4K y diseño de activos Canva.</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 p-2.5 rounded-xl">
                  <p className="font-headline font-bold text-xs text-black flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    E-commerce & Shopify UI
                  </p>
                  <p className="text-[10px] text-gray-600 leading-snug">Arquitectura No-Code ágil, optimización de checkout y catálogos mayoristas B2B.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Page Footer */}
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-[10px] text-gray-500">
            <span>Diego Olate • Estratega Digital & Consultor de Retail</span>
            <span className="font-mono font-bold text-black bg-gray-100 px-2 py-0.5 rounded">PÁG. 01 / 04</span>
            <span>diegoiolate3@gmail.com</span>
          </div>
        </section>

        {/* ========================================================
            PAGE 2: SERVICIOS ESPECIALIZADOS & ECOSISTEMA DIGITAL
           ======================================================== */}
        <section 
          id="pdf-page-2"
          className="portfolio-page bg-white w-[794px] h-[1123px] min-h-[1123px] max-h-[1123px] p-[38px] flex flex-col justify-between shadow-2xl relative overflow-hidden box-border print:shadow-none print:m-0"
          style={{ width: '794px', height: '1123px' }}
        >
          <div>
            {/* Header */}
            <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-amber-400 rounded-sm inline-block"></span>
                <span className="font-headline font-black text-xl tracking-tighter text-black">SERVICIOS & ECOSISTEMA</span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
                CAPACIDADES TÉCNICAS
              </span>
            </div>

            {/* 3 Core Services Cards */}
            <div className="space-y-3.5 mb-6">
              {/* Service 1 */}
              <div className="bg-[#0A0F1C] text-white p-4 rounded-2xl border border-gray-800 shadow-md">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-amber-400 text-black font-black text-xs flex items-center justify-center font-headline">01</span>
                    <h3 className="font-headline font-bold text-lg text-white">Gestión Estratégica de Redes Sociales</h3>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-white/10 text-amber-300 px-2 py-0.5 rounded">Paid Media & Orgánico</span>
                </div>
                <p className="text-[12px] text-gray-300 leading-relaxed mb-3">
                  Dirección integral en Instagram, TikTok y Meta Business Suite. No solo creamos piezas estéticas; construimos audiencias activas, optimizamos la pauta publicitaria y convertimos el tráfico orgánico en ventas verificables.
                </p>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  <span className="bg-white/10 px-2.5 py-1 rounded text-gray-200">Content Strategy</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded text-gray-200">Segmentación Meta Ads</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded text-gray-200">Algoritmo de Retención TikTok</span>
                  <span className="bg-white/10 px-2.5 py-1 rounded text-gray-200">Informes de Conversión ROI</span>
                </div>
              </div>

              {/* Service 2 */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-black text-white font-black text-xs flex items-center justify-center font-headline">02</span>
                    <h3 className="font-headline font-bold text-lg text-black">Producción y Edición Audiovisual</h3>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">4K • HDR • In-Situ</span>
                </div>
                <p className="text-[12px] text-gray-700 leading-relaxed mb-3">
                  Grabación in situ de alta resolución, captura de procesos de negocio y producto, edición dinámica en CapCut con narrativa visual de alto impacto y estandarización editorial en Canva Pro según el manual de marca.
                </p>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Reels & TikToks Dinámicos</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Storytelling de Retail</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Activos Gráficos Editoriales</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Corte & Ritmo Cinematográfico</span>
                </div>
              </div>

              {/* Service 3 */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-black text-white font-black text-xs flex items-center justify-center font-headline">03</span>
                    <h3 className="font-headline font-bold text-lg text-black">Desarrollo Web E-commerce & Arquitectura B2B</h3>
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Shopify & No-Code</span>
                </div>
                <p className="text-[12px] text-gray-700 leading-relaxed mb-3">
                  Diseño de tiendas online y catálogos mayoristas en Shopify sin fricciones. Interfaces limpias, navegación ultra rápida para clientes de hostelería y retail, e integración de pasarelas de pago y sincronización de stock.
                </p>
                <div className="flex flex-wrap gap-2 text-[10px]">
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Shopify B2B Engine</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">UX/UI Mobile-First</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Automatización de Pedidos</span>
                  <span className="bg-white border border-gray-200 px-2.5 py-1 rounded font-medium text-gray-800">Catálogos Digitales Masivos</span>
                </div>
              </div>
            </div>

            {/* Tech Stack & Tooling Grid */}
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3">Ecosistema de Herramientas de Alto Rendimiento</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">Canva Pro</span>
                    <span className="text-[9px] bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded font-bold">Diseño</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Creación y estandarización visual de activos editoriales de marca.</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">CapCut 4K</span>
                    <span className="text-[9px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold">Video</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Edición de alto impacto en formatos verticales y storytelling dinámico.</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">Gemini IA</span>
                    <span className="text-[9px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded font-bold">IA & Data</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Automatización de copy, análisis cuantitativo y generación de insights.</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">Meta Business</span>
                    <span className="text-[9px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold">Pauta FB/IG</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Gestión centralizada de campañas, segmentación y engagement.</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">TikTok Creator</span>
                    <span className="text-[9px] bg-pink-50 text-pink-700 px-1.5 py-0.5 rounded font-bold">Viralidad</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Optimización de tendencias, métricas de retención y alcance FYP.</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-headline font-bold text-xs text-black">Shopify & No-Code</span>
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">E-commerce</span>
                  </div>
                  <p className="text-[10px] text-gray-600">Despliegue ágil de portales mayoristas y checkout sin fricción.</p>
                </div>
              </div>
            </div>

            {/* Workflow 4-Step Methodology */}
            <div className="mt-5 bg-gray-50 border border-gray-200 p-3 rounded-xl">
              <p className="text-[9px] font-black uppercase tracking-wider text-gray-500 mb-2">Metodología de Ejecución</p>
              <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="font-bold text-black">1. Diagnóstico</p>
                  <p className="text-[9px] text-gray-500">Auditoría retail y audiencia</p>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="font-bold text-black">2. Producción</p>
                  <p className="text-[9px] text-gray-500">Captura in-situ y edición</p>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="font-bold text-black">3. Distribución</p>
                  <p className="text-[9px] text-gray-500">Pauta pagada + orgánico</p>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <p className="font-bold text-black">4. Conversión</p>
                  <p className="text-[9px] text-gray-500">Optimización ROI y ventas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Page Footer */}
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-[10px] text-gray-500">
            <span>Diego Olate • Servicios & Stack Tecnológico</span>
            <span className="font-mono font-bold text-black bg-gray-100 px-2 py-0.5 rounded">PÁG. 02 / 04</span>
            <span>diegoiolate3@gmail.com</span>
          </div>
        </section>

        {/* ========================================================
            PAGE 3: CASO DE ÉXITO: SAMOY NOSTRUM
           ======================================================== */}
        <section 
          id="pdf-page-3"
          className="portfolio-page bg-white w-[794px] h-[1123px] min-h-[1123px] max-h-[1123px] p-[38px] flex flex-col justify-between shadow-2xl relative overflow-hidden box-border print:shadow-none print:m-0"
          style={{ width: '794px', height: '1123px' }}
        >
          <div>
            {/* Header */}
            <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-amber-400 rounded-sm inline-block"></span>
                <span className="font-headline font-black text-xl tracking-tighter text-black">CASO DE ÉXITO: SAMOY NOSTRUM</span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
                DIGITALIZACIÓN B2B
              </span>
            </div>

            {/* Case Hero Banner Image */}
            <div className="w-full h-44 rounded-2xl overflow-hidden shadow-md relative bg-gray-900 mb-4 border border-gray-200">
              <img 
                src="/samoy-nostrum-hero.png" 
                alt="Samoy Nostrum"
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end text-white">
                <div>
                  <span className="bg-amber-400 text-black text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                    Supermercado Mayorista
                  </span>
                  <h2 className="font-headline font-black text-2xl text-white mt-1">Transformación Digital Integral</h2>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-300">Periodo</p>
                  <p className="text-xs font-bold text-amber-300">Abril 2025 - Actualidad</p>
                </div>
              </div>
            </div>

            {/* Case Overview & Challenge / Solution Grid */}
            <div className="grid grid-cols-12 gap-5 mb-5">
              {/* Left Column: Reto & Estrategia */}
              <div className="col-span-7 space-y-3.5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <h3 className="font-headline font-bold text-sm text-black uppercase tracking-wider">El Reto Operativo</h3>
                  </div>
                  <p className="text-[11px] text-gray-700 leading-relaxed bg-gray-50 border border-gray-200 p-3 rounded-xl">
                    Digitalizar la operativa tradicional de suministro de productos frescos y abarrotes. La empresa dependía de llamadas telefónicas y pedidos manuales dispersos. El objetivo prioritario consistía en centralizar el inventario en una plataforma digital ágil sin perder la cercanía y confianza del cliente hostelero.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-black"></span>
                    <h3 className="font-headline font-bold text-sm text-black uppercase tracking-wider">Solución Implementada</h3>
                  </div>
                  <div className="space-y-2 text-[11px]">
                    <div className="bg-white border border-gray-200 p-2.5 rounded-lg">
                      <p className="font-bold text-black mb-0.5">1. Plataforma Shopify B2B No-Code</p>
                      <p className="text-[10px] text-gray-600">Despliegue de un portal intuitivo con navegación por departamentos, pedidos rápidos en lote y control de precios especiales por volumen.</p>
                    </div>
                    <div className="bg-white border border-gray-200 p-2.5 rounded-lg">
                      <p className="font-bold text-black mb-0.5">2. Catálogo Visual de Alta Carga</p>
                      <p className="text-[10px] text-gray-600">Estandarización de más de 300 referencias con fotografía de producto y optimización para carga instantánea en smartphones.</p>
                    </div>
                    <div className="bg-white border border-gray-200 p-2.5 rounded-lg">
                      <p className="font-bold text-black mb-0.5">3. Tracción Omnicanal & Google Maps</p>
                      <p className="text-[10px] text-gray-600">Captación de tráfico físico mediante actualización continua de fichas de Google Maps y micro-campañas de proximidad.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Quantitative Impact & Results */}
              <div className="col-span-5 flex flex-col justify-between">
                <div className="bg-[#0A0F1C] text-white p-4 rounded-2xl border border-gray-800 shadow-md">
                  <span className="text-[9px] font-mono uppercase text-amber-300 font-bold block mb-1">Resultados Obtenidos</span>
                  <h4 className="font-headline font-bold text-base text-white mb-3">Impacto Comercial</h4>

                  <div className="space-y-3">
                    <div className="border-b border-gray-800 pb-2">
                      <p className="font-headline font-black text-3xl text-amber-400">+150%</p>
                      <p className="text-[10px] text-gray-300 font-medium">Retorno de Inversión (ROI) publicitario medio</p>
                    </div>
                    <div className="border-b border-gray-800 pb-2">
                      <p className="font-headline font-black text-2xl text-white">-60%</p>
                      <p className="text-[10px] text-gray-300 font-medium">Reducción en tiempos de toma y gestión de pedidos</p>
                    </div>
                    <div>
                      <p className="font-headline font-black text-2xl text-emerald-400">100%</p>
                      <p className="text-[10px] text-gray-300 font-medium">Sincronización de catálogo en tiempo real</p>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-3 bg-gray-50 border border-gray-200 p-3 rounded-xl">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">Stack Aplicado en el Caso</p>
                  <div className="flex flex-wrap gap-1.5 text-[9px]">
                    <span className="bg-white border border-gray-300 px-2 py-0.5 rounded font-bold">Shopify Core</span>
                    <span className="bg-white border border-gray-300 px-2 py-0.5 rounded font-bold">Canva Assets</span>
                    <span className="bg-white border border-gray-300 px-2 py-0.5 rounded font-bold">TikTok Video</span>
                    <span className="bg-white border border-gray-300 px-2 py-0.5 rounded font-bold">G-Maps SEO</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Quote Banner */}
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl relative">
              <span className="material-symbols-outlined text-amber-400 text-3xl absolute top-3 right-4 opacity-50">format_quote</span>
              <p className="text-xs font-semibold text-gray-800 leading-relaxed italic max-w-[650px] mb-2">
                "Nuestra visión para Samoy es simplificar la compra mayorista a través de una experiencia digital de clase mundial, combinando la cercanía del retail con la eficiencia tecnológica."
              </p>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900">Dirección Estratégica Samoy Nostrum</span>
              </div>
            </div>
          </div>

          {/* Page Footer */}
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-[10px] text-gray-500">
            <span>Diego Olate • Caso de Éxito Samoy Nostrum</span>
            <span className="font-mono font-bold text-black bg-gray-100 px-2 py-0.5 rounded">PÁG. 03 / 04</span>
            <span>diegoiolate3@gmail.com</span>
          </div>
        </section>

        {/* ========================================================
            PAGE 4: DASHBOARD DE IMPACTO MEDIBLE & TRAYECTORIA
           ======================================================== */}
        <section 
          id="pdf-page-4"
          className="portfolio-page bg-white w-[794px] h-[1123px] min-h-[1123px] max-h-[1123px] p-[38px] flex flex-col justify-between shadow-2xl relative overflow-hidden box-border print:shadow-none print:m-0"
          style={{ width: '794px', height: '1123px' }}
        >
          <div>
            {/* Header */}
            <div className="flex justify-between items-center border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 bg-amber-400 rounded-sm inline-block"></span>
                <span className="font-headline font-black text-xl tracking-tighter text-black">IMPACTO CUANTITATIVO & TRAYECTORIA</span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
                DATOS REALES & CONTACTO
              </span>
            </div>

            {/* Hero TikTok Metrics Banner */}
            <div className="bg-[#0A0F1C] text-white p-5 rounded-2xl shadow-md border border-gray-800 mb-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-400 text-2xl">trending_up</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">Rendimiento Anual TikTok Retail</span>
                </div>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                  12 Meses Verificados
                </span>
              </div>
              
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-headline font-black text-5xl text-white">4.7M</span>
                <span className="text-xs uppercase tracking-wider font-bold text-gray-300">Visualizaciones de vídeo totales</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-snug">
                En el último año logré 4,7 millones de reproducciones para contenidos de supermercado mayorista, generando tráfico recurrente desde la pestaña ‘Para ti’ (FYP) e impulsando el conocimiento de marca a escala provincial y regional.
              </p>
            </div>

            {/* 4 Quantitative Metric Cards */}
            <div className="grid grid-cols-4 gap-2.5 mb-5 text-center">
              <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl">
                <span className="material-symbols-outlined text-black text-xl mb-1">account_circle</span>
                <p className="font-headline font-black text-2xl text-black">23K</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Visitas al Perfil</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl">
                <span className="material-symbols-outlined text-rose-500 text-xl mb-1">favorite</span>
                <p className="font-headline font-black text-2xl text-black">80K</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">"Me Gusta"</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl">
                <span className="material-symbols-outlined text-blue-500 text-xl mb-1">chat_bubble</span>
                <p className="font-headline font-black text-2xl text-black">2.8K</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Comentarios</p>
              </div>

              <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl">
                <span className="material-symbols-outlined text-amber-500 text-xl mb-1">share</span>
                <p className="font-headline font-black text-2xl text-black">7.5K</p>
                <p className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Compartidos</p>
              </div>
            </div>

            {/* Professional Timeline & Experience */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-black"></span>
                <h3 className="font-headline font-bold text-xs uppercase tracking-wider text-black">Experiencia Profesional</h3>
              </div>
              
              <div className="space-y-2.5">
                <div className="bg-white border-l-4 border-amber-400 p-3 rounded-r-xl border-y border-r border-gray-200 shadow-2xs">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h4 className="font-headline font-bold text-xs text-black">Consultor y Estratega Digital Freelance</h4>
                      <p className="text-[10px] text-gray-500 font-medium">Retail & E-commerce • Remoto / Málaga</p>
                    </div>
                    <span className="bg-amber-100 text-amber-900 text-[9px] font-bold px-2 py-0.5 rounded font-mono">2023 - PRESENTE</span>
                  </div>
                  <ul className="text-[10px] text-gray-700 space-y-0.5 list-disc list-inside">
                    <li>Liderazgo y ejecución de la transformación digital de marcas físicas a plataformas online.</li>
                    <li>Creación de estrategias integrales de redes sociales (Instagram, TikTok) orientadas a venta directa.</li>
                    <li>Diseño y desarrollo de plataformas B2B No-code personalizadas con arquitectura ágil y escalable.</li>
                  </ul>
                </div>

                <div className="bg-white border-l-4 border-gray-400 p-3 rounded-r-xl border-y border-r border-gray-200 shadow-2xs">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h4 className="font-headline font-bold text-xs text-black">Creador de Contenido & Media Buyer</h4>
                      <p className="text-[10px] text-gray-500 font-medium">Especialista en Canales Digitales</p>
                    </div>
                    <span className="bg-gray-100 text-gray-800 text-[9px] font-bold px-2 py-0.5 rounded font-mono">2021 - 2023</span>
                  </div>
                  <ul className="text-[10px] text-gray-700 space-y-0.5 list-disc list-inside">
                    <li>Producción in situ y edición avanzada de contenidos en video vertical logrando alcances orgánicos de más de 1M de vistas.</li>
                    <li>Planificación, segmentación y análisis de campañas de Paid Media (Meta Ads) con retornos de inversión optimizados.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Direct Contact & Collaboration Call to Action */}
            <div className="bg-[#0A0F1C] text-white p-4 rounded-2xl border border-gray-800">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-[9px] font-mono uppercase text-amber-400 font-bold">Disponibilidad Inmediata</span>
                  <h4 className="font-headline font-bold text-base text-white">¿Hablamos de tu próximo proyecto?</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-gray-200">Málaga • Remoto Global</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                <a 
                  href="mailto:diegoiolate3@gmail.com" 
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg border border-white/10 block transition-colors"
                >
                  <p className="text-[8px] text-gray-400 uppercase font-bold">Email</p>
                  <p className="font-bold text-white truncate">diegoiolate3@gmail.com</p>
                </a>
                <a 
                  href="https://wa.me/34674250674" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg border border-white/10 block transition-colors"
                >
                  <p className="text-[8px] text-gray-400 uppercase font-bold">WhatsApp</p>
                  <p className="font-bold text-white">+34 674 250 674</p>
                </a>
                <a 
                  href="https://linkedin.com/in/diego-olate" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg border border-white/10 block transition-colors"
                >
                  <p className="text-[8px] text-gray-400 uppercase font-bold">LinkedIn</p>
                  <p className="font-bold text-white">in/diego-olate</p>
                </a>
                <a 
                  href="https://threads.net/@diegoiolate3" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg border border-white/10 block transition-colors"
                >
                  <p className="text-[8px] text-gray-400 uppercase font-bold">Threads</p>
                  <p className="font-bold text-white">@diegoiolate3</p>
                </a>
              </div>
            </div>
          </div>

          {/* Page Footer */}
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-[10px] text-gray-500">
            <span>Diego Olate • Impacto Medible & Trayectoria Profesional</span>
            <span className="font-mono font-bold text-black bg-gray-100 px-2 py-0.5 rounded">PÁG. 04 / 04</span>
            <span>diegoiolate3@gmail.com</span>
          </div>
        </section>
      </div>

      {/* Floating Bottom Quick Download Bar on mobile/desktop */}
      <div className="fixed bottom-6 right-6 z-50 print:hidden flex items-center gap-3">
        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className="bg-amber-400 hover:bg-amber-300 text-black font-black px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 border-2 border-black transition-all hover:scale-105 active:scale-95 disabled:opacity-50 text-xs uppercase tracking-wider"
        >
          {isGenerating ? (
            <>
              <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
              <span>Generando...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-base">download</span>
              <span>Descargar Portfolio (.PDF)</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
