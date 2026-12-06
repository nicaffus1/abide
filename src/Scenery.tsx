import {memo} from 'react';
import type {Theme} from './model';
import type {GardenPeriod} from './growth';

// A few static silhouettes, no filters, images, particles or animation.
const scenes:Record<Theme,{far:string;near:string;ground:string;accent:string}>={
 'Mountain Refuge':{far:'#89928c',near:'#74847e',ground:'#a3a18b',accent:'#eee6cc'},
 'Evening Stillness':{far:'#8b8991',near:'#737d85',ground:'#96999a',accent:'#e3d9c7'},
 'Golden Meadow':{far:'#b99b6e',near:'#a78d60',ground:'#c6ae81',accent:'#fff0c8'}
};
export const Scenery=memo(function Scenery({theme,period,embedded=false}:{theme:Theme;period:GardenPeriod;embedded?:boolean}){
 const p=scenes[theme],night=period==='night',dusk=period==='evening',morning=period==='morning';
 const far=night?'#777568':dusk?'#927968':p.far,near=night?'#68665b':dusk?'#816753':p.near;
 const ground=night?'#77705d':dusk?'#ab8862':p.ground;
 const sunX=morning?176:dusk?710:650,sunY=morning?310:dusk?390:165;
 const art=<g data-scenery={theme} opacity={night?.28:.37} pointerEvents="none">
  {night?<g fill="#e9d7ae"><path d="M677 134A33 33 0 1 0 708 181A28 28 0 0 1 677 134Z"/><circle cx="220" cy="145" r="2"/><circle cx="345" cy="97" r="1.7"/><circle cx="535" cy="197" r="1.5"/><circle cx="795" cy="238" r="2"/></g>:<circle cx={sunX} cy={sunY} r={morning||dusk?45:33} fill={p.accent}/>}
  {theme==='Mountain Refuge'?<>
    <path d="M0 565L122 405 188 459 303 278 377 374 450 329 540 449 657 299 745 409 810 358 900 473V790H0Z" fill={far} opacity=".65"/>
    <path d="M0 605L142 504 229 560 359 440 477 567 585 490 699 544 795 455 900 540V815H0Z" fill={near} opacity=".7"/>
    <path d="M0 702Q180 649 325 699T645 689T900 700V1100H0Z" fill={ground} opacity=".57"/>
  </>:theme==='Evening Stillness'?<>
    <path d="M0 525Q160 410 332 518T640 502T900 485V755H0Z" fill={far} opacity=".7"/>
    <path d="M0 627Q160 519 330 596T650 583T900 550V800H0Z" fill={near} opacity=".65"/>
    <path d="M0 685Q180 653 345 707T900 688V1100H0Z" fill={ground} opacity=".48"/>
    <g stroke={p.accent} fill="none" strokeLinecap="round" opacity=".66"><path d="M40 749H330M570 749H860M110 795H340M590 795H805M0 853H255M645 853H900" strokeWidth="2"/><path d="M155 902H310M570 915H750" strokeWidth="1.5"/></g>
  </>:<>
    <path d="M0 556Q205 408 407 553T900 485V780H0Z" fill={far} opacity=".72"/>
    <path d="M0 655Q190 544 397 620T900 570V850H0Z" fill={near} opacity=".65"/>
    <path d="M0 736Q216 657 450 736T900 702V1100H0Z" fill={ground} opacity=".65"/>
    <g stroke={near} strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7">{[75,113,158,742,787,831].map((x,i)=><path key={x} d={'M'+x+' 777q'+(i%2?10:-10)+' -23 '+(i%2?2:-2)+' -49m0 26q'+(i%2?-10:10)+' -9 '+(i%2?-15:15)+' -15'}/>)}</g>
  </>}
 </g>;
 return embedded?art:<svg className="garden-landscape" viewBox="0 0 900 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art}</svg>;
});
