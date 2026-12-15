import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Conversion formulas for OKLAB/OKLCH to RGB/RGBA for compatible PDF renders in html2canvas
export function oklabToRgb(L: number, a: number, b: number, alpha = 1): string {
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

export function oklchToRgb(L: number, C: number, H: number, alpha = 1): string {
  const hRad = (H * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);
  return oklabToRgb(L, a, b, alpha);
}

export function parseOklchMatch(match: string): string {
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
  } catch {
    // fallback
  }
  return 'rgb(79, 70, 229)';
}

export function parseOklabMatch(match: string): string {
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
  } catch {
    // fallback
  }
  return 'rgb(79, 70, 229)';
}

export function sanitizeCSS(cssText: string): string {
  if (!cssText) return '';
  let sanitized = cssText;
  
  sanitized = sanitized.replace(/oklch\([^)]+\)/gi, (match) => {
    return parseOklchMatch(match);
  });

  sanitized = sanitized.replace(/oklab\([^)]+\)/gi, (match) => {
    return parseOklabMatch(match);
  });

  return sanitized;
}

export function patchWindowGetComputedStyle(win: Window): () => void {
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

/**
 * Pre-sanitizes current page stylesheets so html2canvas doesn't crash on OKLCH colors.
 */
export async function prepareSanitizedStyles(): Promise<{
  tempStyle: HTMLStyleElement;
  cleanup: () => void;
}> {
  const disabledElements: { element: HTMLStyleElement | HTMLLinkElement; originalDisabled: boolean }[] = [];
  const sanitizedStyles: string[] = [];

  const styleElements = Array.from(document.querySelectorAll('style')) as HTMLStyleElement[];
  for (const style of styleElements) {
    if (style.textContent) {
      sanitizedStyles.push(sanitizeCSS(style.textContent));
      disabledElements.push({ element: style, originalDisabled: style.disabled });
      style.disabled = true;
    }
  }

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
    } catch {
      // ignore
    }
  }

  const tempStyle = document.createElement('style');
  tempStyle.textContent = sanitizedStyles.join('\n');
  document.head.appendChild(tempStyle);

  const cleanup = () => {
    if (tempStyle && tempStyle.parentNode) {
      tempStyle.parentNode.removeChild(tempStyle);
    }
    disabledElements.forEach(({ element, originalDisabled }) => {
      element.disabled = originalDisabled;
    });
  };

  return { tempStyle, cleanup };
}
