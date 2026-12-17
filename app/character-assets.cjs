// Both packs are sent once; switching poses never waits for an IPC/catalog race.
const characters={
  loopy:{catalog:require('../assets/motions.json'),masks:require('../assets/hit.json')},
  hachiware:{catalog:require('../assets/characters/hachiware/motions.json'),masks:require('../assets/characters/hachiware/hit.json')}
};
module.exports={characters};
