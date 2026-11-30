export const dynamic='force-static';
export default function sitemap(){
 const base=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000');
 return ['','catalogo','novidades','colecoes','marcas','sobre','como-comprar','contato','privacidade','termos','cookies','trocas'].map(path=>({url:new URL(path?'/'+path+'/':'/',base).href}));
}
