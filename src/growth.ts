export const growthStages=['Planted','Sprouting','Seedling','Sapling','Young tree','Established','Blossoming','Fruitful'] as const;
export type GrowthStage=0|1|2|3|4|5|6|7;
export type GardenPeriod='morning'|'day'|'evening'|'night';
export const growthThresholds=[0,1,10,50,200,600,1500,3000] as const;
export function growthStage(copied:number,meditated:number,practiced:number):GrowthStage{
 if(copied>=growthThresholds[7]&&meditated>=10&&practiced>=30)return 7;
 if(copied>=growthThresholds[6]&&meditated>=10)return 6;
 for(let i=5;i>=1;i--)if(copied>=growthThresholds[i])return i as GrowthStage;
 return 0;
}
export function gardenPeriod(date:Date):GardenPeriod{
 const h=date.getHours();
 return h<7||h>=20?'night':h<12?'morning':h<18?'day':'evening';
}
export const periodNames:Record<GardenPeriod,string>={morning:'Morning light',day:'Daylight',evening:'Evening light',night:'Night'};
export type GardenArtwork={version:1;scenes:Partial<Record<GrowthStage,Partial<Record<GardenPeriod,string>>>>};
export function gardenScene(art:GardenArtwork|undefined,stage:GrowthStage,period:GardenPeriod){
 const scene=art?.scenes[stage];
 return scene?.[period]||scene?.day||scene?.evening;
}
