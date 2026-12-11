// What every character package (./<id>/pack.cjs) must provide. Shared code only ever reads a package
// through these names, so adding or changing a character never means editing shared code.
//
// pack = {id, name, root, icon, trayCrop, canvas, mark, tags, choose, personas, personaChoices,
//         ui:   {[UI_KEYS]: text with {n}-style slots},
//         voice:{line(key,persona,n), idle(motion,persona,n), bored(app,persona,n), longWork(app,persona,minutes)}}

const PERSONAS=['janmang','dadeong','calm'];
// Every situation the app speaks in; voice.line must answer each one for every persona.
const LINE_KEYS=['startEmpty','startReady','wrapLeft','wrapDone','leave','coffee','typing','filing','write','lunchStart','lunchEnd',
  'afterLunch','otAsk','otAgain','otYes','otSoon','otOff','otCheck','otDone','otMore','added','writePrompt','writeMore','writeDone',
  'done','undone','snooze','unsnooze','carried','pass','tomorrow','menu','list','bye','askName','askCall','askHours','badHours',
  'askDays','badDays','askLunch','badLunch','askPersona','askChat','greet','skip','greetEarly','greetMorning','greetWork',
  'greetEmpty','greetAllDone','greetWrap','greetLunch','greetFocus','greetSnooze','greetAfter','greetAfterNone','greetOff',
  'greetLate','reportAllDone','reportSome','reportNone','planAsk','planMore','planDone','planSkip','brief','briefGo',
  'routineDefault','routineDone','routineLater','focusStart','focusEnd','stampDone','poke','pat','dropped','perched','goHome',
  'grab','dizzy','aim','roamOn','roamOff','topOn','topOff','roam','buddyAdd','buddyBye','updateReady','updateInstall',
  'updateLater','updateNotice','leftNow','leftBefore','leftOver','leftOff'];
// Notebook text that differs per character (ui/*.tsx reads it as useCharacter().ui(key, values)).
const UI_KEYS=['carry','stampLeft','newTodo','saved','tomorrowTodo','weekFull','weekHint','seeYou',
  'routineSuggest','routineLine'];
// Work apps the boredom lines recognize, with the plain names any character says out loud.
const APP_NAMES={excel:'엑셀',sheets:'스프레드시트',docs:'문서',slides:'슬라이드',word:'워드',powerpoint:'파워포인트',mail:'메일'};
module.exports={PERSONAS,LINE_KEYS,UI_KEYS,APP_NAMES};
