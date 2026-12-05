type Book={name:string;chapters:string[][]};
const parts=import.meta.glob<{default:Book[]}>('./bible/part-*.json',{eager:true});
export const books=Object.keys(parts).sort().flatMap(key=>parts[key].default);
export const legacyRefs=['Psalm 1:1','Psalm 1:2','Psalm 1:3','John 15:5'];
export const passages=books.flatMap(b=>b.chapters.flatMap((c,i)=>c.map((text,j)=>({ref:b.name+' '+(i+1)+':'+(j+1),book:b.name,chapter:i+1,number:j+1,text}))));
export const byRef=new Map(passages.map((v,i)=>[v.ref,i]));
export const indexOfRef=(ref:string)=>byRef.get(ref)??byRef.get('Psalm 1:2')??0;
export const equivalent=(a:unknown,b:string)=>typeof a==='string'&&a.toLowerCase()===b.toLowerCase();
export function searchReferences(query:string){const q=query.trim().toLowerCase();return q?passages.filter(v=>v.ref.toLowerCase().includes(q)).slice(0,40):[];}

export function parseRange(input:string){
 const q=input.trim().replace(/[–—−]/g,'-').replace(/\s+/g,' ');
 const m=q.match(/^(.+?)\s*(\d+)\s*:\s*(\d+)(?:\s*-\s*(?:(\d+)\s*:\s*)?(\d+))?$/i);
 if(!m)return null;
 const normalize=(s:string)=>s.toLowerCase().replace(/^iii\s+|^3\s*/,'3 ').replace(/^ii\s+|^2\s*/,'2 ').replace(/^i\s+|^1\s*/,'1 ').replace(/\s+/g,' ').trim().replace(/^psalms$/,'psalm');
 const book=books.find(b=>normalize(b.name)===normalize(m[1]));
 if(!book)return null;
 const clamp=(n:number,max:number)=>Math.max(1,Math.min(max,n));
 const c1=clamp(Number(m[2]),book.chapters.length), c2=clamp(Number(m[4]||m[2]),book.chapters.length);
 const v1=clamp(Number(m[3]),book.chapters[c1-1].length),v2=clamp(Number(m[5]||m[3]),book.chapters[c2-1].length);
 const a=byRef.get(book.name+' '+c1+':'+v1)!,b=byRef.get(book.name+' '+c2+':'+v2)!;
 const first=Math.min(a,b),last=Math.max(a,b),start=passages[first],end=passages[last];
 const label=first===last?start.ref:start.ref+'–'+(start.chapter===end.chapter?end.number:end.chapter+':'+end.number);
 return {first,last,label,corrected:c1!==Number(m[2])||c2!==Number(m[4]||m[2])||v1!==Number(m[3])||v2!==Number(m[5]||m[3])||a>b};
}
