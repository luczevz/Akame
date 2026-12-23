# 02 — Ambiente

## Pastas importantes

| Caminho | Uso |
| --- | --- |
| `C:\LUCAS AZEVEDO DE SOUZA\Akame` | Projeto Laravel |
| `C:\xampp` | XAMPP portátil |
| `C:\xampp\xampp-control.exe` | Painel do XAMPP |
| `C:\xampp\php\php.exe` | PHP 8.4.29 |
| `C:\xampp\php\php.ini` | Configuração do PHP |
| `C:\Program Files\Microsoft SQL Server Management Studio 22\Release\Common7\IDE\SSMS.exe` | SSMS 22 |

A pasta `C:\Users\LUCAS AZEVEDO` é outro perfil do Windows. O projeto de estudo fica em `C:\LUCAS AZEVEDO DE SOUZA\Akame`.

## XAMPP

O XAMPP foi instalado em modo portátil, então não há atalho padrão na Área de Trabalho.

Para abrir:

1. Vá até `C:\xampp`.
2. Execute `xampp-control.exe`.
3. Clique em **Start** no Apache.

O Apache deste projeto aponta para:

`C:\LUCAS AZEVEDO DE SOUZA\Akame\public`

Por isso o site abre em [http://localhost](http://localhost).

O MySQL do XAMPP **não** é o banco deste projeto. O banco usado é o SQL Server.

## PHP

```text
PHP 8.4.29
Thread Safety: enabled
```

Extensões necessárias para o SQL Server, já habilitadas no `php.ini`:

```ini
extension=php_sqlsrv_84_ts_x64
extension=php_pdo_sqlsrv_84_ts_x64
```

Para conferir:

```powershell
C:\xampp\php\php.exe -m
```

A lista deve mostrar `sqlsrv` e `pdo_sqlsrv`.

## Node.js

O React e o Vite usam Node.js.

```text
Node: v24.22.1
npm: 11.19.1
```

## SQL Server

Há duas instâncias neste computador:

| Instância | Nome no SSMS | Uso neste estudo |
| --- | --- | --- |
| Padrão | `DESKTOP-62IJKLC` | Não usar. O login atual é recusado. |
| Nomeada | `DESKTOP-62IJKLC\MSSQLSERVER01` | Usar esta. |

No SSMS:

- Tipo: Mecanismo de Banco de Dados
- Servidor: `DESKTOP-62IJKLC\MSSQLSERVER01`
- Autenticação: Autenticação do Windows

## Serviços que precisam estar ligados

1. Apache, no XAMPP
2. SQL Server (`MSSQLSERVER01`)
3. Vite, com `npm run dev` na pasta do projeto

O site [http://localhost/up](http://localhost/up) deve responder se o Laravel estiver saudável.

O React sobe com:

```powershell
npm install
npm run dev
```

O Vite fica em [http://localhost:5173](http://localhost:5173). A página de estudo continua em [http://localhost](http://localhost).
