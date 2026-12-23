# 11 — Site web e aplicativo de celular

Este estudo tem duas telas e um único backend.

| Peça | Tecnologia | Onde abre |
| --- | --- | --- |
| Site web | Laravel + React + Vite | [http://localhost](http://localhost) |
| Aplicativo | React Native + Expo | Expo Go, emulador ou `npm run web` |
| Backend | Laravel | API `/api/personagens` |
| Banco | SQL Server | database `Akame` |

O site e o app não consultam o banco direto. Os dois pedem JSON para o Laravel.

## Fluxo

```text
Site React  ----\
                 +--> GET /api/personagens --> Laravel --> SQL Server
App Expo    ----/
```

## Site web

Pasta: `C:\LUCAS AZEVEDO DE SOUZA\Akame`

1. Apache ligado no XAMPP
2. SQL Server `MSSQLSERVER01` ligado
3. `npm install`
4. `npm run dev`
5. Abrir [http://localhost](http://localhost)

A tela web está em `resources\js\AkameApp.jsx`.

## Aplicativo

Pasta: `C:\LUCAS AZEVEDO DE SOUZA\Akame\mobile`

```powershell
cd "C:\LUCAS AZEVEDO DE SOUZA\Akame\mobile"
npm start
```

Para abrir o app no navegador do computador:

```powershell
npm run web
```

Depois acesse [http://localhost:8081](http://localhost:8081).

A tela do app está em `mobile\App.js`.
O endereço da API está em `mobile\config.js`.

## Por que o app não usa sempre localhost

No computador, `localhost` é o próprio computador. O Apache atende ali.

No celular, `localhost` é o próprio celular. O Laravel não está dentro do aparelho.

Por isso:

- Expo no navegador usa `http://localhost/api/personagens`
- Expo no celular usa `http://192.168.18.3/api/personagens`

Se o IP do computador mudar, atualize `mobile\config.js`.

O celular e o computador precisam estar na mesma rede.

## Como estudar

1. Abra a API no navegador e veja o JSON.
2. Abra o site e veja a mesma lista.
3. Abra o app e veja a mesma lista.
4. Compare `AkameApp.jsx` com `mobile\App.js`. Os dois usam `fetch`.
5. Confira se o app mostra o mesmo menu, o título Akame Ga Kill e a imagem inicial do site.
6. Na seção Personagens, passe o mouse no site e toque no card do app para ver o efeito.
7. No app, o card do celular fica largo, com uma coluna. Em tela maior, a grade usa mais colunas.
8. As fotos ficam em `public\img\personagens`. A API devolve o caminho em `imagem`.
