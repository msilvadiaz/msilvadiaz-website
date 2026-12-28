const rings = Array.from({length: 150}, (_, i) => {
  const t = i * Math.PI / 75
  const radius = 109 + 19 * Math.sin(3*t)
  return <ellipse key={i} cx={radius} cy="0" rx={68 + 19*Math.cos(3*t)} ry="104"
    transform={`rotate(${2.4*i}) rotate(${38*Math.sin(3*t)} ${radius} 0)`} />
})

export function Sculpture() {
  return <svg className="sculpture" viewBox="-235 -215 470 430" fill="none" aria-hidden="true">
    <g stroke="var(--accent)" strokeWidth=".92" transform="rotate(-22)">{rings}</g>
  </svg>
}

export function Chart({index}) {
  return <svg className="chart" viewBox="0 0 320 140" fill="none" stroke="currentColor" aria-hidden="true">
    {index === 0 && <>
      <path d="M-5 116L36 88 62 98 102 51 135 71 169 45 203 64 246 29 271 40 330 6V150H-5Z" fill="currentColor" fillOpacity=".12" strokeWidth="2"/>
      <path d="M-5 130Q100 70 160 86T330 20" strokeDasharray="4 5"/>
      {[[36,88],[102,51],[169,45],[246,29]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="white" strokeWidth="2"/>)}
    </>}
    {index === 1 && <>
      {Array.from({length:88},(_,i)=>{
        const x = i*91%320, y = 70+Math.sin(i*43)*52 + Math.cos(i)*14
        return <circle key={i} cx={x} cy={y} r="3" fill={y>x*.6-26?'currentColor':'none'} />
      })}
      <path d="M43 0L277 140" strokeWidth="2" strokeDasharray="6 4"/>
    </>}
    {index === 2 && [39,68,50,85,62,99,81,113,93,126].map((h,i)=>
      <rect key={i} x={9+i*31} y={141-h} width="19" height={h} rx="3" fill="currentColor" fillOpacity={i%2?.65:.18}/>)}
  </svg>
}
