const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {defaults,validateSettings}=require('../app/routine.cjs');
const {openStore}=require('../app/store.cjs');
const {switchReaction,characterPose}=require('../app/character.cjs');

function temporaryStore(t){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'office-theme-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  return dir;
}

test('테마가 없던 기존 데이터는 루피 테마로 열고 업무 기록을 보존',t=>{
  const dir=temporaryStore(t),settings={...defaults};delete settings.theme;
  const todos=[{id:'kept',title:'보존할 할 일',day:'2026-12-11',done:false}];
  fs.writeFileSync(path.join(dir,'office.json'),JSON.stringify({settings,todos,seen:{'2026-12-11/start':true},onboarded:true}));
  const store=openStore(dir);
  assert.equal(store.value.settings.theme,'loopy');
  assert.deepEqual(store.value.todos,todos);
  assert.equal(store.value.seen['2026-12-11/start'],true);
  assert.equal(store.value.onboarded,true);
});

test('테마 선택은 재시작 후 유지되고 말투·일정·업무 데이터와 독립적',t=>{
  const dir=temporaryStore(t),store=openStore(dir);
  store.change(d=>{d.settings=validateSettings({...d.settings,theme:'hachiware',persona:'calm',start:'08:00'});d.todos=[{id:'one',title:'회의 준비'}];});
  const reopened=openStore(dir);
  assert.equal(reopened.value.settings.theme,'hachiware');
  assert.equal(reopened.value.settings.persona,'calm');
  assert.equal(reopened.value.settings.start,'08:00');
  reopened.change(d=>{d.settings=validateSettings({...d.settings,theme:'loopy'});});
  const back=openStore(dir);
  assert.equal(back.value.settings.theme,'loopy');
  assert.equal(back.value.settings.persona,'calm');
  assert.deepEqual(back.value.todos,[{id:'one',title:'회의 준비'}]);
});

test('지원하지 않는 테마는 저장 검증에서 거부하고 구버전 입력은 수용',()=>{
  for(const theme of ['',null,'unknown','../hachiware',{}])assert.throws(()=>validateSettings({...defaults,theme}),/화면 테마/);
  const old={...defaults};delete old.theme;
  assert.equal(validateSettings(old).theme,'loopy');
});

test('테마를 바꿔도 숨긴 캐릭터는 숨긴 채로 두고, 아직 열린 말풍선만 새 말투로 다시 말함',()=>{
  assert.equal(switchReaction({hidden:true,talking:true}),'none');
  assert.equal(switchReaction({hidden:true,talking:false}),'none');
  assert.equal(switchReaction({hidden:false,talking:true}),'talk');
  assert.equal(switchReaction({hidden:false,talking:false}),'greet');
});

test('창에 보내는 포즈에는 캐릭터 ID·이름·도장 글자가 함께 실리고, 모르는 테마는 루피로 그림',()=>{
  assert.deepEqual(characterPose({theme:'hachiware'}),{theme:'hachiware',name:'하치와레',mark:'✓'});
  assert.deepEqual(characterPose({theme:'loopy'}),{theme:'loopy',name:'루피',mark:'뤂'});
  for(const theme of [undefined,'unknown','toString','__proto__'])assert.equal(characterPose({theme}).theme,'loopy');
});
