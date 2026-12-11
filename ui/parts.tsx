import {createContext,useContext,useEffect,useRef} from 'react';
import {assetRoot,characterName,personaLabels} from '../app/character.cjs';
import hachiwareMotions from '../assets/characters/hachiware/motions.json';

export const CharacterContext=createContext<'loopy'|'hachiware'>('loopy');
export function useCharacter(){
  const theme=useContext(CharacterContext), settings={theme};
  return {theme,name:characterName(settings),root:'../'+assetRoot(settings),personas:personaLabels(settings),
    text:(loopy:string,hachiware:string)=>theme==='hachiware'?hachiware:loopy};
}

export function LoopyArt({art,name,sheet,frame=0,label,className=''}:{art:string[];name?:string;sheet:string;frame?:number;label:string;className?:string}){
  const character=useCharacter();
  if(name&&art.includes(name))return <img className={'art '+className} src={character.root+'/ui/'+name+'.png'} alt={label}/>;
  return <Sprite sheet={sheet} frame={frame} label={label} className={className}/>;
}
export function Sprite({sheet,frame,label,className}:{sheet:string;frame:number;label:string;className:string}){
  const character=useCharacter(),canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    let active=true;const ctx=canvas.current?.getContext('2d');ctx?.clearRect(0,0,256,256);
    const img=new Image();img.src=character.root+'/motions/'+sheet+'.png';
    img.decode().then(()=>{
      if(!active||!ctx)return;
      const index=Math.max(0,Math.min(frame,7));
      const rect=character.theme==='hachiware'?(hachiwareMotions as any)[sheet]?.rects[index]:null;
      if(rect)ctx.drawImage(img,...rect.source as [number,number,number,number],...rect.dest as [number,number,number,number]);
      else ctx.drawImage(img,index*256,0,256,256,0,0,256,256);
    }).catch(()=>{});
    return ()=>{active=false;};
  },[character.root,character.theme,sheet,frame]);
  return <canvas ref={canvas} width={256} height={256} className={'art sprite '+className} role="img" aria-label={label}/>;
}
export function Check({done,label,onClick}:{done:boolean;label:string;onClick:()=>void}){
  return <button type="button" className="check" aria-pressed={done} aria-label={label} onClick={onClick}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>;
}
export function Segmented<T extends string>({label,value,options,onChange}:{label:string;value:T;options:[T,string][];onChange:(v:T)=>void}){
  return <fieldset className="field"><legend>{label}</legend><div className="segmented">
    {options.map(([v,text])=><button key={v} type="button" aria-pressed={value===v} onClick={()=>onChange(v)}>{text}</button>)}</div></fieldset>;
}
export const DAY_NAMES='일월화수목금토';
// weekday toggles, Monday first
export function Days({label,value,onChange}:{label:string;value:number[];onChange:(v:number[])=>void}){
  return <fieldset className="field"><legend>{label}</legend><div className="days">{[1,2,3,4,5,6,0].map(d=>
    <button key={d} type="button" aria-pressed={value.includes(d)}
      onClick={()=>onChange(value.includes(d)?value.filter(x=>x!==d):[...value,d])}>{DAY_NAMES[d]}</button>)}</div></fieldset>;
}
export function Switch({label,hint,checked,disabled,onChange}:{label:string;hint?:string;checked:boolean;disabled?:boolean;onChange:(v:boolean)=>void}){
  return <label className="switch"><span><span>{label}</span>{hint&&<small>{hint}</small>}</span>
    <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={e=>onChange(e.target.checked)}/></label>;
}
