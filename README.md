# IJA Drones

Landing page institucional da IJA Drones, com foco em pulverização agrícola e
software para gestão de voos. O projeto foi construído com Next.js, TypeScript e
Tailwind CSS.

## Requisitos

- Node.js 20.9 ou superior
- npm 10 ou superior

## Executar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Comandos

```bash
npm run dev    # ambiente de desenvolvimento
npm run build  # build de produção
npm run start  # executa o build
npm run lint   # análise estática
```

## Personalização

Os textos, soluções, etapas e dados de contato ficam em `src/content/site.ts`.
Antes da publicação, confirme o e-mail comercial e revise todas as funcionalidades
descritas para que correspondam ao produto real.

As cores azul e verde foram extraídas da identidade visual fornecida. A
tipografia sans, as animações e as regras responsivas estão configuradas em
`src/app/globals.css`.

### Reconhecimento ABES

O bloco `#reconhecimento-abes` é uma seção independente entre Tecnologia
brasileira e a notícia de Itajubá. Usa os dados de
`site.abesAward` em `src/content/site.ts`. A placa enviada pela IJA comprova o
**3º lugar na categoria Saúde**, em “Soluções Mais Admiradas: Iniciativas que
Geram um Impacto Real”. A notícia oficial da ABES, publicada em 10/11/2026,
confirma o IJA System em terceiro lugar em Saúde e o descreve como plataforma
de gestão de ações de saúde pública com foco na dengue e em outras arboviroses.
O software aparece como protagonista da seção, com texto breve sobre o
reconhecimento e a aplicação em saúde pública, sem repetir as funções apresentadas
na seção do sistema e sem botão para conhecê-lo. A página geral da premiação
fornece contexto.

`officialPublication` contém o título original, o link direto e a data da
notícia. A seção exibe a fonte, a data e o botão “Ler notícia no site da ABES”,
que substitui o link genérico da premiação. O título completo fica no atributo
`title` do link; `summary` é opcional e foi omitido para manter o bloco enxuto.
`photos` contém a foto oficial da entrega, publicada pela ABES, e a foto
tratada da placa, com arquivos em `public/images/abes-2026/`. A imagem oficial
foi preservada sem edição, com crédito e link à fonte. As imagens ficam no
carrossel ao lado do texto do prêmio no desktop e abaixo dele no celular.
`AwardCarousel` é um componente cliente isolado, sem dependências adicionais:
oferece setas, indicadores, teclado e arraste por mouse ou toque. Não há troca
automática. A placa abre primeiro e tem área ampliada, até 640 px de altura.
As imagens aparecem inteiras, sem legendas de apresentação, com opção de
ampliação em nova aba. O crédito da ABES fica junto aos controles da foto
oficial. A foto anterior do grupo, tratada a partir
do WhatsApp, continua fora da página. A placa fotografada não substitui um
documento PDF: `certificateUrl` continua vazio até que um
certificado seja fornecido. A publicação e o botão de certificado só aparecem
quando os respectivos dados são preenchidos.

## Imagens

As imagens utilizadas no protótipo estão armazenadas em `public/images`, evitando
dependência de URLs externas durante a navegação. Elas vieram das referências do
Unsplash presentes no layout original e podem ser substituídas por fotos próprias
das operações da IJA Drones antes do lançamento.

## Estrutura

- `src/app`: página, layout, metadados e estilos globais
- `src/components`: marca, navegação, abas de soluções, ícones e mapa ilustrativo
- `src/content/site.ts`: conteúdo editável e dados comerciais
- `public/images`: logo e fotografias da landing page
