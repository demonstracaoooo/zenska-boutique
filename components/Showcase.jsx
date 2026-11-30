'use client';
import {sitePath} from '../site-path';


import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

import {ArrowDown} from 'lucide-react';
import media from '../media.json';
import shop from '../shop.json';
import './showcase.css';

const scenes = [
  '#a4b095', '#9a9c75', '#aba0ae', '#b3a2a1', '#aaa8aa', '#ba9d8b',
  '#d9aeb5', '#a5aa93', '#cabeaa', '#bcaa9d', '#d59e8e', '#c7bca9',
  '#aebbb5', '#c3b5a0'
];
const looks = media.map((piece, index) => ({...piece, image: piece.image.replace("/media/", "/vitrine/"), color: scenes[index]}));
const categories = ['Todas as categorias', ...new Set(looks.map(piece => piece.category))];
const money = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

export default function Showcase() {
  const [category,setCategory] = useState(categories[0]);
  const [index,setIndex] = useState(0);

  const host = useRef(null), stage = useRef(null);
  const selection = category === categories[0] ? looks : looks.filter(p => p.category === category);
  const product = selection[index] || selection[0];
  const next = selection[index + 1];


  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add({normal:'(prefers-reduced-motion: no-preference)',reduced:'(prefers-reduced-motion: reduce)'},context=>{
      const reduced=context.conditions.reduced;
      const photos=stage.current.querySelectorAll('.film-layer');
      const track={position:0};
      const last=photos.length-1;
      gsap.set(photos,{autoAlpha:0});
      gsap.set(photos[0],{autoAlpha:1});
      const film=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:host.current,start:'top top',end:'bottom bottom',scrub:reduced?true:.24,invalidateOnRefresh:true}});
      film.to(track,{position:last,duration:Math.max(1,last),onUpdate:()=>setIndex(Math.round(track.position))},0);
      for(let i=1;i<=last;i++){
        const start=i-.84, duration=.68;
        film.to(stage.current,{backgroundColor:selection[i].color,duration},start);
        film.to(photos[i-1],{autoAlpha:0,xPercent:reduced?0:-32,yPercent:reduced?0:-48,rotation:reduced?0:-10,scale:reduced?1:.78,duration,ease:'power1.in'},start);
        film.fromTo(photos[i],{autoAlpha:0,xPercent:reduced?0:34,yPercent:reduced?0:62,rotation:reduced?0:9,scale:reduced?1:.72},{autoAlpha:1,xPercent:0,yPercent:0,rotation:0,scale:1,duration,ease:'power2.out',immediateRender:false},start);
        if(!reduced) film.to('.look-detail,.price-detail',{opacity:.12,y:-7,duration:.22},i-.73).fromTo('.look-detail,.price-detail',{y:9},{opacity:1,y:0,duration:.25,immediateRender:false},i-.49);
      }
    },stage);
    return ()=>mm.revert();
  },[category]);
  const wa = 'https://wa.me/' + shop.whatsapp + '?text=' + encodeURIComponent('Olá! Gostaria de consultar a disponibilidade de '+product.name+(product.price?' por '+money(product.price):'')+'.');
  function filter(value) {
    window.scrollTo({top:host.current.getBoundingClientRect().top+window.scrollY,behavior:'instant'});
    setIndex(0);setCategory(value);
  }
  return <section ref={host} className="scroll-show" id="curadoria" style={{height:(100+Math.max(1,selection.length-1)*70)+'svh'}}><div ref={stage} className="stage" style={{'--scene':selection[0].color}} tabIndex={0} aria-label="Catálogo interativo. Role para explorar as peças.">
    <div className="look-copy">
      <select aria-label="Categoria da curadoria" className="look-category" value={category} onChange={e=>filter(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
      <div className="look-detail"><h2>{product.name}</h2><a className="pill" href={wa}>Consultar no WhatsApp</a></div>
    </div>
    <div className="float film-frame" aria-hidden="true">{selection.map((p,i)=><div key={p.id} className="film-layer" style={{visibility:i?'hidden':'visible'}}><img className={p.category==="Vestidos"?"long-piece":undefined} src={sitePath(p.image)} alt=""/></div>)}</div>
    <div className="pricebox">
      <div className="price-detail">
        <small>{product.price ? "VALOR DA PEÇA" : "VALOR E DISPONIBILIDADE"}</small>
        <h3>{product.price ? money(product.price) : "Sob consulta"}</h3>
        {product.originalPrice && <del>{money(product.originalPrice)}</del>}
      </div>
      {product.price && <p>{product.availability}</p>}
    </div>
    <div className="control film-count"><span>{String(index+1).padStart(2,'0')} / {String(selection.length).padStart(2,'0')}</span><span>Role para explorar <ArrowDown size={14} aria-hidden="true"/></span></div>
    {next && <figure className="show-next" style={{'--next-color':next.color}}>
      <img src={sitePath(next.image)} alt=""/>
      <figcaption>Próxima peça</figcaption>
    </figure>}
    <a className="all" href={sitePath("/catalogo/")}>Ver todas as peças</a>
  </div></section>;
}

