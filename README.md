# KoreOS — Masterclass

Site estático com a página principal e a página de obrigado. Data: **17/12 às 19h** (17 de dezembro de 2026).

## Publicar no GitHub e na Vercel

1. Extraia o ZIP.
2. Crie um repositório no GitHub e envie o conteúdo extraído, mantendo `index.html` e `vercel.json` na raiz do repositório.
3. Na Vercel, importe esse repositório como um novo projeto.
4. Use o preset **Other**, diretório raiz do repositório, sem comandos de instalação ou build. O arquivo `vercel.json` já define a configuração estática e o diretório de saída `.`.
5. Publique. A página de obrigado estará em `/obrigado/` no novo domínio.

Não é necessário instalar pacotes nem configurar variáveis de ambiente para esta versão.

## Fluxo e integração futura

Página principal → formulário → página de obrigado → grupo oficial do WhatsApp.

Conforme combinado, a integração com o Talkify será feita depois. O formulário valida os campos e redireciona, mas **não salva os dados, não envia contatos ao Talkify e não dispara mensagens**. Os campos não têm atributos name para impedir dados pessoais na URL em uma navegação sem JavaScript. Os identificadores `id` e `data-field` permitem conectar o serviço depois. Não há armazenamento em localStorage ou cookies.

Ao integrar o Talkify, configurar o envio no `app.js` e redirecionar somente após o serviço confirmar o cadastro. Credenciais privadas devem ficar no servidor, nunca no JavaScript público.

## Arquivos

- `index.html`: página principal, formulário e conteúdo.
- `obrigado/index.html`: página de obrigado e link do grupo.
- `style.css`: visual responsivo original e estilos da data.
- `app.js`: máscara do telefone e redirecionamento.
- `assets/`: logotipo e foto originais incluídos no pacote.
- `vercel.json`: configuração da hospedagem.

As fontes utilizam Google Fonts, com fontes alternativas caso o serviço esteja indisponível. Não há dependência do domínio original do ChatGPT Site.

Documentação da configuração Vercel: https://vercel.com/docs/project-configuration/vercel-json
