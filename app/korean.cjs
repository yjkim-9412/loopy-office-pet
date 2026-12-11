// Korean text helpers that every character's lines share.

// True when the last syllable has a final consonant (받침): 회의록 → true, 정리 → false.
function hasFinal(word){
  const c=word.charCodeAt(word.length-1);
  return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0;
}
// 남은 시간을 말로: 45분, 2시간, 1시간 5분
function duration(minutes){
  const m=Math.max(0,Math.round(minutes)), h=Math.floor(m/60), r=m%60;
  return h?(r?`${h}시간 ${r}분`:`${h}시간`):`${r}분`;
}
// Fills {n}-style slots. Hangul slots such as {호칭} are not \w, so they stay for the user to see.
const template=(text,values={})=>text.replace(/\{(\w+)\}/g,(_,key)=>String(values[key]??''));
module.exports={hasFinal,duration,template};
