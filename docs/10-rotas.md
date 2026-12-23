# 10 — Estudos iniciais: entendendo cada rota

Esta aula registra o primeiro exercício prático de rotas.

Uma **rota** é o endereço que o Laravel reconhece. Ela junta:

1. o método HTTP, por exemplo `GET`;
2. o caminho, por exemplo `/aula`;
3. o código que responde.

Arquivo principal desta aula:

`C:\LUCAS AZEVEDO DE SOUZA\Akame\routes\web.php`

## Rotas atuais em `web.php`

```php
Route::get('/', function () {
    return view('home');
});

Route::get('/aula', function () {
    return 'Aula pratica: esta rota foi criada por mim.';
});

Route::get('/aula-home', function () {
    return 'Passo 1: a rota da pagina de estudo existe.';
});
```

| URL | O que o `return` faz | O que aparece |
| --- | --- | --- |
| [http://localhost/](http://localhost/) | `view('home')` | página Akame |
| [http://localhost/aula](http://localhost/aula) | texto | frase da aula prática |
| [http://localhost/aula-home](http://localhost/aula-home) | texto | frase do Passo 1 |

## O que cada rota ensina

### `/`

É a página original do estudo. A função devolve a view `home`:

`C:\LUCAS AZEVEDO DE SOUZA\Akame\resources\views\home.blade.php`

Essa view carrega o React. Por isso a tela do Akame aparece.

### `/aula`

Foi a primeira rota criada na mão. Ela devolve só um texto. Serve para ver que uma URL nova pode existir sem abrir a página do Akame.

### `/aula-home`

É o Passo 1 da reconstrução da página.

No primeiro teste, essa rota usou `return view('home');`. Por isso [http://localhost/aula-home](http://localhost/aula-home) mostrou o Akame, igual a [http://localhost/](http://localhost/).

Depois o `return` foi trocado pelo texto:

```text
Passo 1: a rota da pagina de estudo existe.
```

Assim fica claro:

- a rota escolhe o endereço;
- o `return` escolhe o que aparece.

## Rota da API

A lista de personagens não fica em `web.php`. Ela fica em:

`C:\LUCAS AZEVEDO DE SOUZA\Akame\routes\api.php`

```php
Route::get('/personagens', [PersonagemController::class, 'index']);
```

O Laravel coloca `/api` na frente. A URL de estudo é:

[http://localhost/api/personagens](http://localhost/api/personagens)

Essa rota chama a Controller `PersonagemController`, no método `index`, e devolve JSON.

## Como conferir

Com Apache ligado:

1. Abra `/` e veja o Akame.
2. Abra `/aula` e veja o texto.
3. Abra `/aula-home` e veja o texto do Passo 1.
4. Abra `/api/personagens` e veja o JSON.

Para listar as rotas:

```powershell
C:\xampp\php\php.exe artisan route:list
```

## Próximo passo

Passo 2: criar uma view Blade nova para `/aula-home`, sem reutilizar a `home` pronta.
