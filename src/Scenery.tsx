import {memo} from 'react';
import type {Theme} from './model';
import type {GardenPeriod} from './growth';
const contours:Record<Theme,string>={
 'Mountain Refuge':'M0 650L160 575 240 615 355 500 465 610 615 525 740 620 900 560V1100H0Z',
 'Evening Stillness':'M0 655Q225 630 450 655T900 655V1100H0Z',
 'Golden Meadow':'M0 655Q220 540 450 655T900 620V1100H0Z'
};
const tones:Record<Theme,string>={'Mountain Refuge':'#7c887c','Evening Stillness':'#82888d','Golden Meadow':'#b49b72'};
export const Scenery=memo(function Scenery({theme,period,embedded=false}:{theme:Theme;period:GardenPeriod;embedded?:boolean}){
 const night=period==='night',dusk=period==='evening',morning=period==='morning';
 const tone=night?'#a39b84':dusk?'#94775c':tones[theme];
 const art=<g data-scenery={theme} pointerEvents="none">
  <path d={contours[theme]} fill={tone} opacity={night?.09:.13}/>
  {night?<path d="M695 221A19 19 0 1 0 713 248A16 16 0 0 1 695 221Z" fill="#e9d7ae" opacity=".32"/>:<circle cx={morning?220:dusk?710:650} cy={morning?360:dusk?440:220} r="23" fill="#fff1cf" opacity=".4"/>}
  <path data-ground-plane="true" d="M-2000 787Q-300 725 450 765Q1200 725 2900 787V1500H-2000Z" fill={tone} opacity={night?.14:.19}/>
  {theme==='Evening Stillness'&&<path d="M125 710H315M610 710H775" stroke={tone} strokeWidth="1.5" strokeLinecap="round" opacity=".14"/>}
 </g>;
 return embedded?art:<svg className="garden-landscape" viewBox="0 0 900 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art}</svg>;
});
