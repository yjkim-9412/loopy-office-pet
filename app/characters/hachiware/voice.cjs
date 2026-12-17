// Hachiware's voice, read from voice.json. Shared code reaches it only through line/idle/bored/longWork
// (the contract in ../contract.cjs). Personas without their own line fall back to the base line, never to Loopy.
const data=require('./voice.json');
const {duration,template}=require('../../korean.cjs');
const {APP_NAMES}=require('../contract.cjs');
const pick=(list,n)=>list[Math.abs(n??0)%list.length];

function line(key,persona,n){
  let raw=data.overrides[persona]?.[key]??data.base[key];
  if(raw===undefined)throw Error('Unknown line: '+key);
  const v=n??0;
  if(Array.isArray(raw))raw=pick(raw,v);
  const values={n:v,hours:v,minutes:v,duration:duration(v),end:n,title:n,version:n,...(n&&typeof n==='object'?n:{})};
  // Cases one sentence cannot cover: nothing planned, nothing left, under ten minutes, an empty briefing.
  if(key==='planDone'&&!n)raw=data.branches.planDone_zero;
  if(key==='wrapLeft'&&!n)raw=data.branches.wrapLeft_zero;
  if(key==='leftNow'&&n<=10)raw=data.branches.leftNow_under_10_minutes;
  if(key==='brief'){
    if(!values.list)raw=data.branches.brief_empty;
    if(values.routines)raw+=data.branches.brief_routines_suffix;
  }
  return template(raw,values);
}
const idle=(motion,persona,n)=>pick(data.idleByMotion[motion]||data.idleByMotion.look,n);
const bored=app=>data.workApp[app]||data.workAppDefault;
const longWork=(app,persona,minutes)=>template(data.longWork,{app:APP_NAMES[app]||data.appDefault,minutes});
module.exports={line,idle,bored,longWork};
