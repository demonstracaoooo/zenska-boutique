import {sitePath} from '../../site-path';
import {notFound} from 'next/navigation';
import Catalog from '../../components/Catalog';
import Contact from '../../components/Contact';
import shop from '../../shop.json';
import products from '../../products.json';
import news from '../../news.json';
import photos from '../../catalog-images.json';
import './institution.css';

const titles={catalogo:'Todas as peças',favoritos:'Meus favoritos',sacola:'Sacola de interesse',novidades:'Novidades',colecoes:'Coleções',marcas:'Marcas',sobre:'Sobre nós','como-comprar':'Como comprar',contato:'Contato e localização',privacidade:'Política de Privacidade',termos:'Termos de Uso',cookies:'Política de Cookies',trocas:'Trocas e Devoluções'};
export function generateStaticParams(){return Object.keys(titles).map(slug=>({slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}){
 const {slug}=await params;
 return {title:titles[slug],description:titles[slug]+' na ZENSKA, boutique multimarcas no Sudoeste, Brasília.',robots:['sacola','favoritos'].includes(slug)?{index:false,follow:true}:undefined};
}
const wa='https://wa.me/'+shop.whatsapp;
const sections=[['Alfaiataria','?q=alfaiataria'],['Essenciais','?q=básic'],['Vestidos','?categoria=Vestidos'],['Jeans','?categoria=Jeans'],['Acessórios','?categoria=Acessórios'],['Seleção especial','?categoria=Ofertas']];
const faq=[['Como consultar tamanhos?', 'Envie o nome da peça à equipe pelo WhatsApp. A boutique confirma os tamanhos e as cores disponíveis.'],['A sacola reserva as peças?', 'A sacola organiza sua seleção para conversar com a equipe. A reserva depende de confirmação da boutique.'],['Quais são as opções de entrega?', 'Na loja online, consulte as opções e os valores de entrega disponíveis para o seu endereço.'],['Como solicitar uma troca?', 'Consulte a política de trocas da loja oficial ou fale com a equipe sobre seu pedido.']];
function Location(){return <div className="zi-location"><div><h2>Visite a boutique</h2><p>{shop.address}</p><p>{shop.hours||'Consulte os horários de atendimento com a equipe.'}</p><a className="pill dark" href={shop.maps}>Traçar rota</a><p><a href={wa}>WhatsApp</a> · <a href={'tel:+'+shop.whatsapp}>{shop.phone}</a></p><a href={shop.instagram}>Instagram da ZENSKA</a></div><iframe title="Localização da ZENSKA no Sudoeste de Brasília" src={'https://maps.google.com/maps?q='+encodeURIComponent(shop.address)+'&z=17&output=embed'} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>}
function Collection(){return <div className="zi-selection">{sections.map(([name,query])=><a key={name} href={sitePath('/catalogo/'+query)}>{name}<span>Ver peças</span></a>)}</div>}
function About(){return <><div className="zi-spread"><img src={sitePath("/media/vestido-salvia.webp")} alt="Vestido longo da curadoria ZENSKA"/><div><h2>Muito além da moda.</h2><p>A ZENSKA é uma boutique multimarcas de moda feminina localizada no Sudoeste, em Brasília. Com uma curadoria exclusiva para todos os seus momentos, reúne peças que valorizam a personalidade, a autenticidade e a expressão individual de cada mulher.</p><p>Do cotidiano às ocasiões especiais, descubra uma seleção de moda que acompanha diferentes versões de você.</p><a href={sitePath("/marcas/")}>Conheça nossas marcas</a></div></div><Location/></>}
function Buy(){return <><div className="zi-ways">{[['Pelo WhatsApp','Selecione as peças e converse com a equipe sobre cores, tamanhos e disponibilidade.',wa,'Conversar com a boutique'],['Pela loja online','A loja virtual oficial recebe pedidos a qualquer hora.',shop.website,'Comprar online 24h'],['Na loja física','Conheça a curadoria pessoalmente e experimente suas peças favoritas no Sudoeste.',shop.maps,'Como chegar']].map(([name,body,href,label])=><article key={name}><h2>{name}</h2><p>{body}</p><a href={sitePath(href)}>{label}</a></article>)}</div><h2>Dúvidas frequentes</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</>}
function News(){const items=products.filter(item=>news.includes(item.id));return items.length?<div className="zi-gallery">{items.map(p=><a key={p.id} href={sitePath('/catalogo/?q='+encodeURIComponent(p.name))}><img src={sitePath(photos[p.id])} alt={p.name}/>{p.name}</a>)}</div>:<div className="zi-spread"><img alt="Vestido da curadoria ZENSKA" src={sitePath("/media/vestido-oliva.webp")}/><div><h2>As últimas chegadas da boutique</h2><p>A equipe apresenta as novidades disponíveis no Sudoeste e ajuda você a encontrar sua próxima peça.</p><a className="pill dark" href={wa+'?text='+encodeURIComponent('Olá! Gostaria de conhecer as novidades da ZENSKA.')}>Consultar novidades</a></div></div>}
function Legal({slug}){const info={
privacidade:['Dados de navegação e contato','Seus favoritos e sua sacola ficam armazenados no navegador deste dispositivo. O formulário de contato prepara uma mensagem com os dados preenchidos para você revisar e enviar no WhatsApp. A loja online, o Instagram e o Google Maps possuem políticas próprias.'],
termos:['Consulta à curadoria','As peças e os preços apresentados fazem parte do catálogo da boutique. Confirme valores, tamanhos, cores e disponibilidade com a equipe antes de concluir sua compra. As compras online seguem as condições da loja virtual oficial.'],
cookies:['Preferências neste dispositivo','O catálogo utiliza armazenamento local para lembrar seus favoritos e sua sacola. Você pode remover peças nas respectivas páginas ou apagar as preferências nos dados do site do seu navegador. O mapa incorporado é fornecido pelo Google.'],
trocas:['Atendimento após a compra','Para verificar condições, prazos e instruções relativos ao seu pedido, consulte a política publicada pela loja virtual ZENSKA.']
}; const [heading,body]=info[slug];return <div className="zi-legal"><h2>{heading}</h2><p>{body}</p><a href={sitePath(slug==='trocas'?shop.returns:'/contato/')}>{slug==='trocas'?'Consultar política da loja oficial':'Entrar em contato'}</a></div>}
export default async function Page({params}){
 const {slug}=await params;
 if(!Object.hasOwn(titles,slug))notFound();
 if(['catalogo','favoritos','sacola'].includes(slug))return <Catalog mode={slug}/>;
 return <section className={'zi-page zi-'+slug}><small>ZENSKA · BRASÍLIA</small><h1>{titles[slug]}</h1>
 {slug==='sobre'?<About/>:slug==='colecoes'?<Collection/>:slug==='marcas'?<><p>Marcas que compõem a curadoria da boutique.</p><ul className="zi-brands">{shop.brands.map(b=><li key={b}>{b}</li>)}</ul><a href={shop.website}>Explorar a loja online</a></>:slug==='novidades'?<News/>:slug==='como-comprar'?<Buy/>:slug==='contato'?<><Location/><Contact/></>:<Legal slug={slug}/>}</section>
}

