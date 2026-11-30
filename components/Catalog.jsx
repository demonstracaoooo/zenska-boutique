'use client';
import {sitePath} from '../site-path';

import {useEffect, useRef, useState} from 'react';
import {ArrowDown, Search} from 'lucide-react';
import products from '../products.json';
import media from '../media.json';
import news from '../news.json';
import photos from '../catalog-images.json';
import shop from '../shop.json';
import '../catalog.css';

const categories=['Todos','Novidades','Ofertas','Vestidos','Blusas','Regatas','Camisas','Calças','Jeans','Saias','Shorts','Macacões','Blazers','Coletes','Acessórios'];
const currency=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const normalize=text=>String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const localPhotos=new Map(media.filter(piece=>piece.verified===true).map(piece=>[normalize(piece.name),piece.image]));
function images(piece){
  if(piece.variant)return [piece.variant.image];
  if(piece.variants?.length)return piece.variants.map(v=>v.image);
  const entry=photos[piece.id]||localPhotos.get(normalize(piece.name))||piece.images;
  return (Array.isArray(entry)?entry:[entry]).filter(src=>typeof src==='string'&&src);
}
function readList(key){
  try{const ids=JSON.parse(localStorage.getItem('zenska-'+key)||'[]');return Array.isArray(ids)?ids.filter(id=>typeof id==='string'):[];}catch{return [];}
}
function whatsapp(message){
  const digits=String(shop.whatsapp||'').replace(/\D/g,'');
  return digits?'https://wa.me/'+digits+'?text='+encodeURIComponent(message):null;
}
function Price({piece}){return <span className="zc-price">{piece.originalPrice&&<del>{currency.format(piece.originalPrice)}</del>} {currency.format(piece.price)}</span>}
function Heart({active}){return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill={active?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><path d="M12 20.2 3.7 12A5.4 5.4 0 0 1 12 5.2 5.4 5.4 0 0 1 20.3 12Z"/></svg>}
function Details({piece,close,bag,toggle}){
  const ref=useRef(null);
  const [index,setIndex]=useState(0);
  const gallery=images(piece);
  useEffect(()=>{const el=ref.current;el.showModal();return()=>el.close();},[]);
  const variant=piece.variant||piece.variants?.[index];
  const bagId=variant?piece.id+'@'+variant.id:piece.id;
  const link=whatsapp(piece.message+(variant?' Cor: '+variant.name+'.':''));
  return <dialog ref={ref} className="zc-dialog" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}} aria-label={piece.name}>
    <button className="zc-close" aria-label="Fechar detalhes" onClick={close}>×</button>
    <div className="zc-detail">
    {gallery.length>0&&<div><img className="zc-zoom" src={sitePath(gallery[index])} alt={piece.name}/>{gallery.length>1&&<div className="zc-photo-nav">{gallery.map((img,i)=><button key={img} onClick={()=>setIndex(i)} aria-pressed={index===i}>{piece.variants?.[i]?.name||("Foto "+(i+1))}</button>)}</div>}</div>}
    <div className="zc-description"><small>{piece.category}</small><h2>{piece.name}</h2><Price piece={piece}/><p>{piece.availability}</p>
    <button className="zc-btn" aria-pressed={bag.includes(bagId)} onClick={()=>toggle('sacola',bagId)}>{bag.includes(bagId)?'Retirar da sacola':'Adicionar à sacola de interesse'}</button>
    <a className="zc-link" href={sitePath(link||'/contato/')}>Consultar peça{link?' pelo WhatsApp':''}</a></div></div>
  </dialog>
}
export default function Catalog({mode='catalogo'}){
 const [term,setTerm]=useState(''),[category,setCategory]=useState('Todos'),[sale,setSale]=useState(false),[order,setOrder]=useState('curadoria'),[active,setActive]=useState(null);
 const grid=useRef(null);
 const [ready,setReady]=useState(false);
 const [saved,setSaved]=useState({favoritos:[],sacola:[]});
 useEffect(()=>{
  const params=new URLSearchParams(location.search);
  setTerm(params.get('q')||''); setCategory(categories.find(item=>normalize(item)===normalize(params.get('categoria')))||'Todos');
  setActive(products.find(item=>item.id===params.get('p'))||null);
  function sync(){setSaved({favoritos:readList('favoritos'),sacola:readList('sacola')});}
  sync(); setReady(true); window.addEventListener('storage',sync);
  return()=>window.removeEventListener('storage',sync);
 },[]);
 function toggle(key,id){
   const current=saved[key];const updated=current.includes(id)?current.filter(item=>item!==id):[...current,id];
   setSaved({...saved,[key]:updated});try{localStorage.setItem('zenska-'+key,JSON.stringify(updated))}catch{}
 }
 const selected=mode==='sacola'?saved.sacola.flatMap(savedId=>{
   const [id,variantId]=savedId.split('@');
   const product=products.find(item=>item.id===id);
   if(!product)return [];
   return [{...product,savedId,variant:product.variants.find(v=>v.id===variantId)}];
 }):products.filter(p=>mode==='catalogo'||saved[mode]?.includes(p.id));
 const result=selected.filter(p=>normalize(p.name).includes(normalize(term))&&(!sale||p.originalPrice)&&
 (category==='Todos'||category===p.category||(category==='Ofertas'&&p.originalPrice)||(category==='Novidades'&&news.includes(p.id))));
 if(order==='asc'||order==='desc')result.sort((a,b)=>(order==='asc'?1:-1)*(a.price-b.price));
 else result.sort((a,b)=>Number(images(b).length>0)-Number(images(a).length>0));
 useEffect(()=>{
   if(mode!=='catalogo'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
       if(!entry.isIntersecting)continue;
       observer.unobserve(entry.target);
       entry.target.animate([{opacity:.4,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:560,easing:'cubic-bezier(.2,.75,.25,1)'});
     }
   },{threshold:.12});
   grid.current.querySelectorAll('.zc-item').forEach(item=>observer.observe(item));
   return()=>observer.disconnect();
 },[mode,term,category,sale,order]);
 const total=selected.reduce((sum,p)=>sum+Math.round(p.price*100),0)/100;
 const selectionLink=whatsapp('Olá! Conheci o catálogo da ZENSKA e gostaria de consultar estas peças:\n'+selected.map(p=>p.name+(p.variant?' · '+p.variant.name:'')+' — '+currency.format(p.price)).join('\n')+'\nValor estimado: '+currency.format(total));
 return <section className={mode==='catalogo'?'zc-wrap zc-editorial':'zc-wrap'} data-ready={ready}><div className="zc-head"><small>ZENSKA · CURADORIA</small>
 <h1>{{catalogo:'Todas as peças',favoritos:'Meus favoritos',sacola:'Sacola de interesse'}[mode]}</h1>{mode==='catalogo'&&<><p>Descubra a curadoria multimarcas da ZENSKA e encontre a sua próxima peça.</p><a className="zc-hero-action" href="#filtros">Explorar peças <ArrowDown size={16}/></a></>}</div>{mode==='catalogo'&&<div className="zc-hero-image"><img src={sitePath("/catalog/vestido-longo-corpete.webp")} alt="Vestido Longo Corpete da ZENSKA" fetchPriority="high"/></div>}
 {mode==='catalogo'&&<div className="zc-filters" id="filtros"><label>Pesquisar peça<span className="zc-search"><Search size={17} aria-hidden="true"/><input id="busca" type="search" value={term} placeholder="Nome da peça" onChange={e=>setTerm(e.target.value)}/></span></label>
 <label>Categoria<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Ordenar por<select value={order} onChange={e=>setOrder(e.target.value)}><option value="curadoria">Curadoria ZENSKA</option><option value="asc">Menor preço</option><option value="desc">Maior preço</option></select></label>
 <label className="zc-check"><input type="checkbox" checked={sale} onChange={e=>setSale(e.target.checked)}/> Em promoção</label></div>}
 {mode==='catalogo'&&<div className="zc-categories" aria-label="Categorias rápidas">{['Todos','Novidades','Vestidos','Blusas','Jeans','Ofertas'].map(name=><button key={name} type="button" aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div>}
 <p role="status" className="zc-count">{result.length} {result.length===1?'peça':'peças'}</p>
 {mode==='sacola'&&selected.length>0&&<div className="zc-summary"><div>Valor estimado <strong>{currency.format(total)}</strong><p>Seleção para consulta, sujeita à confirmação de estoque pela boutique.</p></div><a className="zc-btn" href={sitePath(selectionLink||'/contato/')}>{selectionLink?'Consultar seleção pelo WhatsApp':'Falar com a boutique'}</a></div>}
 {result.length===0&&<div className="zc-empty"><p>{mode==='favoritos'?'Salve suas peças preferidas tocando no coração.':mode==='sacola'?'Escolha as peças que deseja consultar com a boutique.':'Nenhuma peça encontrada para esta seleção.'}</p>{mode==='catalogo'?<button onClick={()=>{setTerm('');setCategory('Todos');setSale(false)}}>Limpar filtros</button>:<a href={sitePath("/catalogo/")}>Explorar catálogo</a>}</div>}
 <div className="zc-grid" ref={grid}>{result.map(piece=>{const photo=images(piece)[0],liked=saved.favoritos.includes(piece.id); return <article key={piece.savedId||piece.id} className={'zc-item '+(photo?'zc-illustrated':'zc-text-item')}>
 {photo&&<button className="zc-image" onClick={()=>setActive(piece)} aria-label={'Ampliar '+piece.name}><img src={sitePath(photo)} alt={piece.name} loading="lazy"/><span className="zc-image-action">Ver detalhes</span></button>}
 <div className="zc-meta"><small>{piece.category}{piece.variant?" · "+piece.variant.name:""}</small><button onClick={()=>toggle('favoritos',piece.id)} aria-label={(liked?'Remover dos favoritos: ':'Favoritar: ')+piece.name} aria-pressed={liked}><Heart active={liked}/></button></div>
 <h2><button onClick={()=>setActive(piece)}>{piece.name}</button></h2><Price piece={piece}/>
 {mode==='sacola'&&<button className="zc-remove" onClick={()=>toggle('sacola',piece.savedId||piece.id)}>Retirar da seleção</button>}</article>})}</div>
 {active&&<Details key={active.id} piece={active} close={()=>setActive(null)} bag={saved.sacola} toggle={toggle}/>}</section>
}





