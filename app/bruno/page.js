export const metadata = { title: "Banda Crânio Dourado" };

export default function Bruno() {
  return (
    <main className="banda">
      <h1>Banda Crânio Dourado</h1>

      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label="Crânio dourado cercado por guitarra, contrabaixo, teclado, bateria, microfone e clave de sol"
      >
        <defs>
          <radialGradient id="ouro" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="45%" stopColor="#f5c542" />
            <stop offset="100%" stopColor="#a87412" />
          </radialGradient>
          <linearGradient id="madeira" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9822b" />
            <stop offset="100%" stopColor="#8a4a12" />
          </linearGradient>
        </defs>

        {/* Clave de sol (topo) */}
        <g
          transform="translate(300,85)"
          fill="none"
          stroke="#f5c542"
          strokeWidth="7"
          strokeLinecap="round"
        >
          <path d="M 4 50 C 4 64 -14 64 -14 52 C -14 43 0 43 0 50 L 6 -40 C 8 -60 -9 -62 -9 -42 C -9 -24 26 -10 21 15 C 17 36 -23 36 -23 12 C -23 -6 11 -9 13 10 C 14 21 0 26 -6 18" />
        </g>

        {/* Guitarra (canto superior esquerdo) */}
        <g transform="translate(125,175) rotate(-35)">
          <rect x="-11" y="-112" width="22" height="26" rx="5" fill="#5a3410" />
          <rect x="-6" y="-88" width="12" height="80" fill="#5a3410" />
          <circle cx="0" cy="18" r="30" fill="url(#madeira)" />
          <circle cx="0" cy="56" r="38" fill="url(#madeira)" />
          <circle cx="0" cy="26" r="11" fill="#2a1505" />
          <rect x="-14" y="62" width="28" height="7" rx="2" fill="#2a1505" />
          <g stroke="#eee" strokeWidth="1">
            <line x1="-3" y1="-100" x2="-3" y2="65" />
            <line x1="0" y1="-100" x2="0" y2="65" />
            <line x1="3" y1="-100" x2="3" y2="65" />
          </g>
        </g>

        {/* Contrabaixo (canto superior direito) */}
        <g transform="translate(475,175) rotate(35)">
          <rect x="-10" y="-125" width="20" height="24" rx="5" fill="#1d1d1d" />
          <rect x="-5" y="-103" width="10" height="100" fill="#3a2410" />
          <path
            d="M -30 0 C -42 20 -28 35 -36 55 C -44 80 -15 92 0 88 C 15 92 44 80 36 55 C 28 35 42 20 30 0 C 18 -8 -18 -8 -30 0 Z"
            fill="#b3261e"
          />
          <rect x="-10" y="30" width="20" height="10" rx="2" fill="#1d1d1d" />
          <rect x="-12" y="62" width="24" height="7" rx="2" fill="#1d1d1d" />
          <g stroke="#eee" strokeWidth="1">
            <line x1="-3" y1="-115" x2="-3" y2="66" />
            <line x1="-1" y1="-115" x2="-1" y2="66" />
            <line x1="1" y1="-115" x2="1" y2="66" />
            <line x1="3" y1="-115" x2="3" y2="66" />
          </g>
        </g>

        {/* Bateria (canto inferior esquerdo) */}
        <g transform="translate(115,430)">
          {/* prato */}
          <line
            x1="-55"
            y1="-50"
            x2="-55"
            y2="40"
            stroke="#888"
            strokeWidth="3"
          />
          <ellipse cx="-55" cy="-52" rx="32" ry="7" fill="#e0b23a" />
          {/* caixa */}
          <rect x="20" y="-28" width="50" height="26" fill="#b3261e" />
          <ellipse cx="45" cy="-28" rx="25" ry="7" fill="#ddd" />
          <ellipse cx="45" cy="-2" rx="25" ry="7" fill="#8f1d17" />
          {/* bumbo */}
          <circle cx="0" cy="30" r="45" fill="#b3261e" />
          <circle cx="0" cy="30" r="36" fill="#eee" />
          <circle cx="0" cy="30" r="13" fill="#f5c542" />
          {/* baquetas */}
          <g stroke="#d9a35a" strokeWidth="4" strokeLinecap="round">
            <line x1="20" y1="-70" x2="50" y2="-34" />
            <line x1="75" y1="-68" x2="50" y2="-34" />
          </g>
        </g>

        {/* Microfone (canto inferior direito) */}
        <g transform="translate(485,430) rotate(30)">
          <path d="M -12 10 L 12 10 L 7 85 L -7 85 Z" fill="#333" />
          <rect x="-16" y="4" width="32" height="10" rx="3" fill="#777" />
          <circle cx="0" cy="-18" r="26" fill="#bbb" />
          <g stroke="#777" strokeWidth="2">
            <line x1="-24" y1="-26" x2="24" y2="-26" />
            <line x1="-26" y1="-18" x2="26" y2="-18" />
            <line x1="-24" y1="-10" x2="24" y2="-10" />
            <line x1="-8" y1="-43" x2="-8" y2="7" />
            <line x1="8" y1="-43" x2="8" y2="7" />
          </g>
          <path
            d="M 0 85 C 0 110 -30 110 -40 130"
            fill="none"
            stroke="#333"
            strokeWidth="3"
          />
        </g>

        {/* Teclado (base) */}
        <g transform="translate(300,525)">
          <rect x="-100" y="-35" width="200" height="70" rx="6" fill="#222" />
          <rect x="-92" y="-28" width="184" height="12" rx="2" fill="#444" />
          <circle cx="-80" cy="-22" r="3" fill="#f5c542" />
          <circle cx="-68" cy="-22" r="3" fill="#f5c542" />
          <g fill="#fff" stroke="#222" strokeWidth="1.5">
            <rect x="-92" y="-10" width="23" height="40" />
            <rect x="-69" y="-10" width="23" height="40" />
            <rect x="-46" y="-10" width="23" height="40" />
            <rect x="-23" y="-10" width="23" height="40" />
            <rect x="0" y="-10" width="23" height="40" />
            <rect x="23" y="-10" width="23" height="40" />
            <rect x="46" y="-10" width="23" height="40" />
            <rect x="69" y="-10" width="23" height="40" />
          </g>
          <g fill="#111">
            <rect x="-76" y="-10" width="14" height="24" />
            <rect x="-53" y="-10" width="14" height="24" />
            <rect x="-7" y="-10" width="14" height="24" />
            <rect x="16" y="-10" width="14" height="24" />
            <rect x="39" y="-10" width="14" height="24" />
            <rect x="85" y="-10" width="7" height="24" />
          </g>
        </g>

        {/* Crânio dourado (centro) */}
        <g transform="translate(300,290)">
          <path
            d="M -78 5 C -84 -70 -42 -108 0 -108 C 42 -108 84 -70 78 5 C 76 30 62 42 56 62 L -56 62 C -62 42 -76 30 -78 5 Z"
            fill="url(#ouro)"
            stroke="#7a520a"
            strokeWidth="3"
          />
          <rect
            x="-46"
            y="56"
            width="92"
            height="40"
            rx="12"
            fill="url(#ouro)"
            stroke="#7a520a"
            strokeWidth="3"
          />
          <ellipse cx="-31" cy="-2" rx="23" ry="25" fill="#2a1a02" />
          <ellipse cx="31" cy="-2" rx="23" ry="25" fill="#2a1a02" />
          <path d="M 0 26 L -11 47 L 11 47 Z" fill="#2a1a02" />
          <g stroke="#7a520a" strokeWidth="3">
            <line x1="-46" y1="76" x2="46" y2="76" />
            <line x1="-28" y1="62" x2="-28" y2="94" />
            <line x1="-14" y1="62" x2="-14" y2="94" />
            <line x1="0" y1="62" x2="0" y2="94" />
            <line x1="14" y1="62" x2="14" y2="94" />
            <line x1="28" y1="62" x2="28" y2="94" />
          </g>
          <ellipse
            cx="-30"
            cy="-70"
            rx="18"
            ry="9"
            fill="#fff8d0"
            opacity="0.5"
            transform="rotate(-20 -30 -70)"
          />
        </g>
      </svg>
    </main>
  );
}
