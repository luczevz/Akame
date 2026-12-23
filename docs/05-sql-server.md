# 05 — SQL Server e o banco Akame

## Conexão

| Item | Valor |
| --- | --- |
| Servidor | `localhost\MSSQLSERVER01` |
| Servidor no SSMS | `DESKTOP-62IJKLC\MSSQLSERVER01` |
| Banco | `Akame` |
| Autenticação | Windows |
| Login atual | `DESKTOP-62IJKLC\Lukas` |

Não use só `DESKTOP-62IJKLC`. Esse nome aponta para a instância padrão e o login falha.

## Tabelas atuais

Estas tabelas foram criadas pelas migrations padrão do Laravel:

| Tabela | Função |
| --- | --- |
| `users` | Usuários |
| `password_reset_tokens` | Recuperação de senha |
| `sessions` | Sessões, porque `SESSION_DRIVER=database` |
| `cache` | Cache, porque `CACHE_STORE=database` |
| `cache_locks` | Travas do cache |
| `jobs` | Filas |
| `job_batches` | Lotes de filas |
| `failed_jobs` | Filas com erro |
| `migrations` | Controle do que já foi migrado |

A tabela de estudo da página é `personagens`:

| Coluna | Função |
| --- | --- |
| `id` | Identificador |
| `nome` | Nome do personagem |
| `imagem` | Caminho da foto, por exemplo `/img/personagens/akame.jpg` |
| `created_at` | Data de criação |
| `updated_at` | Data de atualização |

Neste SQL Server em português, as colunas de data da tabela `personagens` usam `datetime2`. Assim o Laravel grava `2026-12-23 03:27:36` sem erro de conversão.

## Consultas de estudo

No SSMS, abra uma nova consulta no banco `Akame`:

```sql
SELECT name
FROM sys.databases
ORDER BY name;

SELECT TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_TYPE = 'BASE TABLE'
ORDER BY TABLE_NAME;

SELECT * FROM migrations;
SELECT * FROM users;
SELECT * FROM sessions;
SELECT id, nome, imagem FROM personagens ORDER BY id;
```

## Conferência antes de mudar dados

Antes de `UPDATE` ou `DELETE`, rode um `SELECT` com o mesmo filtro.

Exemplo:

```sql
-- conferência
SELECT id, name, email
FROM users
WHERE id = 1;

-- só depois, se for o caso
-- UPDATE users SET name = 'Novo nome' WHERE id = 1;
```

Não altere outros bancos desta instância, como `AnandaRodrigues`.

## Relação com o Laravel

O Laravel não cria tabela sozinho ao abrir a página. As tabelas nascem com:

```powershell
C:\xampp\php\php.exe artisan migrate
```

Cada arquivo em `database/migrations` descreve uma mudança no banco.
