import {memo,useId} from 'react';
import type {Theme} from './model';
import {growthStages,visualStages,periodNames,type GrowthStage,type GardenPeriod} from './growth';

export const paintedGardenAvailable=true;
const palettes:Record<Theme,string[]>={
 'Mountain Refuge':['#e8dfce','#b9a688','#594b3b','#ad8748','#f4e7c9','#c7a66a'],
 'Evening Stillness':['#c9c3b8','#89827b','#443c39','#a99b89','#f5eee1','#c8b89e'],
 'Golden Meadow':['#e8d3ad','#a47c4d','#573b28','#b08035','#fff0c8','#dbad5d']
};
const rand=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
type Branch={x:number;y:number;ex:number;ey:number;cx:number;cy:number;w:number;depth:number;seed:number};
function tree(stage:GrowthStage){
 const branches:Branch[]=[];const tips:{x:number;y:number;seed:number}[]=[];
 const size=[0,75,135,215,300,380,410,430][stage];
 const levels=[0,1,2,3,4,5,5,5][stage];
 function grow(x:number,y:number,len:number,angle:number,w:number,depth:number,seed:number){
  const a=angle+(rand(seed)-.5)*.16;const ex=x+Math.sin(a)*len,ey=y-Math.cos(a)*len;
  const cx=x+Math.sin(a-.15)*len*.48,cy=y-Math.cos(a-.15)*len*.52;
  branches.push({x,y,ex,ey,cx,cy,w,depth,seed});
  if(depth===0){tips.push({x:ex,y:ey,seed});return;}
  const spread=.40+rand(seed+8)*.28;
  grow(ex,ey,len*(.65+rand(seed+1)*.10),a-spread,w*.58,depth-1,seed*3+1);
  grow(ex,ey,len*(.61+rand(seed+2)*.13),a+spread,w*.55,depth-1,seed*3+2);
  if(depth>2)grow(cx+(ex-cx)*.3,cy+(ey-cy)*.3,len*.61,a+(seed%2?1:-1)*.85,w*.40,depth-2,seed*3+3);
 }
 if(stage>0)grow(450,765,size*.62,-.07,Math.max(2,size*.065),levels,13);
 return {branches,tips};
}
const trees=Array.from({length:8},(_,i)=>tree(i as GrowthStage));
export const Garden=memo(function Garden({theme,stage=0,visualStage,period='day',motion=false,fit=false}:{theme:Theme;motion?:boolean;stage?:GrowthStage;visualStage?:number;period?:GardenPeriod;fit?:boolean}){
 const id=useId().replace(/[^a-zA-Z0-9_-]/g,'');const u=(s:string)=>'url(#'+id+s+')';
 const [paper,edge,bark,gold,ivory,bronze]=palettes[theme];
 const night=period==='night',evening=period==='evening',morning=period==='morning';
 const bg=night?'#282622':evening?'#b19a7c':paper, rim=night?'#151514':evening?'#6c5340':edge;
 const light=night?'#d2aa65':morning?'#fff5dc':ivory;

 const v=visualStage??[0,1,3,5,7,21,35,49][stage];
 const s=(v===0?0:v<3?1:v<5?2:v<7?3:v<14?4:v<23?5:v<35?6:7) as GrowthStage;
 const {branches,tips}=trees[s];
 const leafCount=s===1?3:s===2?5:s===3?9:s<6?11:14;
 const scale=v===0?1:v<8?.78+v*.025:.94;
 const grafts=[
 {start:8,color:'#89956c',wood:'#86784f',fruit:'#a68b57',name:'Kiwi',tx:205,ty:395},
 {start:15,color:'#a8796e',wood:'#936c55',fruit:'#b65349',name:'Apple',tx:695,ty:400},
 {start:22,color:'#c0a168',wood:'#9e8150',fruit:'#d89b42',name:'Citrus',tx:155,ty:250},
 {start:29,color:'#a38ba7',wood:'#8c756a',fruit:'#795681',name:'Fig',tx:750,ty:255},
 {start:36,color:'#b98a93',wood:'#956d60',fruit:'#a83f59',name:'Pomegranate',tx:325,ty:145},
 {start:43,color:'#acb18a',wood:'#92915f',fruit:'#c1ba60',name:'Pear',tx:570,ty:145}];
 function graft(f:typeof grafts[number],i:number){
  if(v<f.start)return null;
  const phase=Math.min(6,v-f.start),age=[.12,.28,.46,.64,.79,.91,1][phase];
  const desiredX=450+(f.tx-450)*.27,desiredY=550-i*.065*500;
  const candidates=branches.filter(b=>b.depth>=1&&b.ey<680&&b.ey>240);
  const anchor=candidates.reduce<Branch|undefined>((best,b)=>!best||Math.hypot(b.ex-desiredX,b.ey-desiredY)<Math.hypot(best.ex-desiredX,best.ey-desiredY)?b:best,undefined);
  const x=anchor?anchor.ex:450,y=anchor?anchor.ey:575;
  const dx=f.tx-x,dy=f.ty-y,ex=x+dx*age,ey=y+dy*age;
  const side=f.tx<450?-1:1,seed=1000+i*91;
  const nodes:{x:number;y:number;k:number}[]=[];
  return <g key={f.name} data-graft={f.name} data-phase={phase}>
   <path d={`M${x} ${y} C${x+dx*.18*age} ${y-34*age} ${ex-side*40*age} ${ey+42*age} ${ex} ${ey}`} fill="none" stroke={f.wood} strokeWidth={2.2+age*4} strokeLinecap="round"/>
   {Array.from({length:phase<2?0:3+phase},(_,j)=>{
    const p=(j+1)/(4+phase),bx=x+(ex-x)*p,by=y+(ey-y)*p;
    // Points lie on the primary cubic; daughter shoots curve outward and upward.
    const q=1-p,c1x=x+dx*.18*age,c1y=y-34*age,c2x=ex-side*40*age,c2y=ey+42*age;
    const sx=q*q*q*x+3*q*q*p*c1x+3*q*p*p*c2x+p*p*p*ex,sy=q*q*q*y+3*q*q*p*c1y+3*q*p*p*c2y+p*p*p*ey;
    const direction=j%2===0?-1:1,len=(28+rand(seed+j)*42)*age;
    const tx=Math.max(95,Math.min(805,sx+direction*len)),ty=Math.max(100,sy-len*(.65+rand(seed+j+10)*.5));
    nodes.push({x:tx,y:ty,k:j});
    return <g key={j}><path d={`M${sx} ${sy} Q${sx+direction*len*.65} ${sy-8} ${tx} ${ty}`} stroke={f.wood} strokeWidth={1.1+age*1.5} fill="none" strokeLinecap="round"/>
    {phase>=3&&[-1,1].map((d,k)=>{const xx=tx+d*len*.34,yy=ty-len*.24;nodes.push({x:xx,y:yy,k:100+j*2+k});return <path key={k} d={`M${tx} ${ty} Q${tx+d*len*.2} ${ty-3} ${xx} ${yy}`} stroke={f.wood} strokeWidth=".9" fill="none"/>})}</g>;
   })}
   {phase>=1&&nodes.concat([{x:ex,y:ey,k:999}]).map(n=><g key={n.k}>
    {Array.from({length:phase<3?3:7+phase},(_,j)=>{const z=seed+n.k*37+j*13,angle=rand(z)*Math.PI*2,r=(9+age*21)*Math.sqrt(rand(z+1)),lx=n.x+Math.cos(angle)*r,ly=n.y+Math.sin(angle)*r*.7,l=5+rand(z+2)*6;return <g key={j} transform={`translate(${lx} ${ly}) rotate(${rand(z+3)*360})`}><path d={`M0 ${-l} Q${l*.55} ${-l*.5} ${l*.55} 0 Q${l*.5} ${l*.55} 0 ${l} Q${-l*.55} ${l*.5} ${-l*.55} 0 Q${-l*.55} ${-l*.5} 0 ${-l}Z`} fill={j%4===0?u('pearl'):j%5===0?u('leaf'):f.color} opacity={.77+rand(z+4)*.22}/><path d={`M0 ${-l*.7}L0 ${l*.7}`} stroke={ivory} strokeWidth=".55" opacity=".55"/></g>})}
    {phase>=4&&n.k%3===0&&<g transform={`translate(${n.x+4} ${n.y+13}) scale(${phase===5?.58:1})`}>
     {phase===4?<g fill={ivory}>{[0,1,2,3,4].map(k=><circle key={k} cx={Math.cos(k*1.257)*3} cy={Math.sin(k*1.257)*3} r="2.7"/>)}<circle r="2" fill={gold}/></g>:<>
     <path d="M0 -7Q2 -11 1 -14" stroke={f.wood} strokeWidth="1.4" fill="none"/>
     {i===5?<path d="M0 -9C-4 -9 -3 -3 -7 1C-13 12 12 12 7 1C3 -3 4 -9 0 -9Z" fill={f.fruit}/>:i===3?<path d="M0 -9Q-3 -4 -8 4Q-10 13 0 13Q10 13 8 4Q3 -4 0 -9Z" fill={f.fruit}/>:i===1?<path d="M0 -6C-13 -13 -13 9 -3 10Q0 8 3 10C13 9 13 -13 0 -6Z" fill={f.fruit}/>:<ellipse rx={i===0?6:8} ry={i===0?10:8} fill={f.fruit}/>}
     <ellipse cx="-2.5" cy="-3" rx="2" ry="3" fill="#fff5d5" opacity=".48"/>{i===4&&<path d="M-4 7l2 4 2 -3 2 3 2 -4" stroke={f.fruit} fill="none"/>}</>}
    </g>}
   </g>)}
  </g>;
 }

 return <svg className="scene sacred-scene" viewBox="0 0 900 1100" preserveAspectRatio={fit?"xMidYMid meet":"xMidYMid slice"} role="img" aria-label={(visualStage===undefined?growthStages[stage]:visualStages[v])+' tree, '+periodNames[period]}>
 <defs>
 <radialGradient id={id+'paper'} cx={morning?'.29':evening?'.73':'.5'} cy=".38" r=".79"><stop stopColor={night?'#514332':light}/><stop offset=".48" stopColor={bg}/><stop offset="1" stopColor={rim}/></radialGradient>
 <linearGradient id={id+'wood'} x1="0" y1="0" x2="1" y2=".3"><stop stopColor={night?'#261b13':bark}/><stop offset=".45" stopColor={night?'#795938':bronze}/><stop offset=".68" stopColor={night?'#453221':bark}/><stop offset="1" stopColor={night?'#8c6940':edge}/></linearGradient>
 <linearGradient id={id+'leaf'} x1="0" y1="0" x2="1" y2="1"><stop stopColor={ivory}/><stop offset=".36" stopColor={bronze}/><stop offset=".68" stopColor={gold}/><stop offset="1" stopColor={bark}/></linearGradient>
 <linearGradient id={id+'pearl'} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff9e9"/><stop offset=".52" stopColor={ivory}/><stop offset="1" stopColor={bronze}/></linearGradient>
 <radialGradient id={id+'fruit'} cx=".3" cy=".25"><stop stopColor="#fff1bd"/><stop offset=".35" stopColor="#d6a34e"/><stop offset="1" stopColor="#79502a"/></radialGradient>
 <filter id={id+'grain'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".63" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id={id+'shadow'} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="2" dy="4" stdDeviation="2" floodColor="#33271d" floodOpacity=".25"/></filter>
 <radialGradient id={id+'ground'}><stop stopColor={bark} stopOpacity=".31"/><stop offset="1" stopColor={bark} stopOpacity="0"/></radialGradient>
 </defs>
 {!fit&&<><rect width="900" height="1100" fill={u('paper')}/><rect width="900" height="1100" filter={u('grain')} opacity={night?.075:.12} style={{mixBlendMode:'multiply'}}/></>}
 <ellipse cx="450" cy="774" rx={v===0?24:65+s*15} ry="13" fill={u('ground')}/>
 <g transform={"translate(450 765) scale("+scale+") translate(-450 -765)"}>
 {v===0?<g transform="translate(450 763) rotate(-29)" filter={u('shadow')}><ellipse rx="7" ry="13" fill={u('wood')}/><path d="M0 -10Q-3 0 0 10" fill="none" stroke={ivory} opacity=".65"/></g>:<g className={motion?"tree-sway":"tree-still"}>
 <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter={u('shadow')}>
 {s>2&&Array.from({length:7},(_,i)=><path key={i} d={'M450 752Q'+(450+(i-3)*12)+' 773 '+(450+(i-3)*22)+' '+(774+rand(i)*13)} stroke={u('wood')} strokeWidth={2+s*.65}/>)}
 {branches.map((b,i)=><g key={i}><path d={'M'+b.x+' '+b.y+'Q'+b.cx+' '+b.cy+' '+b.ex+' '+b.ey} stroke={u('wood')} strokeWidth={Math.max(.65,b.w)}/>{b.w>4&&<path d={'M'+(b.x-b.w*.17)+' '+b.y+'Q'+(b.cx-b.w*.12)+' '+b.cy+' '+b.ex+' '+b.ey} stroke={ivory} strokeOpacity=".36" strokeWidth={b.w*.12}/>}</g>)}
 </g>
 {grafts.map((f,i)=>i%2===0?graft(f,i):null)}
 <g filter={u('shadow')}>{tips.flatMap((t,j)=>Array.from({length:leafCount},(_,i)=>{
 const seed=t.seed*41+i*17;const radius=(s===1?13:s===2?20:s===3?28:40)*Math.sqrt(rand(seed));const angle=rand(seed+5)*Math.PI*2;const x=t.x+Math.cos(angle)*radius,y=t.y+Math.sin(angle)*radius*.75;const l=s===1?12:5+rand(seed+8)*10;const w=l*(.37+rand(seed+9)*.24);
 return <g key={j+'-'+i} transform={'translate('+x+' '+y+') rotate('+(rand(seed+2)*360)+')'}><path d={'M0 '+(-l)+'Q'+w+' '+(-l*.65)+' '+w+' 0Q'+w*.8+' '+l*.6+' 0 '+l+'Q'+(-w)+' '+l*.4+' '+(-w)+' 0Q'+(-w)+' '+(-l*.65)+' 0 '+(-l)+'Z'} fill={u(s>=6&&i%3===0?'pearl':i%4===0?'pearl':'leaf')} opacity={.79+rand(seed+3)*.21}/><path d={'M0 '+(-l*.8)+'Q-1 0 0 '+l*.8} stroke={ivory} strokeWidth=".65" fill="none" opacity=".64"/></g>;
 }))}</g>

 {grafts.map((f,i)=>i%2===1?graft(f,i):null)}
 {motion&&v>=5&&<g className="garden-drifting-leaf" aria-hidden="true"><ellipse cx="390" cy="480" rx="4" ry="8" fill={gold}/></g>}
 {motion&&v>=13&&<g className="garden-falling-fruit" aria-hidden="true"><ellipse cx="390" cy="575" rx="5" ry="7" fill={grafts.filter(f=>v>=f.start+5)[Math.max(0,grafts.filter(f=>v>=f.start+5).length-1)]?.fruit??gold}/></g>}
 </g>}
 </g>
 </svg>;
});
