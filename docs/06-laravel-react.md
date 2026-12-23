# 06 — Laravel + React

Este é o modelo de estudo do projeto.

## Ideia

```text
React (navegador)
   |
   |  GET /api/personagens
   v
Laravel (servidor)
   |
   |  consulta SQL
   v
SQL Server  banco Akame
   |
   |  JSON
   v
React desenha a lista na tela
```

O Laravel é a API. O React busca os dados e monta o visual.

## Responsabilidade de cada lado

### Laravel

- rotas de API
- validação
- acesso ao banco
- regras de negócio
- autenticação, quando existir

### React

- componentes da tela
- estado da interface
- chamadas `fetch` para a API
- exibição da lista, da história e do menu

## O que já existe

1. React e React DOM instalados.
2. Entrada React em `resources/js/app.jsx`.
3. Tela em `resources/js/AkameApp.jsx`.
4. `routes/api.php` com `GET /api/personagens`.
5. Tabela `personagens`.
6. Model `Personagem`.
7. `PersonagemController` devolvendo JSON.
8. `home.blade.php` carregando o React pelo Vite.

## Resposta da API

```json
[
  { "id": 1, "nome": "Akame", "imagem": "/img/personagens/akame.jpg" },
  { "id": 2, "nome": "Mine", "imagem": "/img/personagens/mine.jpg" },
  { "id": 3, "nome": "Tatsumi", "imagem": "/img/personagens/tatsumi.jpg" }
]
```

## Rota Laravel

```php
Route::get('/personagens', [PersonagemController::class, 'index']);
```

Essa rota fica em `routes/api.php` e é acessada como `/api/personagens`.

## Chamada no React

```jsx
useEffect(() => {
  fetch('/api/personagens')
    .then((resposta) => resposta.json())
    .then((dados) => setPersonagens(dados));
}, []);
```

## Como estudar essa etapa

1. Abra `/api/personagens` e confira o JSON.
2. Abra `PersonagemController` e veja a consulta.
3. Abra `AkameApp.jsx` e veja o `fetch`.
4. Mude um nome no SQL Server, atualize a página e confira a tela.
5. Com `npm run dev` ligado, altere um texto do React e veja a recarga.

## Como abrir

```powershell
npm install
npm run dev
```

Depois acesse [http://localhost](http://localhost). O Apache e o SQL Server precisam estar ligados.
