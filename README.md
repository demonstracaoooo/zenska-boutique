# ZENSKA

Site editorial da boutique multimarcas no Sudoeste de Brasília. O catálogo encaminha consultas à boutique e compras à loja oficial.

## Executar e publicar

Use Node.js 22 LTS e pnpm. Na pasta deste README, execute:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra http://localhost:3000. Para gerar o site estático, configure a variável de ambiente `NEXT_PUBLIC_SITE_URL` com a URL pública desta experiência e execute `pnpm build`. O resultado está em `out/`. Para conferir esse resultado localmente, sirva a pasta com um servidor HTTP, por exemplo `python -m http.server 3000 --directory out`.

Na Vercel, selecione esta pasta como diretório raiz, use a instalação pnpm, o comando de build acima e a saída estática `out`. O sitemap usa o domínio configurado ou a URL de produção informada pela Vercel. Para desenvolvimento local, usa localhost. Revise os textos e dados antes de publicar em um endereço público.

## Catálogo e mídia

- `products.json` contém a lista comercial fornecida, com identificadores únicos, preços em reais, preços anteriores, disponibilidade e mensagens. Atualize o preço e a mensagem correspondente juntos. Mantenha os identificadores estáveis para preservar seleções locais.
- Em `public/catalog/`, coloque fotografias próprias ou autorizadas de cada peça. Em `catalog-images.json`, associe o identificador da peça a um caminho como `/catalog/camisa.webp` ou a uma lista ordenada de imagens. O catálogo aproveita também a correspondência pelo nome em `media.json`. As peças sem fotografia confirmada aparecem pelo nome.
- `media.json` define as peças fotografadas da experiência editorial, incluindo cor do cenário, disponibilidade e caminho em `public/media/`. Atualize os dois arquivos ao alterar um produto presente nas duas experiências. Use imagens distintas apenas quando houver correspondência confirmada.
- Para marcar uma novidade confirmada, inclua o identificador do produto em `news.json`. Categorias como “Essenciais” e “Seleção especial” são seleções de navegação.
- Favoritos e sacola são armazenados no navegador. A sacola calcula um total estimado e prepara a consulta no WhatsApp. A equipe confirma o estoque e os valores.

## Informações comerciais e manutenção

Edite `shop.json` para manter o número internacional de WhatsApp (apenas dígitos), telefone de exibição, Instagram, endereço, horários, marcas e links oficiais. Verifique o perfil comercial quando houver alteração. A mensagem do formulário abre no WhatsApp para revisão e envio pela cliente.

O horário presencial depende de confirmação. A equipe deve revisar as páginas de privacidade, cookies, termos e trocas antes da publicação. Complete imagens, variantes, novidades e o cadastro de disponibilidade somente com evidência comercial atualizada. Ao publicar alterações, confira pesquisa por nome e categoria, seleção de ofertas, preços riscados, modal de produto, sacola, favoritos, mapa e links em celular e computador.
