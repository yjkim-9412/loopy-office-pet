// Everything that differs per character, so shared code reads one entry instead of checking the theme.
// Persisted theme IDs select the character; unknown or old settings stay on Loopy.
const hachiwarePersonas={janmang:'씩씩하게',dadeong:'다정하게',calm:'조용하게'};
const CHARACTERS={
  loopy:{id:'loopy',name:'루피',root:'assets',icon:'brand/icon.png',trayCrop:null,canvas:'#fff8f3',mark:'뤂',tags:['분홍빛 수첩','잔망스러운 말투'],choose:'루피로 결정!',
    personas:{janmang:'잔망루피',dadeong:'다정루피',calm:'차분루피'},personaChoices:{janmang:'잔망',dadeong:'다정',calm:'차분'}},
  hachiware:{id:'hachiware',name:'하치와레',root:'assets/characters/hachiware',icon:'brand/icon-master.png',
    trayCrop:{x:245,y:300,width:780,height:780},canvas:'#fbf8f1',mark:'✓',tags:['하늘빛 수첩','씩씩한 말투'],choose:'하치와레로 결정!',
    personas:hachiwarePersonas,personaChoices:hachiwarePersonas}
};
const characterOf=s=>Object.hasOwn(CHARACTERS,s?.theme??'')?CHARACTERS[s.theme]:CHARACTERS.loopy;
const characterId=s=>characterOf(s).id;
const characterName=s=>characterOf(s).name;
const notebookTitle=s=>characterName(s)+'의 업무 수첩';
// What the pet and clone windows need to look like this character, sent with every pose.
const characterPose=s=>{const {id,name,mark}=characterOf(s);return {theme:id,name,mark};};
// Right after the theme changes: a hidden character stays hidden, a bubble still open is said again in the new voice, otherwise a hello.
const switchReaction=({hidden,talking})=>hidden?'none':talking?'talk':'greet';
module.exports={CHARACTERS,characterOf,characterId,characterName,notebookTitle,characterPose,switchReaction};
