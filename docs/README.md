# Documentação de estudos — Akame

Este projeto existe para estudo. O objetivo é praticar **Laravel + React**:

- o **Laravel** fica no backend: rotas, regras e banco;
- o **React** monta a tela no navegador;
- os dois conversam por API, em JSON.

Esta pasta registra o ambiente, o código atual e o fluxo de estudo.

## Ordem sugerida

1. [Objetivo do estudo](01-objetivo.md)
2. [Ambiente: XAMPP, PHP, SQL Server e SSMS](02-ambiente.md)
3. [Estrutura do Laravel](03-estrutura-laravel.md)
4. [Como a página funciona hoje](04-fluxo-atual.md)
5. [SQL Server e o banco Akame](05-sql-server.md)
6. [Laravel + React](06-laravel-react.md)
7. [Exercícios](07-exercicios.md)
8. [Comandos](08-comandos.md)
9. [Problemas comuns](09-problemas-comuns.md)
10. [Estudos iniciais: entendendo cada rota](10-rotas.md)
11. [Site web e aplicativo de celular](11-web-e-app.md)

## Estado atual

| Item | Situação |
| --- | --- |
| Pasta do projeto | `C:\LUCAS AZEVEDO DE SOUZA\Akame` |
| Site | [http://localhost](http://localhost) |
| Laravel | 13.49.0 |
| PHP | 8.4.29, em `C:\xampp\php\php.exe` |
| Front-end atual | React + Vite |
| Aplicativo | Expo em `mobile/` |
| API | [http://localhost/api/personagens](http://localhost/api/personagens) |
| Banco | SQL Server `localhost\MSSQLSERVER01`, database `Akame` |
| SSMS | Conectar em `DESKTOP-62IJKLC\MSSQLSERVER01` |

## Como abrir o site

1. Abra `C:\xampp\xampp-control.exe`.
2. Inicie o **Apache**.
3. Confirme que o serviço **SQL Server (MSSQLSERVER01)** está em execução.
4. Na pasta `C:\LUCAS AZEVEDO DE SOUZA\Akame`, rode `npm install` e depois `npm run dev`.
5. Acesse [http://localhost](http://localhost).
