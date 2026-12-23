# 08 — Comandos

Execute estes comandos na pasta:

`C:\LUCAS AZEVEDO DE SOUZA\Akame`

## Laravel

```powershell
C:\xampp\php\php.exe artisan --version
C:\xampp\php\php.exe artisan route:list
C:\xampp\php\php.exe artisan db:show
C:\xampp\php\php.exe artisan migrate
C:\xampp\php\php.exe artisan migrate:status
C:\xampp\php\php.exe artisan db:seed --class=PersonagemSeeder
C:\xampp\php\php.exe artisan config:clear
```

## PHP

```powershell
C:\xampp\php\php.exe -v
C:\xampp\php\php.exe -m
```

## SQL Server

```powershell
sqlcmd -S "localhost\MSSQLSERVER01" -E -Q "SELECT @@SERVERNAME, SYSTEM_USER;"
sqlcmd -S "localhost\MSSQLSERVER01" -E -d Akame -Q "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE='BASE TABLE' ORDER BY TABLE_NAME;"
```

## Node e React

```powershell
node -v
npm -v
npm install
npm run dev
npm run build
```

`npm install` baixa as dependências. `npm run dev` sobe o Vite. Deixe esse terminal aberto enquanto estuda a tela.

## Aplicativo Expo

```powershell
cd "C:\LUCAS AZEVEDO DE SOUZA\Akame\mobile"
npm start
npm run web
```

## Site

- Página: [http://localhost](http://localhost)
- API: [http://localhost/api/personagens](http://localhost/api/personagens)
- Vite: [http://localhost:5173](http://localhost:5173)
- Saúde do Laravel: [http://localhost/up](http://localhost/up)
- App no navegador: [http://localhost:8081](http://localhost:8081)
