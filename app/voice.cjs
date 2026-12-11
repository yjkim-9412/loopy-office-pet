// What the pet says. The words belong to the active character's package (app/characters/<id>/);
// this module adds only the rules every character shares: how the user is addressed and which lines name them.
const {PERSONAS,LINE_KEYS}=require('./characters/contract.cjs');
const {hasFinal,duration}=require('./korean.cjs');
const {characterOf}=require('./character.cjs');
const CALLS=['nim','ssi','a'];
const voiceOf=s=>characterOf(s).voice;

function callName(nickname,call){
  const name=String(nickname??'').trim();
  if(!name)return '';
  if(call==='ssi')return name+' 씨';
  if(call==='a')return name+(hasFinal(name)?'아':'야');
  return name+'님';
}
const withName=(text,settings)=>{const who=callName(settings.nickname,settings.call);return who?`${who}, ${text}`:text;};
// Lines that open with the user's name when they have given one.
const named=new Set(['planAsk','brief','otAsk','otDone','startEmpty','startReady','wrapLeft','wrapDone','leave','lunchStart','menu','askHours','greet',
  'greetEarly','greetMorning','greetWork','greetEmpty','greetAllDone','greetWrap','greetLunch','greetFocus','greetSnooze',
  'greetAfter','greetAfterNone','greetOff','greetLate','reportAllDone','reportSome','reportNone']);

function say(key,settings={},n){
  if(!LINE_KEYS.includes(key))throw Error('Unknown line: '+key);
  const text=voiceOf(settings).line(key,settings.persona,n);
  return named.has(key)?withName(text,settings):text;
}
// 대기 중 혼잣말: idle.cjs가 고른 동작마다 말투별로 고른다.
function idleLine(motion,settings={},n=0,named=false){
  const text=voiceOf(settings).idle(motion,settings.persona,n);
  return named?withName(text,settings):text;
}
const boredLine=(app,settings={},n=0)=>voiceOf(settings).bored(app,settings.persona,n);
const longWorkLine=(app,settings={},minutes)=>voiceOf(settings).longWork(app,settings.persona,minutes);
const lineKeys=LINE_KEYS;
module.exports={CALLS,PERSONAS,callName,duration,say,lineKeys,boredLine,longWorkLine,idleLine};
