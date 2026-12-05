const S = { stroke: 'url(#s)', fill: 'none', strokeLinecap: 'round' }
const shapes = {
  ring: <><ellipse cx="50" cy="58" rx="22" ry="24" {...S} strokeWidth="6"/><path d="M42 33h16l4 7H38z" fill="url(#s)"/><circle cx="50" cy="31" r="3" fill="#fff"/></>,
  band: <><ellipse cx="50" cy="55" rx="24" ry="22" {...S} strokeWidth="9"/><ellipse cx="50" cy="55" rx="24" ry="22" stroke="#555" fill="none" strokeWidth="1" strokeDasharray="2 4"/></>,
  pend: <><path d="M20 15q30 40 60 0" {...S} strokeWidth="1.5"/><path d="M50 36l12 12-12 26-12-26z" fill="url(#s)"/><circle cx="50" cy="48" r="3" fill="#fff"/></>,
  ear: <><circle cx="35" cy="30" r="4" fill="url(#s)"/><path d="M35 34v10" {...S} strokeWidth="2"/><circle cx="35" cy="54" r="10" fill="url(#s)"/><circle cx="65" cy="30" r="4" fill="url(#s)"/><path d="M65 34v10" {...S} strokeWidth="2"/><circle cx="65" cy="54" r="10" fill="url(#s)"/></>,
  neck: <><path d="M18 18q32 70 64 0" {...S} strokeWidth="2.5"/><path d="M50 62l9 8-9 14-9-14z" fill="url(#s)"/><circle cx="32" cy="48" r="3" fill="url(#s)"/><circle cx="68" cy="48" r="3" fill="url(#s)"/></>,
  brac: <><ellipse cx="50" cy="52" rx="30" ry="24" {...S} strokeWidth="8"/><ellipse cx="50" cy="52" rx="30" ry="24" stroke="#555" fill="none" strokeWidth="1" strokeDasharray="1 5"/></>,
  toe: <><path d="M30 70a22 22 0 1 1 40 0" {...S} strokeWidth="4"/><circle cx="50" cy="30" r="4" fill="url(#s)"/></>,
}
const bg = ['#f3f1ec', '#eceae5', '#f6f4ef', '#e9e7e2']
// Replace with <img src=... /> once you have real product photos.
export default function Art({ type, i = 0 }) {
  return <svg viewBox="0 0 100 100" role="img" aria-label={type}><rect width="100" height="100" fill={bg[i % 4]}/>{shapes[type]}</svg>
}
export const SilverDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f4f4"/><stop offset=".35" stopColor="#9c9fa3"/><stop offset=".6" stopColor="#e8e8e8"/><stop offset="1" stopColor="#7e8286"/></linearGradient></defs></svg>
)
