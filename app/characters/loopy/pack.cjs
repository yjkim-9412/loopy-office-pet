// Loopy: everything the app needs to show her and speak as her (see ../contract.cjs).
module.exports={
  id:'loopy',name:'루피',root:'assets',icon:'brand/icon.png',trayCrop:null,canvas:'#fff8f3',mark:'뤂',
  tags:['분홍빛 수첩','잔망스러운 말투'],choose:'루피로 결정!',
  personas:{janmang:'잔망루피',dadeong:'다정루피',calm:'차분루피'},
  personaChoices:{janmang:'잔망',dadeong:'다정',calm:'차분'},
  ui:{
    carry:'어제 남은 일 {n}개가 있뤂',
    stampLeft:'{n}개만 더 하면 오늘 도장판 완성이뤂!',
    newTodo:'새로운 할 일을 적어 줘뤂',
    saved:'저장했뤂!',
    tomorrowTodo:'내일 할 일을 적어 줘뤂',
    weekFull:'이번 주 도장판 완성이뤂!',
    weekHint:'할 일을 하나라도 끝낸 날마다 도장 한 칸이뤂.',
    seeYou:'내일 {start}에 만나뤂',
    routineSuggest:'이런 루틴은 어때뤂?',
    routineLine:'{호칭}, 물 한 잔 마셔뤂!'
  },
  voice:require('./voice.cjs')
};
