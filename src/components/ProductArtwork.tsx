import { ProductArtworkId } from '../types';

interface ProductArtworkProps {
  artwork: ProductArtworkId;
  title: string;
}

/**
 * Ilustraciones editoriales de estudio en SVG sobre fondo crema papel (#F2EFE7)
 * para mantener coherencia visual con la fotografía de producto del catálogo.
 */
export function ProductArtwork({ artwork, title }: ProductArtworkProps) {
  return (
    <div
      className="w-full h-full bg-[#F2EFE7] flex items-center justify-center p-5 select-none"
      role="img"
      aria-label={title}
    >
      {artwork === 'resma-papel' && (
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[230px]" fill="none">
          <ellipse cx="144" cy="176" rx="92" ry="14" fill="#1B2A4A" fillOpacity="0.1" />
          {/* Bloque de 500 hojas en perspectiva limpia */}
          <path d="M52 132 L148 164 L232 128 L136 98 Z" fill="#D9D5CC" />
          <path d="M52 104 L52 132 L148 164 L148 136 Z" fill="#ECEAE4" />
          <path d="M148 136 L148 164 L232 128 L232 100 Z" fill="#DFDCD3" />
          <path d="M52 104 L148 136 L232 100 L136 70 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeOpacity="0.12" strokeWidth="1.2" />
          {/* Líneas de hojas apiladas */}
          <path d="M56 112 L146 142 M56 120 L146 150 M56 127 L146 157" stroke="#1B2A4A" strokeOpacity="0.12" strokeWidth="1" />
          <path d="M150 142 L228 109 M150 150 L228 117 M150 157 L228 124" stroke="#1B2A4A" strokeOpacity="0.1" strokeWidth="1" />
          {/* Faja editorial azul marino y acento coral */}
          <path d="M90 84 L186 116 L208 106 L112 76 Z" fill="#1B2A4A" />
          <path d="M186 116 L186 145 L208 135 L208 106 Z" fill="#13203A" />
          <path d="M108 77 L116 74 L212 104 L204 108 Z" fill="#C83E2E" />
          {/* Hoja superior ligeramente desplazada */}
          <path d="M68 62 L152 88 L216 61 L132 37 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeOpacity="0.14" strokeWidth="1.2" />
          <rect x="115" y="54" width="38" height="4" rx="2" fill="#1B2A4A" fillOpacity="0.18" transform="rotate(17 115 54)" />
          <rect x="108" y="64" width="52" height="3" rx="1.5" fill="#1B2A4A" fillOpacity="0.1" transform="rotate(17 108 64)" />
        </svg>
      )}

      {artwork === 'kit-geometria' && (
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[235px]" fill="none">
          <ellipse cx="142" cy="176" rx="94" ry="13" fill="#1B2A4A" fillOpacity="0.1" />
          {/* Escuadra translúcida azul */}
          <path d="M58 158 L58 46 L166 158 Z" fill="#2E6B9E" fillOpacity="0.18" stroke="#1B2A4A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M78 138 L78 88 L126 138 Z" fill="#F2EFE7" stroke="#1B2A4A" strokeOpacity="0.45" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Transportador amarillo cálido */}
          <path d="M126 158 A54 54 0 0 1 234 158 Z" fill="#F5B82E" fillOpacity="0.34" stroke="#1B2A4A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M150 158 A30 30 0 0 1 210 158 Z" fill="#F2EFE7" stroke="#1B2A4A" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="180" y1="104" x2="180" y2="115" stroke="#1B2A4A" strokeWidth="1.5" />
          <line x1="142" y1="120" x2="150" y2="128" stroke="#1B2A4A" strokeWidth="1.5" />
          <line x1="218" y1="120" x2="210" y2="128" stroke="#1B2A4A" strokeWidth="1.5" />
          {/* Regla horizontal */}
          <rect x="48" y="156" width="188" height="22" rx="4" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.8" />
          {[62, 76, 90, 104, 118, 132, 146, 160, 174, 188, 202, 216].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="156"
              x2={x}
              y2={idx % 2 === 0 ? '166' : '162'}
              stroke="#1B2A4A"
              strokeWidth="1.3"
            />
          ))}
          {/* Compás metálico */}
          <circle cx="182" cy="54" r="8" fill="#1B2A4A" />
          <rect x="179" y="38" width="6" height="12" rx="3" fill="#C83E2E" />
          <line x1="178" y1="60" x2="152" y2="124" stroke="#1B2A4A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="186" y1="60" x2="210" y2="122" stroke="#1B2A4A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="152" y1="124" x2="148" y2="134" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <path d="M208 118 L215 132 L205 130 Z" fill="#C83E2E" />
        </svg>
      )}

      {artwork === 'carpetas-archivo' && (
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[235px]" fill="none">
          <ellipse cx="142" cy="176" rx="92" ry="13" fill="#1B2A4A" fillOpacity="0.1" />
          {/* Carpeta trasera azul marino */}
          <path d="M54 58 H112 L124 72 H222 A8 8 0 0 1 230 80 V158 A8 8 0 0 1 222 166 H54 A8 8 0 0 1 46 158 V66 A8 8 0 0 1 54 58 Z" fill="#1B2A4A" />
          {/* Carpeta intermedia amarilla */}
          <path d="M62 74 H134 L146 86 H226 A8 8 0 0 1 234 94 V162 A8 8 0 0 1 226 170 H62 A8 8 0 0 1 54 162 V82 A8 8 0 0 1 62 74 Z" fill="#F5B82E" />
          {/* Hoja blanca asomando */}
          <rect x="74" y="84" width="136" height="68" rx="4" fill="#FFFFFF" />
          <line x1="90" y1="98" x2="188" y2="98" stroke="#1B2A4A" strokeOpacity="0.16" strokeWidth="2.5" strokeLinecap="round" />
          {/* Carpeta frontal coral */}
          <path d="M50 96 H120 L132 108 H218 A8 8 0 0 1 226 116 V164 A8 8 0 0 1 218 172 H50 A8 8 0 0 1 42 164 V104 A8 8 0 0 1 50 96 Z" fill="#C83E2E" />
          {/* Etiqueta blanca limpia frontal */}
          <rect x="94" y="128" width="84" height="24" rx="4" fill="#FAF9F6" />
          <line x1="106" y1="137" x2="164" y2="137" stroke="#1B2A4A" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="106" y1="145" x2="146" y2="145" stroke="#1B2A4A" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {artwork === 'impresion-laser' && (
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[235px]" fill="none">
          <ellipse cx="140" cy="176" rx="92" ry="13" fill="#1B2A4A" fillOpacity="0.1" />
          {/* Bandeja superior con hojas */}
          <rect x="86" y="34" width="108" height="44" rx="5" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.8" />
          {/* Cuerpo impresora láser */}
          <rect x="46" y="72" width="188" height="72" rx="14" fill="#1B2A4A" />
          <rect x="64" y="88" width="152" height="16" rx="4" fill="#2C3E66" />
          {/* Indicadores CMYK */}
          <circle cx="192" cy="96" r="3.5" fill="#38BDF8" />
          <circle cx="203" cy="96" r="3.5" fill="#C83E2E" />
          <circle cx="214" cy="96" r="3.5" fill="#F5B82E" />
          {/* Hoja impresa a color saliendo */}
          <rect x="82" y="114" width="116" height="58" rx="4" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.8" />
          <rect x="96" y="126" width="38" height="24" rx="3" fill="#F5B82E" />
          <circle cx="115" cy="138" r="7" fill="#C83E2E" />
          <line x1="144" y1="130" x2="184" y2="130" stroke="#1B2A4A" strokeWidth="3" strokeLinecap="round" />
          <line x1="144" y1="139" x2="178" y2="139" stroke="#1B2A4A" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="144" y1="147" x2="170" y2="147" stroke="#1B2A4A" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="96" y1="160" x2="184" y2="160" stroke="#5C4678" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {artwork === 'argollado-anillado' && (
        <svg viewBox="0 0 280 210" className="w-full h-full max-w-[235px]" fill="none">
          <ellipse cx="142" cy="178" rx="88" ry="13" fill="#1B2A4A" fillOpacity="0.1" />
          {/* Contraportada rígida */}
          <rect x="80" y="40" width="128" height="132" rx="10" fill="#1B2A4A" />
          {/* Bloque de hojas */}
          <rect x="76" y="36" width="126" height="130" rx="8" fill="#FFFFFF" stroke="#1B2A4A" strokeOpacity="0.18" strokeWidth="1.5" />
          {/* Portada acetato translúcido con encabezado limpio */}
          <rect x="72" y="32" width="126" height="130" rx="8" fill="#5C4678" fillOpacity="0.12" stroke="#1B2A4A" strokeWidth="1.8" />
          <rect x="98" y="54" width="76" height="10" rx="3" fill="#1B2A4A" />
          <rect x="98" y="72" width="54" height="5" rx="2.5" fill="#C83E2E" />
          <line x1="98" y1="92" x2="174" y2="92" stroke="#1B2A4A" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="98" y1="104" x2="164" y2="104" stroke="#1B2A4A" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="98" y1="116" x2="150" y2="116" stroke="#1B2A4A" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="98" y="132" width="38" height="14" rx="3" fill="#F5B82E" />
          {/* Espiral doble O lateral */}
          {[46, 62, 78, 94, 110, 126, 142].map((y) => (
            <g key={y}>
              <circle cx="80" cy={y} r="3.5" fill="#1B2A4A" />
              <path
                d={`M62 ${y - 3} C56 ${y - 3}, 56 ${y + 3}, 62 ${y + 3} H80`}
                stroke="#1B2A4A"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
