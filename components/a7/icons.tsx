// Иконки макета A7 Ready — те же контуры, что в source/index.html.
type P = { size?: number };
const base = (size = 21) => ({
  'aria-hidden': true as const, width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.85, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
});

export const INext = ({ size }: P) => <svg {...base(size)}><path d="M3 12h18m-7-7 7 7-7 7" /></svg>;
export const IUp = ({ size }: P) => <svg {...base(size)}><path d="M5 19 19 5M6 5h13v13" /></svg>;
export const IBack = ({ size }: P) => <svg {...base(size)}><path d="M21 12H3m7-7-7 7 7 7" /></svg>;
export const IUser = ({ size }: P) => <svg {...base(size)}><path d="M12 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8M4 21c0-9 16-9 16 0" /></svg>;
export const ISend = ({ size }: P) => <svg {...base(size)}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4L21 3Z" /></svg>;
export const IMenu = ({ size }: P) => <svg {...base(size)}><path d="M3 7h18M3 16h18" /></svg>;
export const IClose = ({ size }: P) => <svg {...base(size)}><path d="M5 5l14 14M19 5 5 19" /></svg>;
export const IHeart = ({ size }: P) => <svg {...base(size)}><path d="M20.5 5.7c-2-2.2-5.8-2.2-8.5.8C9.3 3.5 5.5 3.5 3.5 5.7 0 9.5 4 15 12 21c8-6 12-11.5 8.5-15.3Z" /></svg>;
export const IBox = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2ZM3 7l9 5 9-5M12 12v10m-4.7-17.5 9.1 5v4" />
  </svg>
);
export const IPlay = () => <svg width="15" height="15" aria-hidden="true" viewBox="0 0 16 16"><path d="M3 2L14 8L3 14Z" fill="currentColor" /></svg>;
export const ISnow = () => (
  <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65">
    <path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3 M3 7l18 10M3 10l4-1-1-4m15 9-4 1 1 4M3 17 21 7M3 14l4 1-1 4m15-9-4-1 1-4" />
  </svg>
);
export const IReplay = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden="true">
    <path d="M3 4v6h6M3.6 10a8.5 8.5 0 1 1 .7 6" />
  </svg>
);
