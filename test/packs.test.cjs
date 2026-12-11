const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {CHARACTERS,uiText}=require('../app/character.cjs');
const {PERSONAS,LINE_KEYS,UI_KEYS,APP_NAMES}=require('../app/characters/contract.cjs');
const {POOLS}=require('../app/idle.cjs');
const root=path.resolve(__dirname,'..');
const unfilled=/undefined|NaN|\{[A-Za-z]\w*\}/;

test('캐릭터 패키지마다 계약의 정보·화면 문구·대사 함수를 모두 갖춤',()=>{
  for(const [id,c] of Object.entries(CHARACTERS)){
    assert.equal(c.id,id);
    for(const field of ['name','root','icon','canvas','mark','choose'])assert.equal(typeof c[field],'string',`${id}.${field}`);
    assert.ok(Array.isArray(c.tags)&&c.tags.length,`${id}.tags`);
    assert.deepEqual(Object.keys(c.personas).sort(),[...PERSONAS].sort(),`${id}.personas`);
    assert.deepEqual(Object.keys(c.personaChoices).sort(),[...PERSONAS].sort(),`${id}.personaChoices`);
    assert.deepEqual(Object.keys(c.ui).sort(),[...UI_KEYS].sort(),`${id}.ui`);
    for(const fn of ['line','idle','bored','longWork'])assert.equal(typeof c.voice[fn],'function',`${id}.voice.${fn}`);
  }
});

test('모든 캐릭터가 모든 상황·말투·대기 동작·업무 앱에 대해 말할 수 있음',()=>{
  const motions=new Set(Object.values(POOLS).flat());
  for(const [id,{voice}] of Object.entries(CHARACTERS))for(const persona of PERSONAS){
    const lines=LINE_KEYS.map(k=>voice.line(k,persona,k==='brief'?{list:'회의 준비',routines:2}:3));
    for(const motion of motions)lines.push(voice.idle(motion,persona,1));
    for(const app of Object.keys(APP_NAMES))lines.push(voice.bored(app,persona,1),voice.longWork(app,persona,45));
    for(const line of lines){assert.equal(typeof line,'string');assert.ok(line.length,`${id}/${persona}`);assert.doesNotMatch(line,unfilled,`${id}/${persona}: ${line}`);}
  }
});

test('화면 문구는 고른 캐릭터의 패키지에서 값을 채워 가져오고, 없는 키는 바로 알림',()=>{
  assert.equal(uiText({theme:'hachiware'},'seeYou',{start:'09:00'}),'만나자, 내일 09:00에!');
  assert.equal(uiText({theme:'loopy'},'carry',{n:2}),'어제 남은 일 2개가 있뤂');
  assert.equal(uiText({theme:'unknown'},'saved'),'저장했뤂!');
  assert.match(uiText({theme:'hachiware'},'routineLine'),/^\{호칭\}, /);
  assert.throws(()=>uiText({theme:'loopy'},'noSuchText'),/Unknown screen text/);
});

test('공통 코드에는 캐릭터 이름·말끝·캐릭터별 문구 분기를 직접 쓰지 않음',()=>{
  const files=[...fs.readdirSync(path.join(root,'app')).filter(f=>f.endsWith('.cjs')).map(f=>'app/'+f),
    ...fs.readdirSync(path.join(root,'ui')).filter(f=>/\.(tsx|js|html)$/.test(f)&&!f.includes('bundle')).map(f=>'ui/'+f)];
  for(const file of files)fs.readFileSync(path.join(root,file),'utf8').split('\n').forEach((line,i)=>{
    // The rights notices in settings name the characters on purpose (AGENTS.md: never remove or blur them).
    if(/저작권|©/.test(line))return;
    assert.doesNotMatch(line,/루피|하치와레|뤂|c\.text\(/,`${file}:${i+1}`);
  });
});
