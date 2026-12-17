import {createContext,useContext,useEffect,useRef} from 'react';
import {CHARACTERS,uiText} from '../app/character.cjs';
import loopyMotions from '../assets/motions.json';
import hachiwareMotions from '../assets/characters/hachiware/motions.json';

export type Theme=keyof typeof CHARACTERS;
type Rect={source:[number,number,number,number];dest:[number,number,number,number]};
const catalogs:Record<Theme,Record<string,{rects?:Rect[]}>>={loopy:loopyMotions as any,hachiware:hachiwareMotions as any};
// One object per character, built once, so every component sees the same values for a theme.
const looks=Object.fromEntries(Object.values(CHARACTERS).map(c=>[c.id,{theme:c.id as Theme,name:c.name,mark:c.mark,root:'../'+c.root,catalog:catalogs[c.id as Theme],
  ui:(key:string,values?:Record<string,string|number>)=>uiText({theme:c.id},key,values)}]));
export const CharacterContext=createContext<Theme>('loopy');
export function useCharacter(){return looks[useContext(CharacterContext)];}

// Decoded sheets shared by every thumbnail, keyed by URL (each character's sheets live under its own root).
const sheets=new Map<string,Promise<HTMLImageElement>>();
function sheetImage(url:string){
  if(!sheets.has(url)){
    const img=new Image();img.src=url;
    const loading=img.decode().then(()=>img);sheets.set(url,loading);
    loading.catch(()=>{if(sheets.get(url)===loading)sheets.delete(url);});
  }
  return sheets.get(url)!;
}

export function LoopyArt({art,name,sheet,frame=0,label,className=''}:{art:string[];name?:string;sheet:string;frame?:number;label:string;className?:string}){
  const character=useCharacter();
  if(name&&art.includes(name))return <img className={'art '+className} src={character.root+'/ui/'+name+'.png'} alt={label}/>;
  return <Sprite sheet={sheet} frame={frame} label={label} className={className}/>;
}
// theme draws another character than the current one (the settings stage shows both)
export function Sprite({sheet,frame,label,className}:{sheet:string;frame:number;label:string;className:string}){
  const character=useCharacter(),canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=canvas.current;if(!el)return;
    let active=true;const ctx=el.getContext('2d');ctx?.clearRect(0,0,256,256);
    // Like <img loading="lazy">: load the sheet only once the canvas is on screen, so closed <details> load nothing.
    const onScreen=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      onScreen.disconnect();
      sheetImage(character.root+'/motions/'+sheet+'.png').then(img=>{
        if(!active||!ctx)return;
        const index=Math.max(0,Math.min(frame,7)), rect=character.catalog[sheet]?.rects?.[index];
        if(rect)ctx.drawImage(img,...rect.source,...rect.dest);
        else ctx.drawImage(img,index*256,0,256,256,0,0,256,256);
      }).catch(()=>{});
    },{rootMargin:'200px'});
    onScreen.observe(el);
    return ()=>{active=false;onScreen.disconnect();};
  },[character,sheet,frame]);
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
