type Book={name:string;chapters:string[][]};
const parts=import.meta.glob<{default:Book[]}>('./bible/part-*.json',{eager:true});
export const books=Object.keys(parts).sort().flatMap(key=>parts[key].default);
export const legacyRefs=['Psalm 1:1','Psalm 1:2','Psalm 1:3','John 15:5'];
export const passages=books.flatMap(b=>b.chapters.flatMap((c,i)=>c.map((text,j)=>({ref:b.name+' '+(i+1)+':'+(j+1),book:b.name,chapter:i+1,number:j+1,text}))));
export const byRef=new Map(passages.map((v,i)=>[v.ref,i]));
export const indexOfRef=(ref:string)=>byRef.get(ref)??byRef.get('Psalm 1:2')??0;
export const equivalent=(a:unknown,b:string)=>typeof a==='string'&&a.toLowerCase()===b.toLowerCase();
export function searchReferences(query:string){const q=query.trim().toLowerCase();return q?passages.filter(v=>v.ref.toLowerCase().includes(q)).slice(0,40):[];}
