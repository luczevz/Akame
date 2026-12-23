# Akame ga Kill

Projeto de estudo. O objetivo é praticar **Laravel + React**:

- Laravel no backend
- React na tela
- SQL Server como banco

O Laravel entrega a API. O React monta o site. O Vite sobe com `npm run dev`. O aplicativo de celular fica em `mobile/` e usa Expo.

## Documentação de estudos

Comece por [docs/README.md](docs/README.md).

## Como abrir

1. Inicie o Apache em `C:\xampp\xampp-control.exe`.
2. Confirme o SQL Server `MSSQLSERVER01`.
3. Na pasta do projeto, rode:

```powershell
npm install
npm run dev
```

4. Acesse [http://localhost](http://localhost).
5. Confira a API em [http://localhost/api/personagens](http://localhost/api/personagens).
6. Para o estudo de rotas, abra também [http://localhost/aula](http://localhost/aula) e [http://localhost/aula-home](http://localhost/aula-home).
7. Para o aplicativo, entre em `mobile` e rode `npm start`.

No SSMS, conecte em `DESKTOP-62IJKLC\MSSQLSERVER01` e abra o banco `Akame`.
