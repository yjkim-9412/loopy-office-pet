// The characters the app can show. Each one is a package under ./characters/<id>/ holding everything that
// differs per character (see ./characters/contract.cjs), so shared code reads a package instead of checking the theme.
// Persisted theme IDs select the character; unknown or old settings stay on Loopy.
const {template}=require('./korean.cjs');
const CHARACTERS={
  loopy:require('./characters/loopy/pack.cjs'),
  hachiware:require('./characters/hachiware/pack.cjs')
};
const characterOf=s=>Object.hasOwn(CHARACTERS,s?.theme??'')?CHARACTERS[s.theme]:CHARACTERS.loopy;
const characterId=s=>characterOf(s).id;
const characterName=s=>characterOf(s).name;
const notebookTitle=s=>characterName(s)+'의 업무 수첩';
// Screen text that differs per character, with its {n}-style slots filled in.
function uiText(s,key,values){
  const text=characterOf(s).ui[key];
  if(text===undefined)throw Error('Unknown screen text: '+key);
  return template(text,values);
}
// What the pet and clone windows need to look like this character, sent with every pose.
const characterPose=s=>{const {id,name,mark}=characterOf(s);return {theme:id,name,mark};};
// Right after the theme changes: a hidden character stays hidden, a bubble still open is said again in the new voice, otherwise a hello.
const switchReaction=({hidden,talking})=>hidden?'none':talking?'talk':'greet';
module.exports={CHARACTERS,characterOf,characterId,characterName,notebookTitle,uiText,characterPose,switchReaction};
