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
 const v=visualStage??[0,1,3,5,7,13,19,25][stage];const s=Math.min(7,v===0?0:v<3?1:v<5?2:v<7?3:v<10?4:v<15?5:v<21?6:7) as GrowthStage;const {branches,tips}=trees[s];const leafCount=s===1?3:s===2?5:s===3?9:s<6?11:14;const scale=v===0?1:Math.min(1,.66+(v%5)*.075);const grafts=[{start:8,color:'#8c9c65',fruit:'#a78b52',name:'Kiwi'},{start:11,color:'#a66b60',fruit:'#bd5149',name:'Apple'},{start:14,color:'#c79c50',fruit:'#df9b39',name:'Citrus'},{start:17,color:'#8d7896',fruit:'#855b8e',name:'Fig'},{start:20,color:'#a96678',fruit:'#a83c58',name:'Pomegranate'},{start:23,color:'#a5aa70',fruit:'#c4c86c',name:'Pear'}];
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
 <rect width="900" height="1100" fill={u('paper')}/><rect width="900" height="1100" filter={u('grain')} opacity={night?.075:.12} style={{mixBlendMode:'multiply'}}/>
 <g fill="none" stroke={light} opacity=".13">{Array.from({length:35},(_,i)=><path key={i} d={'M'+(rand(i+22)*900-150)+' '+(620+rand(i+12)*220)+'q180 -16 380 3'} strokeWidth={.5+rand(i+44)*2}/>)}</g>
 <ellipse cx="450" cy="774" rx={stage===0?38:80+stage*19} ry="30" fill={u('ground')}/>
 <g opacity=".7" fill={gold}>{Array.from({length:stage===0?15:40+stage*8},(_,i)=><ellipse key={i} cx={450+(rand(i+12)-.5)*(stage===0?65:150+stage*45)} cy={767+(rand(i+123)-.5)*32} rx={1+rand(i+91)*3} ry={.5+rand(i+8)*1.4} transform={'rotate('+rand(i+8)*180+' 450 767)'}/>)}</g>
 <g transform={"translate(450 765) scale("+scale+") translate(-450 -765)"}>
 {v===0?<g transform="translate(450 763) rotate(-29)" filter={u('shadow')}><ellipse rx="7" ry="13" fill={u('wood')}/><path d="M0 -10Q-3 0 0 10" fill="none" stroke={ivory} opacity=".65"/></g>:<g className={motion?"tree-sway":"tree-still"}>
 <g fill="none" strokeLinecap="round" strokeLinejoin="round" filter={u('shadow')}>
 {s>2&&Array.from({length:7},(_,i)=><path key={i} d={'M450 752Q'+(450+(i-3)*12)+' 773 '+(450+(i-3)*22)+' '+(774+rand(i)*13)} stroke={u('wood')} strokeWidth={2+s*.65}/>)}
 {branches.map((b,i)=><g key={i}><path d={'M'+b.x+' '+b.y+'Q'+b.cx+' '+b.cy+' '+b.ex+' '+b.ey} stroke={u('wood')} strokeWidth={Math.max(.65,b.w)}/>{b.w>4&&<path d={'M'+(b.x-b.w*.17)+' '+b.y+'Q'+(b.cx-b.w*.12)+' '+b.cy+' '+b.ex+' '+b.ey} stroke={ivory} strokeOpacity=".36" strokeWidth={b.w*.12}/>}</g>)}
 </g>
 <g filter={u('shadow')}>{tips.flatMap((t,j)=>Array.from({length:leafCount},(_,i)=>{
 const s=t.seed*41+i*17;const radius=(s===1?13:s===2?20:s===3?28:40)*Math.sqrt(rand(s));const angle=rand(s+5)*Math.PI*2;const x=t.x+Math.cos(angle)*radius,y=t.y+Math.sin(angle)*radius*.75;const l=s===1?12:5+rand(s+8)*10;const w=l*(.37+rand(s+9)*.24);
 return <g key={j+'-'+i} transform={'translate('+x+' '+y+') rotate('+(rand(s+2)*360)+')'}><path d={'M0 '+(-l)+'Q'+w+' '+(-l*.65)+' '+w+' 0Q'+w*.8+' '+l*.6+' 0 '+l+'Q'+(-w)+' '+l*.4+' '+(-w)+' 0Q'+(-w)+' '+(-l*.65)+' 0 '+(-l)+'Z'} fill={u(s>=6&&i%3===0?'pearl':i%4===0?'pearl':'leaf')} opacity={.79+rand(s+3)*.21}/><path d={'M0 '+(-l*.8)+'Q-1 0 0 '+l*.8} stroke={ivory} strokeWidth=".65" fill="none" opacity=".64"/></g>;
 }))}</g>

 {grafts.map((f,i)=>{if(v<f.start)return null;const age=Math.min(1,(v-f.start+1)/3);const side=i%2===0?-1:1;const y=650-Math.floor(i/2)*95;const ex=450+side*(70+Math.floor(i/2)*30)*age;const ey=y-(70+Math.floor(i/2)*12)*age;
 return <g key={f.name} data-graft={f.name}><path d={'M450 '+y+' Q'+(450+side*35)+' '+(y-30)+' '+ex+' '+ey} stroke={f.color} strokeWidth={4+age*4} strokeLinecap="round" fill="none"/>{Array.from({length:Math.ceil(12*age)},(_,j)=>{const x=ex+(rand(i*100+j)-.5)*65*age,yy=ey+(rand(i*100+j+40)-.5)*65*age;return <g key={j}><path d={'M'+ex+' '+ey+' Q'+(ex+side*9)+' '+(yy+8)+' '+x+' '+yy} stroke={f.color} strokeWidth="1.3" fill="none"/><ellipse cx={x} cy={yy} rx="5" ry="10" transform={'rotate('+rand(j+i*30)*180+' '+x+' '+yy+')'} fill={f.color}/>{v>=f.start+1&&j%3===0&&<g transform={'translate('+x+' '+(yy+11)+')'}>{v===f.start+1?<circle r="3" fill={ivory}/>:<><path d="M0 -8l2 -6" stroke={bark} strokeWidth="1.5"/>{i===5?<path d="M0 -9C-4 -9 -3 -3 -7 1C-13 12 12 12 7 1C3 -3 4 -9 0 -9Z" fill={f.fruit}/>:i===3?<path d="M0 -9Q-3 -4 -8 4Q-10 13 0 13Q10 13 8 4Q3 -4 0 -9Z" fill={f.fruit}/>:<ellipse rx={i===0?6:8} ry={i===0?10:8} fill={f.fruit}/>}<ellipse cx="-2" cy="-3" rx="2" ry="3" fill="#fff5d5" opacity=".45"/>{i===4&&<path d="M-4 -7l2 -4 2 3 2 -3 2 4" stroke={f.fruit} fill="none"/>}</>}</g>}</g>})}</g>})}
 {motion&&v>=5&&<g className="garden-drifting-leaf" aria-hidden="true"><ellipse cx="390" cy="480" rx="4" ry="8" fill={gold}/></g>}
 {motion&&v>=10&&<g className="garden-falling-fruit" aria-hidden="true"><ellipse cx="390" cy="575" rx="5" ry="7" fill={grafts.filter(f=>v>=f.start+2)[Math.max(0,grafts.filter(f=>v>=f.start+2).length-1)]?.fruit??gold}/></g>}
 </g>}
 </g>
 </svg>;
});
