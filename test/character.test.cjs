const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const {characters}=require('../app/character-assets.cjs');
const {say,lineKeys,PERSONAS,idleLine,boredLine,longWorkLine}=require('../app/voice.cjs');
const draft=require('../app/hachiware-voice.json');
const {defaults}=require('../app/routine.cjs');
const {routineLine}=require('../app/routines.cjs');
const talk=require('../app/talk.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets/characters/hachiware');
const settings={...defaults,theme:'hachiware'};

test('하치와레 97개 대사·세 말투·대기·업무 문구에 루피 대사가 섞이지 않음',()=>{
  assert.deepEqual(Object.keys(draft.base).sort(),[...lineKeys].sort());
  for(const persona of PERSONAS){
    const s={...settings,persona};
    const lines=lineKeys.map(k=>say(k,s,k==='brief'?{list:'회의 준비',routines:2}:3));
    for(const motion of Object.keys(draft.idleByMotion))for(let n=0;n<3;n++)lines.push(idleLine(motion,s,n));
    for(const app of Object.keys(draft.workApp))lines.push(boredLine(app,s),longWorkLine(app,s,45));
    for(const line of lines){assert.ok(line.length>0);assert.doesNotMatch(line,/루피|뤂|냥|undefined|NaN|\{\w+\}/);}
  }
  assert.notEqual(say('menu',settings),say('menu',{...settings,persona:'calm'}));
  assert.match(say('menu',{...settings,theme:'loopy'}),/뤂/);
  assert.match(say('menu',{...settings,nickname:'민수',call:'a'}),/^민수야, /);
});

test('하치와레 말투별 대사는 실제 상황 키만 덮고, 조용하게와 세 말투 공통 분기는 느낌표 없이 말함',()=>{
  for(const [persona,lines] of Object.entries(draft.overrides)){
    assert.ok(PERSONAS.includes(persona),persona);
    for(const key of Object.keys(lines))assert.ok(lineKeys.includes(key),`${persona}.${key}`);
  }
  for(const line of [...Object.values(draft.overrides.calm).flat(),...Object.values(draft.branches)])assert.doesNotMatch(line,/!/);
});

test('하치와레의 0개·빈 브리핑·시간·버전은 실제 값과 조건에 맞게 표시',()=>{
  assert.equal(say('planDone',settings,0),'내일 아침에 같이 정하자.');
  assert.doesNotMatch(say('wrapLeft',settings,0),/0개/);
  assert.equal(say('brief',settings,{list:'',routines:2}),'같이 정해 볼까? 오늘 할 일. 루틴 2개도 있어.');
  assert.match(say('brief',settings,{list:'자료 정리',routines:0}),/자료 정리/);
  assert.doesNotMatch(say('brief',settings,{list:'자료 정리',routines:0}),/루틴/);
  assert.match(say('leftNow',settings,125),/2시간 5분/);
  assert.match(say('leftNow',settings,5),/5분이네/);
  assert.match(say('leftBefore',settings,'18:30'),/18:30/);
  assert.match(say('otCheck',settings,3),/3시간/);
  assert.match(say('updateReady',settings,'0.3.1'),/0\.3\.1/);
  assert.match(say('routineDefault',settings,'물 마시기'),/물 마시기/);
  assert.throws(()=>say('noSuchLine',settings),/Unknown line/);
});

test('캐릭터 전환은 기존 루틴 문장을 보존하고 소개 말투와 야근 동작을 연결',()=>{
  const line='회의를 준비해 주세요뤂!';
  assert.equal(routineLine({title:'회의',line},settings),line);
  const ctx={settings,todos:[],today:'2026-12-11'};
  const intro=talk.view({kind:'onboard',step:'persona',draft:{}},ctx);
  assert.deepEqual(intro.choices.map(c=>c.label),['씩씩하게','다정하게','조용하게']);
  assert.equal(talk.view(talk.open('overtime',ctx),ctx).motion,'suspicious');
  assert.equal(characters.hachiware.catalog.overtime.sheet,'../assets/characters/hachiware/motions/overtime.png');
});

test('검수된 하치와레 38모션의 재생 순서·플래그와 보호한 두 원본 유지',()=>{
  assert.deepEqual(Object.keys(characters.hachiware.catalog),Object.keys(characters.loopy.catalog));
  const audit=require('../assets/characters/hachiware/geometry.json');
  for(const [id,m] of Object.entries(characters.hachiware.catalog)){
    const old=characters.loopy.catalog[id];
    assert.deepEqual(m.playback,old.playback);
    for(const flag of ['partial','airborne','hangs'])assert.equal(m[flag],old[flag]);
    assert.equal(m.rects.length,8);
    const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,'motions',id+'.png'))).digest('hex');
    assert.equal(hash,audit[id].sha256);
  }
  assert.equal(audit.plan.sha256,'685c7c910c2798ef04d4c74ed4b22cc94401f500c07b9522da884c5106a17f52');
  assert.equal(audit.lunch.sha256,'d0a8841b50ece2da9ae66a2b5996061270664a6b20c8a3318ac2033b35d163cc');
});

