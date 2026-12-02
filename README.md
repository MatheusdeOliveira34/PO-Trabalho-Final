# Sistema de Controle de Estoque

API em NestJS + Prisma (PostgreSQL) com os módulos de **Categorias**, **Produtos** e **Movimentações**, e frontend em React.

## Como executar

```bash
# banco de dados
docker compose up -d

# backend
cd backend
npm install
# criar o arquivo .env com DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET e PORT
npx prisma migrate reset --force   # cria as tabelas e roda o seed
npm run start:dev
```

## Rotas implementadas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/produtos` | Lista os produtos ordenados por nome, com a categoria |
| GET | `/produtos/:id` | Busca um produto com a categoria (404 se não existir, 400 se o id não for numérico) |
| POST | `/produtos` | Cadastra um produto (400 em dados inválidos, 404 se a categoria não existir) |
| DELETE | `/produtos/:id` | Remove um produto (404 se não existir, 409 se possuir movimentações) |
| GET | `/movimentacoes` | Lista as movimentações da mais recente para a mais antiga, com o produto e a categoria |
| POST | `/movimentacoes` | Registra uma entrada ou saída e atualiza o estoque na mesma transação (400 em dados inválidos ou estoque insuficiente, 404 se o produto não existir) |

## Prints da execução

As requisições abaixo foram executadas em sequência sobre os dados iniciais do seed
(Refrigerante 2L: 20 un., Bebidas; Detergente: 5 un., Limpeza).

### Produtos

**GET /produtos**: lista com a categoria de cada produto

![GET /produtos](docs/prints/01-produtos-listar.png)

**GET /produtos/:id**

![GET /produtos/1](docs/prints/02-produtos-buscar-um.png)

**POST /produtos**: cadastro do "Suco de Uva"

![POST /produtos](docs/prints/03-produtos-criar.png)

**Erro 404**: cadastro com categoria inexistente

![POST /produtos categoria 999](docs/prints/04-produtos-erro-categoria-inexistente.png)

**Erro 400**: cadastro sem preço

![POST /produtos sem preço](docs/prints/05-produtos-erro-sem-preco.png)

**Erro 400**: campo extra não permitido

![POST /produtos campo extra](docs/prints/06-produtos-erro-campo-extra.png)

**Erro 404**: produto inexistente

![GET /produtos/999](docs/prints/07-produtos-erro-404.png)

**Erro 400**: id não numérico

![GET /produtos/abc](docs/prints/08-produtos-erro-id-invalido.png)

**Erro 409**: remover produto que possui movimentações

![DELETE /produtos/2](docs/prints/17-produtos-erro-remover-com-movimentacoes.png)

**DELETE /produtos/:id**: remoção do "Suco de Uva" (sem movimentações)

![DELETE /produtos/3](docs/prints/18-produtos-remover.png)

### Movimentações

**POST /movimentacoes**: entrada de 10 Detergentes (estoque passa de 5 para 15)

![POST /movimentacoes entrada](docs/prints/09-movimentacoes-entrada.png)

**POST /movimentacoes**: saída de 3 Refrigerantes (estoque passa de 20 para 17)

![POST /movimentacoes saída](docs/prints/10-movimentacoes-saida.png)

**Erro 400**: saída maior que o estoque

![POST /movimentacoes estoque insuficiente](docs/prints/11-movimentacoes-erro-estoque-insuficiente.png)

**Erro 400**: tipo inválido

![POST /movimentacoes tipo TROCA](docs/prints/12-movimentacoes-erro-tipo-invalido.png)

**Erro 400**: quantidade zero

![POST /movimentacoes quantidade 0](docs/prints/13-movimentacoes-erro-quantidade-zero.png)

**Erro 404**: produto inexistente

![POST /movimentacoes produto 999](docs/prints/14-movimentacoes-erro-produto-inexistente.png)

**GET /movimentacoes**: histórico da mais recente para a mais antiga (a saída recusada não aparece)

![GET /movimentacoes](docs/prints/15-movimentacoes-listar.png)

**GET /produtos** após as movimentações: Detergente com 15 e Refrigerante 2L com 17

![GET /produtos depois](docs/prints/16-produtos-listar-apos-movimentacoes.png)
