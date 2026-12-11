// Persisted theme IDs also select the character. Keep unknown/old settings on Loopy.
const characterId=s=>s?.theme==='hachiware'?'hachiware':'loopy';
const characterName=s=>characterId(s)==='hachiware'?'하치와레':'루피';
const assetRoot=s=>characterId(s)==='hachiware'?'assets/characters/hachiware':'assets';
const personaLabels=s=>characterId(s)==='hachiware'
  ?{janmang:'씩씩하게',dadeong:'다정하게',calm:'조용하게'}
  :{janmang:'잔망루피',dadeong:'다정루피',calm:'차분루피'};
module.exports={characterId,characterName,assetRoot,personaLabels};
