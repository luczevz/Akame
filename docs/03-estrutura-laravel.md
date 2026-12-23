# 03 — Estrutura do Laravel

O Laravel 13 organiza o projeto assim:

```text
Akame/
  app/                  Código PHP da aplicação
    Http/Controllers/   Controllers
    Models/             Models, como User
  bootstrap/app.php     Liga rotas, middleware e exceções
  config/               Configurações, inclusive database.php
  database/
    migrations/         Criação das tabelas
  public/               Única pasta exposta pelo Apache
    css/style.css
    akame.jpg
    img/
    index.php           Entrada de todas as requisições
  resources/
    views/home.blade.php
    css/app.css
    js/app.jsx          Entrada do React
    js/AkameApp.jsx     Tela do Akame
  routes/
    web.php             Rotas da página
    api.php             Rotas da API
    console.php         Comandos Artisan
  storage/              Logs, cache e views compiladas
  vendor/               Dependências do Composer
  .env                  Configuração local, inclusive o banco
  artisan               Linha de comando do Laravel
```

## Arquivos que você mais vai abrir

### `routes/web.php`

Define o que acontece quando alguém acessa uma URL.

A página inicial continua assim:

```php
Route::get('/', function () {
    return view('home');
});
```

As rotas de estudo criadas na aula estão em [10-rotas.md](10-rotas.md):

- `/aula`
- `/aula-home`

### `resources/views/home.blade.php`

Entrega o HTML base, o CSS e o ponto `#app`. O React monta o restante da tela.

### `routes/api.php`

Devolve os personagens em JSON:

```php
Route::get('/personagens', [PersonagemController::class, 'index']);
```

A URL de estudo é `/api/personagens`.

### `public/`

O Apache só enxerga esta pasta. CSS, imagens e `index.php` precisam estar aqui.

### `.env`

Guarda a configuração local. Não compartilhe este arquivo com senhas ou chaves.

Configuração atual do banco:

```env
DB_CONNECTION=sqlsrv
DB_HOST=localhost\MSSQLSERVER01
DB_PORT=
DB_DATABASE=Akame
DB_USERNAME=
DB_PASSWORD=
DB_ENCRYPT=yes
DB_TRUST_SERVER_CERTIFICATE=true
```

`DB_USERNAME` e `DB_PASSWORD` vazios significam autenticação do Windows.

### `config/database.php`

Lê o `.env` e monta a conexão `sqlsrv`.

## Peças de Laravel + React

- `routes/api.php`
- `PersonagemController`
- Model `Personagem`
- Tabela `personagens`
- React em `resources/js`
- Vite, com `npm run dev`
