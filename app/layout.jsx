import './style.css';
import EditorialMotion from '../components/EditorialMotion';
import {Navigation} from '../components/Frame';
import Footer, {WhatsAppButton} from '../components/Footer';
export const metadata={title:{default:'ZENSKA | Boutique multimarcas em Brasília',template:'%s | ZENSKA'},description:'Moda feminina no Sudoeste, Brasília. Explore a curadoria ZENSKA e consulte suas peças favoritas.',openGraph:{title:'ZENSKA — Curadoria de moda feminina',locale:'pt_BR',type:'website'}};
export default function Layout({children}){return <html lang="pt-BR"><body><a className="skip" href="#conteudo">Pular para o conteúdo</a><Navigation/><EditorialMotion/><main id="conteudo">{children}</main><Footer/><WhatsAppButton/></body></html>}
