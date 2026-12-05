export const themes=['Mountain Refuge','Evening Stillness','Golden Meadow'] as const;
export type Theme=typeof themes[number];
export const pages=['Home','Type','Garden','Memory','Meditate','Settings'] as const;
export type Page=typeof pages[number];
export type Preferences={theme:Theme;appearance:'light'|'dark'|'system';visibility:number;motion:boolean;textSize:number;typing:'precise'|'relaxed'};
export const defaults:Preferences={theme:'Mountain Refuge',appearance:'system',visibility:18,motion:true,textSize:100,typing:'relaxed'};
export function route(hash:string):Page{if(hash.replace(/^#\/?/,'').toLowerCase()==='scribe')return 'Type';return pages.find(p=>p.toLowerCase()===hash.replace(/^#\/?/,'').toLowerCase())??'Home';}
export function normalize(v:Partial<Preferences>|undefined):Preferences{const x=v??{};return {theme:themes.includes(x.theme as Theme)?x.theme!:defaults.theme,appearance:['light','dark','system'].includes(x.appearance??'')?x.appearance!:defaults.appearance,visibility:typeof x.visibility==='number'&&Number.isFinite(x.visibility)?Math.max(0,Math.min(35,x.visibility)):defaults.visibility,motion:typeof x.motion==='boolean'?x.motion:defaults.motion,textSize:typeof x.textSize==='number'&&Number.isFinite(x.textSize)?Math.max(90,Math.min(140,x.textSize)):100,typing:x.typing==='precise'?'precise':'relaxed'};}
