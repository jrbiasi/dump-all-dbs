# bkp-db

Script Node.js para realizar backup de todos os bancos de dados MySQL disponíveis em um servidor local, salvando cada dump em arquivos `.sql` na pasta `backups/`.

## Requisitos

- Node.js
- MySQL/MariaDB instalado e configurado localmente
- Permissão de acesso ao MySQL como root (ou ajuste o usuário no código)
- Ferramenta `mysqldump` disponível no PATH do sistema

## Instalação

1. Clone este repositório ou copie os arquivos para uma pasta local.
2. Instale as dependências:

   ```sh
   yarn install
   ```

## Uso

Execute o script em modo desenvolvimento:

```sh
yarn dev
```

O script irá:

- Conectar ao MySQL local
- Listar todos os bancos de dados (exceto `mysql`, `information_schema` e `performance_schema`)
- Gerar um arquivo `.sql` para cada banco na pasta `backups/`

## Configuração

Se necessário, ajuste as credenciais de conexão no arquivo [index.ts](index.ts):

```ts
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3306,
})
```

## Observações

- Certifique-se de que o usuário do MySQL tenha permissão para acessar todos os bancos e executar o `mysqldump`.
- Os arquivos de backup são salvos em `backups/` (listada no `.gitignore`).
