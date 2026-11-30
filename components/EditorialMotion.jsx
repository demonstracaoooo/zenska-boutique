'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export default function EditorialMotion(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      if(document.querySelector('.campaign-copy')){
        gsap.from('.campaign-copy > *',{y:18,opacity:0,stagger:.075,duration:.7,clearProps:'all'});
        gsap.from('.campaign-art img',{scale:1.05,duration:1.4,ease:'power2.out'});
      }
      document.querySelectorAll('.editorial,.zi-spread,.zi-selection,.zi-location').forEach(section=>{
        gsap.from(section,{clipPath:'inset(3% 0 0 0)',scrollTrigger:{trigger:section,start:'top bottom',end:'top 55%',scrub:true}});
      });
      gsap.fromTo('.page-progress',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
    });
    const rail=document.querySelector('.rail');
    let drag=null, moved=false;
    function down(e){if(e.pointerType==='mouse'&&e.button===0){drag={x:e.clientX,left:rail.scrollLeft};moved=false;}}
    function move(e){if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6){moved=true;rail.setPointerCapture(e.pointerId);rail.scrollLeft=drag.left-dx;}}
    function up(){drag=null;}
    function click(e){if(moved){e.preventDefault();moved=false;}}
    function nativeDrag(e){e.preventDefault();}
    rail?.addEventListener('pointerdown',down);
    rail?.addEventListener('pointermove',move);
    window.addEventListener('pointerup',up);
    rail?.addEventListener('click',click,true);
    rail?.addEventListener('dragstart',nativeDrag);
    return ()=>{media.revert();rail?.removeEventListener('pointerdown',down);rail?.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);rail?.removeEventListener('click',click,true);rail?.removeEventListener('dragstart',nativeDrag)};
  },[]);
  return <div aria-hidden="true" className="page-progress"/>;
}