// Decode the actual RGBA pixels (same PNG filters as the existing Loopy geometry test).
function readRGBA(file){
  const b=fs.readFileSync(file),width=b.readUInt32BE(16),height=b.readUInt32BE(20),chunks=[];
  assert.equal(b[24],8);assert.equal(b[25],6);assert.equal(b[28],0);
  for(let at=8;at<b.length;){const n=b.readUInt32BE(at);if(b.toString('ascii',at+4,at+8)==='IDAT')chunks.push(b.subarray(at+8,at+8+n));at+=n+12;}
  const raw=require('node:zlib').inflateSync(Buffer.concat(chunks)),stride=width*4,px=Buffer.alloc(stride*height);
  for(let y=0;y<height;y++)for(let x=0;x<stride;x++){
    const f=raw[y*(stride+1)],a=x>=4?px[y*stride+x-4]:0,b=y?px[(y-1)*stride+x]:0,c=x>=4&&y?px[(y-1)*stride+x-4]:0;
    let pred=f===1?a:f===2?b:f===3?(a+b)>>1:0;
    if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);pred=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
    px[y*stride+x]=(raw[y*(stride+1)+x+1]+pred)&255;
  }
  return {width,height,px};
}

test('하치와레 실제 픽셀의 머리 폭·발선·304개 클릭 마스크가 표시 좌표와 일치',()=>{
  const widths={};
  for(const [id,m] of Object.entries(characters.hachiware.catalog)){
    const {width,height,px}=readRGBA(path.join(dir,'motions',id+'.png'));
    const heads=[];
    m.rects.forEach(({source:[sx,sy,sw,sh],dest:[dx,dy,dw,dh]},frame)=>{
      assert.ok(sx>=0&&sy>=0&&sx+sw<=width&&sy+sh<=height);
      assert.ok(dx>=0&&dy>=0&&dx+dw<=256&&dy+dh<=256);
      assert.ok(Math.abs(dw/sw-dh/sh)<1e-6,'aspect ratio');
      let left=width,right=0;
      // The blue ears/cap are above all props; measure directly rather than trusting audit values.
      for(let y=sy;y<sy+Math.round(sh*.26);y++)for(let x=sx+(id==='brief'?Math.round(sw*.4):0);x<sx+sw;x++){
        const i=(y*width+x)*4,[r,g,b,a]=px.subarray(i,i+4);
        if(a>128&&b-r>25&&g-r>10){left=Math.min(left,x);right=Math.max(right,x);}
      }
      heads.push((right-left+1)*dw/sw);
      const bits=Buffer.from(characters.hachiware.masks[id][frame],'base64');
      assert.equal(bits.length,2048);let foot=0,hits=0;
      for(let y=0;y<128;y++)for(let x=0;x<128;x++){
        const sourceX=Math.floor((x+.5-dx/2)/(dw/sw/2)+sx),sourceY=Math.floor((y+.5-dy/2)/(dh/sh/2)+sy);
        const expected=sourceX>=sx&&sourceX<sx+sw&&sourceY>=sy&&sourceY<sy+sh&&px[(sourceY*width+sourceX)*4+3]>=48;
        const bit=y*128+x,actual=Boolean(bits[bit>>3]&(128>>(bit%8)));
        assert.equal(actual,Boolean(expected),`${id}/${frame} hit ${x},${y}`);
        if(actual){foot=y*2;hits++;}
      }
      assert.ok(hits>1500);
      assert.ok(m.airborne?foot>=200&&foot<236:m.hangs?foot>=236&&foot<=255:foot>=236&&foot<=246,`${id}/${frame} baseline ${foot}`);
    });
    heads.sort((a,b)=>a-b);widths[id]=(heads[3]+heads[4])/2;
    assert.ok(heads[7]/heads[0]<1.12,`${id} frame head drift`);
  }
  for(const [id,width] of Object.entries(widths)){
    const ratio=width/widths.idle;
    // The briefing board and character must both fit; its composition is deliberately wider.
    assert.ok(id==='brief'?ratio>.8&&ratio<.9:ratio>.9&&ratio<1.1,`${id} head ratio ${ratio}`);
  }
});

test('빠른 캐릭터 전환에서 늦게 로드된 이전 그림·클릭 마스크가 덮어쓰지 않음',async()=>{
  const pending=new Map(),draws=[],ctx={clearRect(){},save(){},restore(){},translate(){},scale(){},drawImage(img,...rect){draws.push({src:img.src,rect});}};
  const sandbox={document:{hidden:false,addEventListener(){}},setTimeout(){return 1;},clearTimeout(){},atob:s=>Buffer.from(s,'base64').toString('binary'),
    Image:class{decode(){return new Promise(resolve=>pending.set(this.src,resolve));}}};
  vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'ui/sprite.js'),'utf8'),sandbox);
  const sprite=sandbox.createSprite({getContext:()=>ctx,getBoundingClientRect:()=>({x:0,y:0})});
  const pack=(sheet,bit,rects)=>{const b=Buffer.alloc(2048);b[bit>>3]|=128>>(bit%8);return {catalog:{idle:{sheet,rects,playback:[{frame:0,durationMs:100}]}},masks:{idle:[b.toString('base64')]}};};
  sprite.load({characters:{loopy:pack('pink',130),hachiware:pack('blue',260,[{source:[0,0,400,400],dest:[8,10,240,240]}])}});
  sprite.setPose({theme:'hachiware',motion:'idle',facing:1});pending.get('blue')();await new Promise(setImmediate);
  assert.equal(draws.at(-1).src,'blue');assert.deepEqual([...draws.at(-1).rect],[0,0,400,400,4,5,120,120]);
  assert.equal(sprite.hit(4,2),true);assert.equal(sprite.hit(2,1),false);
  pending.get('pink')();await new Promise(setImmediate);assert.equal(draws.length,1);
  sprite.setPose({theme:'loopy',motion:'idle',facing:-1});await new Promise(setImmediate);
  assert.equal(draws.at(-1).src,'pink');assert.equal(sprite.hit(125,1),true);assert.equal(sprite.hit(4,2),false);
});
