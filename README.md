# Luxe Joias — React + Vite + Tailwind CSS

## Requisitos
- Node.js instalado (versão LTS recomendada)
- VS Code (opcional)

## Instalar e executar
Abra o terminal dentro da pasta do projeto e execute:

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Gerar versão de produção
```bash
npm run build
npm run preview
```
A pasta `dist` será criada com os arquivos prontos para hospedagem.

## Personalizar WhatsApp
Abra `src/App.jsx` e altere:

```js
const WHATSAPP_NUMBER = '5500000000000'
```

Use o número com código do Brasil, DDD e número, sem `+`, espaços ou traços.
Exemplo fictício: `5511999999999`.

## Personalizar produtos
Edite `src/data/products.js`. Cada produto tem:
- `id`: identificador único
- `name`: nome
- `category`: Anéis, Colares, Brincos ou Pulseiras
- `price`: preço em reais
- `image`: URL da foto
- `description`: descrição
- `oldPrice` e `badge`: opcionais

## Observações
- O carrinho salva os itens no navegador usando localStorage.
- O fechamento do pedido abre o WhatsApp com o resumo do carrinho.
- Não há painel administrativo, banco de dados ou integração de pagamento nesta versão.
- As imagens são carregadas de URLs externas do Unsplash; substitua pelas fotos reais da loja antes de publicar.
