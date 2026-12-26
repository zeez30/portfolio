import { useId } from 'react';

// A planar, continuously rotating guilloché rose. All guides outside the rose
// are still, so the shape reads as a precision drawing rather than a video.
const TAU = Math.PI * 2;
const centre = { x: 327, y: 267 };
const point = (r:number,a:number) => [centre.x + r*Math.cos(a), centre.y + r*Math.sin(a)];
const format = (p:number[]) => p.map(v=>v.toFixed(2)).join(' ');
function roseCurve(layer:number) {
  const twist = layer * .033;
  const scale = 78 + layer * 4.3;
  return Array.from({length:481},(_,i)=>{
    const t = i * TAU / 480;
    const r = scale + (30+layer*1.05)*Math.cos(5*t+twist) + 6*Math.cos(10*t-twist);
    return (i ? 'L ' : 'M ') + format(point(r, t + twist));
  }).join(' ')+' Z';
}
function petalCurve(index:number) {
  const a=index*TAU/60;
  return Array.from({length:86},(_,i)=>{
    const f=i/85;
    const base=78+f*120;
    const angle=a+f*.53;
    const radius=base+(14+32*f)*Math.cos(5*angle + f*.95);
    return (i?'L ':'M ')+format(point(radius,angle));
  }).join(' ');
}
export default function Rosette() {
  const uid=useId().replace(/:/g,'');
  const ids={grid:uid+'grid',dot:uid+'dot',glow:uid+'glow',light:uid+'light',fade:uid+'fade'};
  const ticks=Array.from({length:120},(_,i)=>{
    const a=i*TAU/120, major=i%10===0;
    const [x1,y1]=point(major?207:213,a),[x2,y2]=point(219,a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={major?'#b35a69':'#7a283c'} strokeOpacity={major?.68:.58} strokeWidth={major?1.4:.75}/>;
  });
  return <svg className="atlas-art" viewBox="0 0 640 548" role="group" aria-label="Animated oxblood geometric rose and selected project links">
    <defs>
      <pattern id={ids.grid} width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#6e192b" strokeOpacity=".25" strokeWidth=".7"/></pattern>
      <pattern id={ids.dot} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#a93b4d" opacity=".5"/></pattern>
      <radialGradient id={ids.light}><stop offset="0" stopColor="#640019" stopOpacity=".46"/><stop offset=".6" stopColor="#36000d" stopOpacity=".3"/><stop offset="1" stopColor="#0b0507" stopOpacity="0"/></radialGradient>
      <filter id={ids.glow} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id={ids.fade} x1="0" x2="1"><stop offset="0" stopColor="#40101e" stopOpacity=".08"/><stop offset=".46" stopColor="#9d2941" stopOpacity=".9"/><stop offset="1" stopColor="#421021" stopOpacity=".15"/></linearGradient>
    </defs>
    <rect x="30" y="17" width="578" height="506" fill={`url(#${ids.grid})`} opacity=".7"/>
    <rect x="28" y="16" width="580" height="507" fill={`url(#${ids.light})`}/>
    <g stroke="#713045" strokeWidth=".8" fill="none">
      <path d="M30 54V17H75 M565 17H608V54 M30 484V523H75 M565 523H608V484" stroke="#af4c62" strokeWidth="1.25"/>
      <path d="M44 85H18V449H44 M600 85H625V449H600" opacity=".6"/>
      <path d="M327 48V486 M108 267H546" strokeDasharray="3 6" opacity=".7"/>
      <path d="M172 109L483 425 M172 425L483 109" strokeDasharray="2 9" opacity=".48"/>
      <circle cx="327" cy="267" r="219"/><circle cx="327" cy="267" r="201" strokeDasharray="1 6" opacity=".7"/>
      <circle cx="327" cy="267" r="179" stroke="#77213a" strokeOpacity=".6"/>
      <circle cx="327" cy="267" r="134" stroke="#77213a" strokeDasharray="2 4" opacity=".5"/>
      <circle cx="327" cy="267" r="49" stroke="#77213a" opacity=".75"/>
      <ellipse cx="327" cy="267" rx="238" ry="110" transform="rotate(-34 327 267)" stroke="#a6475a" strokeDasharray="2 6" opacity=".65"/>
      <path d="M327 48A219 219 0 0 1 546 267 M327 486A219 219 0 0 1 108 267" stroke="#ac354e" strokeWidth="1.7" strokeDasharray="29 18 4 9 51 19" opacity=".85"/>
      {ticks}
    </g>
    <g fill="#b26b76" fontFamily="monospace" fontSize="9" letterSpacing="1.1">
      <text x="43" y="36">FORM / 001</text><text x="596" y="36" textAnchor="end">VECTOR STUDY</text>
      <text x="327" y="41" textAnchor="middle">0°</text><text x="554" y="270">90°</text>
      <text x="327" y="499" textAnchor="middle">180°</text><text x="100" y="270" textAnchor="end">270°</text>
      <text x="43" y="512">PLANAR / 2D</text><text x="596" y="512" textAnchor="end">SZ / ARCHIVE</text>
      
      
      
      
    </g>
    <rect x="44" y="172" width="45" height="73" fill={`url(#${ids.dot})`}/><rect x="565" y="292" width="29" height="71" fill={`url(#${ids.dot})`}/>
    <g className="atlas-sweep" fill="none" transform="rotate(0 327 267)">
      <path d="M327 62A205 205 0 0 1 453 105" stroke="#d06576" strokeOpacity=".9" strokeWidth="2"/>
      <circle cx="327" cy="62" r="3.5" fill="#c24c60" filter={`url(#${ids.glow})`}/>
      <circle cx="453" cy="105" r="2" fill="#f0a1a6"/>
      <path d="M327 472A205 205 0 0 1 160 385" stroke="#a22740" strokeWidth="1.4" opacity=".8"/>
    </g>
    <g className="atlas-rose" fill="none" strokeLinejoin="round">
      {Array.from({length:24},(_,j)=><path key={j} d={roseCurve(j)} stroke={j%5===0?'#d26c7a':'#bd2945'} strokeOpacity={j%5===0?.7:.52} strokeWidth={j%5===0?1.2:.8}/>)}
      {Array.from({length:60},(_,j)=><path key={j} d={petalCurve(j)} stroke="#9d233c" strokeOpacity=".58" strokeWidth=".8"/>)}
      <path d={roseCurve(23)} stroke="#b94053" strokeWidth="1.65" filter={`url(#${ids.glow})`} />
      <path d={roseCurve(7)} stroke="#cc4d63" strokeWidth="1.1" strokeOpacity=".85"/>
    </g>
    <g className="atlas-guides" stroke="#c15c70" strokeWidth="1.05" fill="none">
      <path d="M176 126H128L101 99H43" opacity=".9"/>
      <path d="M121 94V104" opacity=".85"/>
      <circle cx="176" cy="126" r="6" fill="#200714"/><circle cx="176" cy="126" r="2.3" fill="#db8091" filter={`url(#${ids.glow})`}/>
      <g fontFamily="monospace" fontSize="10" letterSpacing=".8" fill="#d0a0a3" stroke="none">
        <text x="43" y="90">GEOMETRY</text><text x="43" y="113" fill="#aa5668" fontSize="8">5-LOBE FIELD</text>
      </g>
      <a className="atlas-node" href="#project-clearpath" aria-label="Design: read the Clearpath case study">
        <rect x="500" y="101" width="103" height="52" fill="transparent" stroke="none"/>
        <path d="M469 155H523L549 129H596 M543 124V134"/>
        <circle cx="469" cy="155" r="6" fill="#200714"/><circle className="node-light" cx="469" cy="155" r="2.5" fill="#db8091" filter={`url(#${ids.glow})`}/>
        <text x="596" y="120" textAnchor="end">DESIGN ↗</text><text x="596" y="143" textAnchor="end" className="node-caption">CLEARPATH</text>
      </a>
      <a className="atlas-node" href="#project-image-analysis" aria-label="Research: read the Image Analysis Platform case study">
        <rect x="38" y="402" width="121" height="53" fill="transparent" stroke="none"/>
        <path d="M176 407H131L107 432H43 M101 427V437"/>
        <circle cx="176" cy="407" r="6" fill="#200714"/><circle className="node-light" cx="176" cy="407" r="2.5" fill="#db8091" filter={`url(#${ids.glow})`}/>
        <text x="43" y="423">RESEARCH ↗</text><text x="43" y="447" className="node-caption">IMAGE ANALYSIS</text>
      </a>
      <a className="atlas-node" href="#project-maths-practice" aria-label="Build: read the Zaidi Maths case study">
        <rect x="510" y="385" width="93" height="54" fill="transparent" stroke="none"/>
        <path d="M478 398H529L547 416H596 M541 411V421"/>
        <circle cx="478" cy="398" r="6" fill="#200714"/><circle className="node-light" cx="478" cy="398" r="2.5" fill="#db8091" filter={`url(#${ids.glow})`}/>
        <text x="596" y="407" textAnchor="end">BUILD ↗</text><text x="596" y="431" textAnchor="end" className="node-caption">ZAIDI MATHS</text>
      </a>
    </g>
    <g transform="translate(44 472)" stroke="#b24456" strokeOpacity=".7">
      {Array.from({length:22},(_,i)=><line key={i} x1={i*3} x2={i*3} y1={0} y2={i%5===0?13:8} strokeWidth={i%4===0?1.5:.75}/>)}
    </g>
    <g transform="translate(544 60)" stroke="#b24456" fill="none" strokeOpacity=".75"><rect x="0" y="0" width="49" height="17"/><path d="M4 11L10 6L15 12L23 3L29 13L36 6L45 10"/></g>
  </svg>;
}
