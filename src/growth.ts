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

export const visualStages=["Planted","Sprouting","First leaves","Seedling","Deepening roots","Sapling","Young branches","Young tree","Kiwi graft","Kiwi shoot","Kiwi branching","Kiwi foliage","Kiwi blossoms","Kiwi young fruit","Kiwi ripe fruit","Apple graft","Apple shoot","Apple branching","Apple foliage","Apple blossoms","Apple young fruit","Apple ripe fruit","Citrus graft","Citrus shoot","Citrus branching","Citrus foliage","Citrus blossoms","Citrus young fruit","Citrus ripe fruit","Fig graft","Fig shoot","Fig branching","Fig foliage","Fig blossoms","Fig young fruit","Fig ripe fruit","Pomegranate graft","Pomegranate shoot","Pomegranate branching","Pomegranate foliage","Pomegranate blossoms","Pomegranate young fruit","Pomegranate ripe fruit","Pear graft","Pear shoot","Pear branching","Pear foliage","Pear blossoms","Pear young fruit","Fruitful"] as const;
export const visualThresholds=[0,1,3,10,20,50,100,200,260,293,327,360,393,427,460,480,515,550,585,620,655,690,720,783,847,910,973,1037,1100,1150,1233,1317,1400,1483,1567,1650,1700,1800,1900,2000,2100,2200,2300,2350,2458,2567,2675,2783,2892,3000] as const;
export function visualGrowth(copied:number,meditated:number,practiced:number){
 let n=0;for(let i=1;i<visualThresholds.length;i++)if(copied>=visualThresholds[i])n=i;
 if(meditated<10)n=Math.min(n,28);
 if(practiced<30)n=Math.min(n,48);
 return n;
}
export const previewPeriods=['morning','day','evening','night'] as const;
