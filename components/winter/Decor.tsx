// Неподвижные новогодние детали. Все видны только при html.winter (winter.css).

const CAPS = [
  'M3 17C1 8 10 4 24 5C44 1 66 3 92 4C130 0 170 4 206 2C240 1 268 3 284 5C296 5 300 10 297 17C296 24 287 25 283 19C277 14 268 15 264 20C260 30 250 30 247 21C243 14 226 14 218 17C206 21 198 15 184 16C174 17 172 26 164 26C156 26 156 17 146 16C128 14 118 19 104 17C92 15 88 22 82 30C77 36 69 34 67 26C65 17 54 15 44 18C36 20 34 25 26 25C18 25 18 18 12 20C8 22 4 22 3 17Z',
  'M3 16C2 8 12 5 26 4C60 2 84 5 112 3C150 1 182 4 214 4C244 1 270 3 286 6C297 8 300 13 296 19C292 25 284 22 278 18C268 14 258 17 250 18C240 19 238 30 229 31C219 32 219 20 209 17C192 13 176 18 160 17C146 16 142 22 134 22C126 22 124 16 112 16C96 15 86 18 74 17C62 16 60 27 51 28C42 29 42 19 34 17C26 15 22 22 14 23C7 24 4 21 3 16Z',
];

/** Снежная шапка на верхнем крае карточки (карточке нужен position: relative). */
export function SnowCap({ variant = 0 }: { variant?: number }) {
  return (
    <svg className="w-cap" viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true" style={{ animationDelay: `${0.3 + variant * 0.25}s` }}>
      <path d={CAPS[variant % 2]} fill="#fff" />
    </svg>
  );
}

const BULBS = ['#FF5A47', '#F5B93F', '#0B8A66', '#FFF3DC'];
const STEP = 46;
const SPAN = STEP * 4;

/** Гирлянда под меню: один виток повторяется на любую ширину экрана. */
export function Garland() {
  const spans = Array.from({ length: 16 }, (_, i) => i);
  return (
    <div className="w-garland" aria-hidden="true">
      {spans.map((s) => (
        <svg key={s} width={SPAN} height="40" viewBox={`0 0 ${SPAN} 40`}>
          <path d={`M0 1Q${SPAN / 2} 30 ${SPAN} 1`} fill="none" stroke="#17493B" strokeWidth="1.6" />
          {BULBS.map((c, i) => {
            const p = (i + 0.5) / 4;
            const x = p * SPAN;
            const y = 1 + 58 * p * (1 - p);
            return (
              <g key={c} transform={`translate(${x} ${y}) rotate(${(0.5 - p) * 26})`}>
                <rect x="-2.4" y="-1" width="4.8" height="5" rx="1.2" fill="#17493B" />
                <g className="w-bulb" style={{ animationDelay: `${-((s * 4 + i) % 5) * 0.64}s` }}>
                  <circle cy="10" r="10" fill={c} opacity="0.22" />
                  <path d="M0 17.5C-4.6 13.5-5 10-4.2 7C-3.4 4 3.4 4 4.2 7C5 10 4.6 13.5 0 17.5Z" fill={c} />
                </g>
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

function Fir({ x, y, s, far }: { x: number; y: number; s: number; far?: boolean }) {
  const body = far ? '#8DB8B2' : '#1F6A55';
  const snow = far ? '#DDECEB' : '#fff';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-8" width="6" height="12" fill={far ? '#7FA9A3' : '#4B3A30'} />
      {[[0, 30, 34], [-22, 25, 32], [-43, 19, 30]].map(([dy, hw, ht]) => (
        <g key={dy} transform={`translate(0 ${dy - 6})`}>
          <path d={`M0 ${-ht}L${hw} 0Q${hw / 2} 5 0 2Q${-hw / 2} 5 ${-hw} 0Z`} fill={body} />
          <path d={`M0 ${-ht}L${hw * 0.66} ${-ht * 0.34}Q${hw * 0.42} ${-ht * 0.2} ${hw * 0.28} ${-ht * 0.42}Q${hw * 0.1} ${-ht * 0.12} ${-hw * 0.1} ${-ht * 0.4}Q${-hw * 0.34} ${-ht * 0.16} ${-hw * 0.62} ${-ht * 0.38}Z`} fill={snow} />
        </g>
      ))}
    </g>
  );
}

const FAR = [[40, 150, .8], [95, 142, 1], [150, 138, .75], [300, 128, .9], [352, 126, .7], [520, 136, .85], [575, 140, 1], [690, 146, .7], [790, 142, .9], [845, 136, .75], [980, 122, 1], [1035, 120, .8], [1180, 126, .9], [1235, 130, .7], [1330, 138, 1], [1395, 142, .8]];
const NEAR = [[62, 222, 1.55], [142, 232, 1.1], [232, 226, .85], [628, 206, .8], [708, 204, 1.05], [1178, 222, .9], [1268, 218, 1.2], [1368, 212, 1.65]];

/** Заснеженный лес внизу первого экрана. */
export function SnowForest() {
  return (
    <svg className="w-forest" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {FAR.map(([x, y, s]) => <Fir key={x} x={x} y={y} s={s} far />)}
      <path d="M0 150C160 120 300 118 460 130C640 146 720 150 880 130C1060 108 1260 122 1440 146V280H0Z" fill="#E3F0EF" />
      {NEAR.map(([x, y, s]) => <Fir key={x} x={x} y={y} s={s} />)}
      <path d="M0 214C180 236 320 224 480 208C660 190 800 200 960 214C1140 230 1300 214 1440 200V280H0Z" fill="#fff" />
    </svg>
  );
}

/** Сугроб, свисающий с верхнего края тёмного подвала. */
export function SnowDrift() {
  return (
    <svg className="w-drift" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H1440V22C1400 34 1370 20 1320 18C1260 16 1240 38 1180 36C1120 34 1100 16 1030 18C960 20 930 30 870 28C800 26 780 14 710 16C640 18 630 42 560 40C500 38 480 18 410 18C340 18 320 32 250 30C190 28 170 14 110 18C70 20 40 34 0 26Z" fill="#fff" />
    </svg>
  );
}
