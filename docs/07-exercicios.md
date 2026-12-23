# 07 — Exercícios

Faça na ordem. Cada exercício treina uma peça.

## Nível 1 — Ambiente

1. Abra o XAMPP e inicie o Apache.
2. Confirme o SQL Server `MSSQLSERVER01`.
3. Na pasta do projeto, rode `npm install` e `npm run dev`.
4. Abra [http://localhost](http://localhost) e confira a página do Akame.
5. Abra o SSMS e conecte em `DESKTOP-62IJKLC\MSSQLSERVER01`.
6. Abra o banco `Akame` e liste as tabelas.

## Nível 2 — Laravel atual

1. Abra `routes/web.php` e ache a rota `/`.
2. Abra `resources/views/home.blade.php` e ache o `#app` e o `@vite`.
3. Rode `C:\xampp\php\php.exe artisan route:list`.
4. Abra `/aula` e `/aula-home` e compare o texto com a página `/`.
5. Leia [10-rotas.md](10-rotas.md).

## Nível 3 — SQL Server

1. Rode `SELECT * FROM migrations;`.
2. Rode `SELECT id, nome, imagem FROM personagens ORDER BY id;`.
3. Troque um nome no SSMS, atualize a página e veja a lista.

## Nível 4 — API Laravel

1. Abra [http://localhost/api/personagens](http://localhost/api/personagens).
2. Confira o JSON com Akame, Mine e Tatsumi.
3. Abra `PersonagemController` e ache a consulta.

## Nível 5 — React

1. Abra `resources/js/AkameApp.jsx`.
2. Ache o `fetch('/api/personagens')`.
3. Com `npm run dev` ligado, mude o título da página e veja a recarga.
4. Confira se o visual continua com o CSS de `public/css/style.css`.

## Nível 6 — Integração

1. Separar a página em componentes: menu, história e personagens.
2. Carregar a história pela API.
3. Tratar o caso em que a API falha.
4. Conferir no SSMS se os dados da tela batem com a tabela.
