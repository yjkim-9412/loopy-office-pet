// Hachiware: everything the app needs to show her and speak as her (see ../contract.cjs).
const personas={janmang:'씩씩하게',dadeong:'다정하게',calm:'조용하게'};
module.exports={
  id:'hachiware',name:'하치와레',root:'assets/characters/hachiware',icon:'brand/icon-master.png',
  trayCrop:{x:245,y:300,width:780,height:780},canvas:'#fbf8f1',mark:'✓',
  tags:['하늘빛 수첩','씩씩한 말투'],choose:'하치와레로 결정!',
  personas,personaChoices:personas,
  ui:{
    carry:'있어, 어제 남은 일 {n}개!',
    stampLeft:'{n}개 더 하면 다 모인다, 도장!',
    newTodo:'알려 줘, 새로 할 일!',
    saved:'됐다, 저장!',
    tomorrowTodo:'적어 두자, 내일 할 일!',
    weekFull:'다 모였다, 이번 주 도장! 기념사진 찍고 싶다.',
    weekHint:'하나라도 해낸 날에는 도장을 쾅, 하나씩 찍어 둘게.',
    seeYou:'만나자, 내일 {start}에!',
    routineSuggest:'해 볼래? 이런 루틴부터!',
    routineLine:'{호칭}, 물 한 잔 같이 마실까?'
  },
  voice:require('./voice.cjs')
};
