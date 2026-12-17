// Draws Loopy's current pose on a 128×128 canvas from the motion sheets, and tells whether a point is on
// Loopy itself (each frame has a 128×128 one-bit hit mask). Shared by the main pet (pet.js) and the clones
// (buddy.js). Masks arrive base64-encoded and are decoded per motion the first time it is shown.
// one frame of a motion sheet into a size×size square: per-frame rects if the sheet has them, else the 256px strip
function drawFrame(ctx,img,motion,frame,size){
  const rect=motion.rects?.[frame], k=size/256;
  if(rect)ctx.drawImage(img,...rect.source,...rect.dest.map(v=>v*k));
  else ctx.drawImage(img,frame*256,0,256,256,0,0,size,size);
}
function createSprite(canvas,onPainted=()=>{}){
  const ctx=canvas.getContext('2d'), images=new Map(), decoded=new Map();
  // decoded sheets by URL, shared with standing() so the stage reuses what the pet already decoded
  function sheet(url){
    if(!images.has(url)){const img=new Image();img.src=url;images.set(url,img.decode().then(()=>img));}
    return images.get(url);
  }
  let packs={},mask=null,facing=1,pose={motion:'idle',facing:1,theme:'loopy'},step=0,timer,revision=0;
  async function paint(token){
    clearTimeout(timer);
    const theme=pose.theme, pack=packs[theme], motion=pack?.catalog[pose.motion];
    if(!motion||document.hidden)return;
    let img;
    try{img=await sheet(motion.sheet);}catch{images.delete(motion.sheet);return;}
    if(token!==revision||document.hidden)return;
    const key=motion.playback[step%motion.playback.length];
    ctx.clearRect(0,0,128,128);ctx.save();
    if(pose.facing<0){ctx.translate(128,0);ctx.scale(-1,1);}
    drawFrame(ctx,img,motion,key.frame,128);
    const maskKey=theme+'/'+pose.motion;
    if(!decoded.has(maskKey))decoded.set(maskKey,pack.masks[pose.motion]?.map(s=>atob(s)));
    ctx.restore();mask=decoded.get(maskKey)?.[key.frame];facing=pose.facing;onPainted();
    step=(step+1)%motion.playback.length;
    timer=setTimeout(()=>paint(token),key.durationMs);
  }
  const repaint=()=>paint(++revision);
  document.addEventListener('visibilitychange',()=>{clearTimeout(timer);if(!document.hidden)repaint();});
  return {
    load(value){packs=value.characters;repaint();},
    // a character's first idle frame, standing on its feet, drawn into another canvas (the character-select stage)
    async standing(art,theme){
      const motion=packs[theme]?.catalog.idle;if(!motion)return;
      drawFrame(art.getContext('2d'),await sheet(motion.sheet),motion,motion.playback[0].frame,art.width);
    },
    setPose(next){
      const changed=next.theme!==pose.theme;
      if(next.motion!==pose.motion||changed)step=0;
      if(changed){ctx.clearRect(0,0,128,128);mask=null;onPainted();}
      pose=next;repaint();
    },
    // is this window point on the pixels Loopy was last painted with?
    hit(x,y){
      if(!mask)return false;
      const r=canvas.getBoundingClientRect(), px=Math.floor(x-r.x), py=Math.floor(y-r.y);
      if(px<0||px>=128||py<0||py>=128)return false;
      const bit=py*128+(facing<0?127-px:px);
      return Boolean(mask.charCodeAt(bit>>3)&(128>>(bit%8)));
    }
  };
}
