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
