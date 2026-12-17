// Original SVG poses based on ReactBot's default agent shapes and palette.
export const colors = ["#3b82f6", "#8b5cf6", "#2dd4bf"];
export function Mascot({id, done=false}: {id:number; done?:boolean}) {
  return <svg className="rb-mascot" viewBox="0 0 220 132" aria-hidden="true" style={{color:colors[id]}}>
    <ellipse cx="110" cy="122" rx="85" ry="6" fill="#000" opacity=".32"/>
    <g className="rb-body">
      <g fill="currentColor">
        {id===0 ? <path d="M66 63Q66 40 98 12Q110 1 122 12Q154 40 154 63A44 41 0 0 1 66 63"/> :
         id===1 ? <rect x="56" y="24" width="108" height="73" rx="36"/> :
         <rect x="72" y="20" width="76" height="76" rx="19" transform="rotate(45 110 58)"/>}
      </g>
      <rect x="78" y="42" width="64" height="34" rx="17" fill="#091225"/>
      <g className="rb-eyes" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" fill="none">
        <path d={done?"M93 60q5-10 10 0m14 0q5-10 10 0":id===2?"M95 55l5 4m19 0 5-4":"M97 54v9m25-9v9"}/>
      </g>
      <path d="M83 38q5-5 10-8" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <g fill="currentColor"><ellipse className="rb-hand" cx="61" cy="101" rx="12" ry="10"/><ellipse className="rb-hand" cx="159" cy="101" rx="12" ry="10"/></g>
    <path d="M71 117l-6-34q-1-6 6-6h78q7 0 6 6l-6 34" fill="#303746" stroke="#667185" strokeWidth="1.4"/>
    <path d="M51 116h118q0 6-9 6H60q-9 0-9-6" fill="#8895ab"/>
    <path d="M104 94l-5 4 5 4m12-8 5 4-5 4m-4-11-4 14" stroke="#eef3ff" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <g className="rb-sparks" fill="currentColor"><path d="M37 36l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm142-17 2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/><circle cx="188" cy="68" r="3"/></g>
  </svg>;
}
