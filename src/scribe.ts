// Ignore only case, punctuation and whitespace in assisted mode; never silently
// replace, add or remove a Scripture word. Preserve canonical text on completion.
export function words(text:string){return text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.map(w=>w.replace(/’/g,"'"))??[];}
export function matchesCopy(input:string,canonical:string,precise:boolean){if(precise)return input===canonical;const a=words(input),b=words(canonical);return b.length>0&&a.length===b.length&&a.every((w,i)=>w===b[i]);}
export function copyCursor(input:string,canonical:string,precise:boolean){if(precise)return Math.min(input.length,canonical.length);const a=words(input),b=Array.from(canonical.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu));let i=0;while(i<a.length&&i<b.length&&a[i]===b[i][0].toLowerCase().replace(/’/g,"'"))i++;return i<b.length?b[i].index??0:canonical.length;}

// Offer an explicit, localized correction for the first mismatching word.
// A partial final word is not an error until the writer moves past it.
export function wordCorrection(input:string,canonical:string){
 const tokens=Array.from(input.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)),target=Array.from(canonical.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu));
 const norm=(s:string)=>s.toLowerCase().replace(/’/g,"'");
 for(let i=0;i<Math.min(tokens.length,target.length);i++){
  const token=tokens[i],expected=target[i][0],start=token.index??0,end=start+token[0].length;
  if(norm(token[0])===norm(expected))continue;
  if(end===input.length&&norm(expected).startsWith(norm(token[0])))return null;
  return {actual:token[0],expected,start,end,value:input.slice(0,start)+expected+input.slice(end)};
 }
 return null;
}

function closeWord(a:string,b:string){
 a=a.toLowerCase().replace(/’/g,"'");b=b.toLowerCase().replace(/’/g,"'");
 if(a===b||Math.min(a.length,b.length)<3)return false;
 // Optimal string alignment: insertion, deletion, substitution or adjacent swap.
 const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=0;i<=a.length;i++)d[i][0]=i;
 for(let j=0;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
 d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
 }
 return d[a.length][b.length]<= (Math.min(a.length,b.length)>=7?2:1);
}
export function autoCorrectCopy(input:string,canonical:string,finish=false){
 let value=input;
 // Only correct completed words, after a delimiter or explicit completion.
 // Never insert entire missing words; stop at a substantial mismatch.
 for(let i=0;i<words(canonical).length;i++){
 const fix=wordCorrection(value,canonical);
 if(!fix)break;
 if(fix.end===value.length&&!finish)break;
 if(!closeWord(fix.actual,fix.expected))break;
 value=fix.value;
 }
 return value;
}
