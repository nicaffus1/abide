import {useId,memo} from 'react';
import type {Theme} from './model';
import {gardenScene,growthStages,periodNames,type GardenArtwork,type GrowthStage,type GardenPeriod} from './growth';
const modules=import.meta.glob<GardenArtwork>('./garden-art.json',{eager:true,import:'default'});
const artwork=modules['./garden-art.json'];
export const paintedGardenAvailable=Boolean(artwork?.scenes&&Object.keys(artwork.scenes).length===8);
const palettes:Record<Theme,string[]>={'Mountain Refuge':['#8eafbb','#f4e8cb','#526d76','#74918b','#a4b29b','#384f42','#71999b','#d9aeb4'],'Evening Stillness':['#17263d','#9b8297','#424c69','#56697a','#6a8181','#263d42','#526f91','#bfa2cb'],'Golden Meadow':['#d4a980','#fff0c7','#947c70','#ac987c','#c2bf8a','#526447','#8eaaa1','#e7bd9c']};
const rand=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const LegacyGarden=memo(function LegacyGarden({theme}:{theme:Theme}){
const id=useId().replace(/:/g,'');const [sky,light,far,mid,meadow,shade,water,flower]=palettes[theme];const evening=theme==='Evening Stillness';const ref=(s:string)=>'url(#'+id+s+')';
return <svg className="scene" viewBox="0 0 900 1200" preserveAspectRatio="xMidYMid slice" role="img" aria-label={theme+' garden illustration'}>
<defs><linearGradient id={id+'sky'} x1="0" y1="0" x2="0" y2="1"><stop stopColor={sky}/><stop offset="1" stopColor={light}/></linearGradient><linearGradient id={id+'land'} x2="0" y2="1"><stop stopColor={meadow}/><stop offset="1" stopColor={shade}/></linearGradient><linearGradient id={id+'river'} x1="0" y1="0" x2=".7" y2="1"><stop stopColor={light}/><stop offset=".28" stopColor={water}/><stop offset="1" stopColor={shade}/></linearGradient><radialGradient id={id+'glow'}><stop stopColor={light} stopOpacity=".8"/><stop offset="1" stopColor={light} stopOpacity="0"/></radialGradient><radialGradient id={id+'bloom'} cx=".35" cy=".25"><stop stopColor={light}/><stop offset=".45" stopColor={flower}/><stop offset="1" stopColor={evening?'#605d81':'#9a777d'}/></radialGradient><filter id={id+'blur'}><feGaussianBlur stdDeviation="13"/></filter></defs>
<rect width="900" height="1200" fill={ref('sky')}/><circle cx="680" cy="220" r="190" fill={ref('glow')}/><circle cx="680" cy="220" r={evening?33:49} fill={light} opacity=".95"/>
{evening&&Array.from({length:70},(_,i)=><circle key={i} cx={rand(i+1)*900} cy={rand(i+91)*390} r={.5+rand(i+8)*1.5} fill="#fff4da" opacity={.2+rand(i+70)*.6}/>)}
<g opacity=".25" fill={light} filter={ref('blur')}><path d="M-80 260Q150 190 350 252T980 245L980 282Q650 275 420 287T-80 295Z"/><path d="M-50 395Q230 352 480 395T980 380L980 410H-50Z"/></g>
<path d="M0 520L80 417 144 456 253 294 292 339 335 293 416 417 485 361 579 450 676 322 735 382 802 340 900 485V800H0Z" fill={far}/><path d="M80 417L144 456 253 294 292 339 335 293 416 417 335 348 306 379 255 319 221 403 180 419Z" fill={light} opacity={theme==='Mountain Refuge'?.68:.14}/><path d="M0 593Q100 474 235 511T480 548Q680 440 900 530V890H0Z" fill={mid}/><path d="M0 668Q220 565 420 636T900 575V1200H0Z" fill={ref('land')}/>
{Array.from({length:85},(_,i)=>{const x=rand(i+11)*900,y=550+rand(i+211)*115,s=7+rand(i+321)*34;return <path key={i} d={'M'+x+' '+(y-s)+'l'+(-s*.36)+' '+s+'h'+(s*.72)+'Z'} fill={shade} opacity={.18+rand(i+44)*.35}/>})}
<path d="M565 623C425 652 701 690 560 745S225 812 332 895 664 1028 540 1200H900V966C750 881 535 874 675 795S720 676 597 623Z" fill={ref('river')}/>
<g className="ripples" stroke={light} strokeLinecap="round" fill="none">{Array.from({length:48},(_,i)=>{const y=705+rand(i+91)*495,x=460+rand(i+17)*400;return <path key={i} d={'M'+x+' '+y+'h'+(12+rand(i+8)*95)} strokeWidth={.8+rand(i+6)*2} opacity={.08+rand(i+20)*.3}/>})}</g>
<path d="M0 945Q150 822 340 884Q423 940 395 1200H0Z" fill={shade} opacity=".75"/>
<g transform="translate(252 798)"><path d="M-55 18Q-17 -8 -8 -100L-26 -204 -9 -190 12 -126 31 -220 48 -223 24 -95Q14 -14 64 17L18 9 -8 24Z" fill="#574b43"/><g stroke="#62534c" strokeLinecap="round" fill="none"><path d="M7 -93Q-27 -179 -124 -220M15 -135Q66 -204 129 -227M6 -155Q-8 -239 22 -288M-17 -161Q-80 -183 -149 -181M29 -165Q88 -168 158 -188" strokeWidth="11"/><path d="M-4 -90Q-6 -29 -27 5M11 -87Q18 -28 43 8" stroke="#a39379" opacity=".55" strokeWidth="3"/></g>
<g className="canopy">{Array.from({length:220},(_,i)=>{const a=rand(i+701)*Math.PI*2,r=Math.sqrt(rand(i+900)),x=Math.cos(a)*188*r,y=-230+Math.sin(a)*112*r;return <ellipse key={i} cx={x} cy={y} rx={9+rand(i+150)*23} ry={6+rand(i+250)*15} fill={ref('bloom')} opacity={.55+rand(i+500)*.4}/>})}{Array.from({length:85},(_,i)=><circle key={i} cx={(rand(i+180)-.5)*280} cy={-310+rand(i+310)*145} r={1+rand(i+10)*2.6} fill={light} opacity=".72"/>)}</g></g>
<g fill={flower}>{Array.from({length:18},(_,i)=><ellipse className="petal" key={i} cx={140+rand(i+33)*340} cy={550+rand(i+90)*280} rx="3.5" ry="2"  opacity=".6"/>)}</g>
<g strokeLinecap="round">{Array.from({length:190},(_,i)=>{const x=rand(i+500)*900,y=890+rand(i+140)*310;if(x>370&&x<790&&y<1130)return null;const h=8+rand(i+300)*35;return <path key={i} d={'M'+x+' '+y+'q'+(-h*.4)+' '+(-h*.6)+' '+(-h*.15)+' '+(-h)} stroke={i%4===0?meadow:shade} strokeWidth={1+rand(i+18)*2} opacity=".65"/>})}</g>

</svg>},(a,b)=>a.theme===b.theme);

export const Garden=memo(function Garden({theme,stage=0,period='day'}:{theme:Theme;motion?:boolean;stage?:GrowthStage;period?:GardenPeriod}){
 const scene=paintedGardenAvailable?gardenScene(artwork,stage,period):undefined;
 if(scene){const exact=!!artwork?.scenes[stage]?.[period];return <img className={'scene painted-scene'+(exact?'':' lighting-'+period)} src={scene} alt={growthStages[stage]+' garden, '+periodNames[period]} draggable={false} decoding="async"/>;}
 return <div className={'scene garden-fallback lighting-'+period}><LegacyGarden theme={theme}/></div>;
});
