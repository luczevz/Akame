# 04 — Como a página funciona hoje

Hoje o fluxo é **Laravel + React**.

## Fluxo

```text
Navegador
   |
   |  GET http://localhost/
   v
Apache (XAMPP)
   |
   v
Laravel devolve a view home
   |
   |  a view carrega o React pelo Vite
   v
React no navegador
   |
   |  GET /api/personagens
   v
Laravel consulta o SQL Server
   |
   |  JSON
   v
React desenha Akame, Mine e Tatsumi
```

## O que cada parte faz

1. O Apache entrega a página ao Laravel.
2. `routes/web.php` devolve `resources/views/home.blade.php`.
3. O Blade só monta o HTML base e o ponto `#app`.
4. O Vite entrega `resources/js/app.jsx`.
5. O React chama `/api/personagens`.
6. `PersonagemController` lê a tabela `personagens`.
7. O React desenha a lista com o JSON.

## Por que `npm install` e `npm run dev`

- `npm install` baixa React, Vite e as outras peças do front-end.
- `npm run dev` sobe o Vite em [http://localhost:5173](http://localhost:5173).
- O site continua em [http://localhost](http://localhost), porque o Laravel e o Apache servem a página.

Sem o Vite, o React não entra em modo de estudo com recarga automática. Depois de `npm run build`, o Laravel também consegue usar os arquivos gerados em `public/build`.

## O que vem do banco

A lista de personagens vem da tabela `personagens`:

- Akame
- Mine
- Tatsumi

A história ainda está no componente React. O CSS e a imagem continuam em `public/`.
