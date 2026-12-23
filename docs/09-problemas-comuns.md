# 09 — Problemas comuns

## O site não abre

1. Confirme se o Apache está em Start no XAMPP.
2. Abra `C:\xampp\xampp-control.exe`.
3. Teste [http://localhost/up](http://localhost/up).

## O SSMS não conecta

Se o servidor estiver `DESKTOP-62IJKLC`, a conexão vai para a instância padrão e o login falha.

Use:

```text
DESKTOP-62IJKLC\MSSQLSERVER01
```

Autenticação: Windows.

## Erro de driver SQL Server no PHP

Rode:

```powershell
C:\xampp\php\php.exe -m
```

Se `sqlsrv` ou `pdo_sqlsrv` não aparecerem, o PHP do XAMPP não carregou o driver. Depois de alterar o `php.ini`, reinicie o Apache.

## A página abre, mas o Laravel reclama do banco

1. Confirme se o serviço `SQL Server (MSSQLSERVER01)` está em execução.
2. Confira o `.env`: `DB_DATABASE=Akame` e `DB_HOST=localhost\MSSQLSERVER01`.
3. Rode:

```powershell
C:\xampp\php\php.exe artisan config:clear
C:\xampp\php\php.exe artisan db:show
```

## Não acho o XAMPP

Ele está em `C:\xampp`. O painel é `C:\xampp\xampp-control.exe`.

## Estou na pasta errada

Use `C:\LUCAS AZEVEDO DE SOUZA\Akame`.

`C:\Users\LUCAS AZEVEDO` é outro perfil do Windows.

## A página abre sem o visual do React

1. Confirme se `npm run dev` está rodando.
2. O terminal deve mostrar `VITE` e `http://localhost:5173`.
3. Atualize [http://localhost](http://localhost).
4. Se o Vite não estiver ligado, rode `npm run build` para usar os arquivos de `public/build`.

## A lista de personagens não aparece

1. Abra [http://localhost/api/personagens](http://localhost/api/personagens).
2. Confira se o JSON traz nome e imagem de cada personagem.
3. No SSMS, rode `SELECT id, nome, imagem FROM personagens ORDER BY id;`.
4. Se a tabela estiver vazia, rode `C:\xampp\php\php.exe artisan db:seed --class=PersonagemSeeder`.

## O aplicativo não carrega os personagens

1. Confirme se a API abre em [http://localhost/api/personagens](http://localhost/api/personagens).
2. No celular, confirme se `mobile\config.js` usa o IP atual do computador.
3. Celular e computador precisam estar na mesma rede.
4. Leia [11-web-e-app.md](11-web-e-app.md).
