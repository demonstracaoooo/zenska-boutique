'use client';
import {sitePath} from '../site-path';


import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Search, Heart, ShoppingBag} from 'lucide-react';
import shop from '../shop.json';
import './navigation.css';

const groups = [
  {title:'Curadoria', links:[
    ['Vitrine animada','/#curadoria'], ['Catálogo completo','/catalogo/'],
    ['Novidades','/novidades/'], ['Coleções','/colecoes/'], ['Loja online',shop.website]
  ]},
  {title:'Boutique', links:[
    ['Sobre nós','/sobre/'], ['Marcas','/marcas/'], ['Visite a boutique','/#visite']
  ]},
  {title:'Atendimento', links:[
    ['Como comprar','/como-comprar/'], ['Contato','/contato/'],
    ['WhatsApp','https://wa.me/'+shop.whatsapp], ['Instagram',shop.instagram],
    [shop.phone,'tel:+'+shop.whatsapp]
  ]}
];

const shortcuts = [
  [Search,'Pesquisar','/catalogo/#busca'],
  [Heart,'Favoritos','/favoritos/'],
  [ShoppingBag,'Sacola','/sacola/']
];

export function Navigation() {
  const [open, setOpen] = useState(null);
  const [solid, setSolid] = useState(false);
  const header = useRef(null);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 50);
    const dismiss = event => {
      if (!header.current.contains(event.target)) setOpen(null);
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    document.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, []);

  return <header ref={header} className={'site-header'+(solid||open!==null?' solid':'')}
    onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)) setOpen(null);}}
    onKeyDown={event=>{
      if(event.key==='Escape' && open!==null){
        header.current.querySelector('[aria-expanded="true"]')?.focus();
        setOpen(null);
      }
    }}>
    <a className="word" href={sitePath("/")} onClick={()=>setOpen(null)}><img src={sitePath("/catalog/logo.png")} alt="ZENSKA"/></a>
    <nav className="top-groups" aria-label="Navegação principal">
      {groups.map(({title,links}, index) => <div className="top-group" key={title}>
        <button type="button" aria-expanded={open===index} aria-controls={'top-panel-'+index}
          onClick={()=>setOpen(open===index?null:index)}>
          {title}<ChevronDown size={15} aria-hidden="true"/>
        </button>
        <ul id={'top-panel-'+index} className="top-panel" hidden={open!==index}>
          {links.map(([label,href])=><li key={label}><a href={sitePath(href)} onClick={()=>setOpen(null)}>{label}</a></li>)}
        </ul>
      </div>)}
    </nav>
    <nav className="top-shortcuts" aria-label="Atalhos">
      {shortcuts.map(([Icon,label,href])=><a key={label} aria-label={label} href={sitePath(href)} onClick={()=>setOpen(null)}><Icon aria-hidden="true"/></a>)}
    </nav>
  </header>;
}
