import {sitePath} from '../site-path';
import {MessageCircle} from 'lucide-react';
import shop from '../shop.json';
import './boutique.css';

const whatsapp = 'https://wa.me/' + shop.whatsapp + '?text=' +
  encodeURIComponent('Olá! Gostaria de saber mais sobre a curadoria da ZENSKA.');

export function WhatsAppButton() {
  return <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer"
    aria-label="Falar com a ZENSKA no WhatsApp">
    <MessageCircle size={21} aria-hidden="true"/><span>WhatsApp</span>
  </a>;
}

export default function Footer() {
  return <footer className="boutique-footer">
    <a href={sitePath("/")} className="footer-brand"><img src={sitePath("/catalog/logo.png")} alt="ZENSKA"/></a>
    <div className="footer-legal">
      <small>© 2026 ZENSKA</small>
      <nav aria-label="Informações legais">
        <a href={sitePath("/privacidade/")}>Privacidade</a><a href={sitePath("/termos/")}>Termos</a>
        <a href={sitePath("/cookies/")}>Cookies</a><a href={sitePath("/trocas/")}>Trocas e devoluções</a>
      </nav>
    </div>
  </footer>;
}
