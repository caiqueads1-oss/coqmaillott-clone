# Loja de camisas — template standalone

Loja estática 100% self-contained, hospedada no Vercel. **Nenhum vínculo com domínios externos** — todos os assets são locais.

## Estrutura

```
index.html          Home (hero + grade de produtos)
product.html        Página de produto (?id=p1)
cart.html           Carrinho (localStorage)
assets/style.css    Estilos
assets/store.js     >>> CONFIG da marca + lista de PRODUTOS + carrinho
assets/img/         Logo, banner e fotos (placeholders .svg)
```

## Como personalizar

### 1. Marca
Abra `assets/store.js` e edite o objeto `CONFIG` no topo:
- `brand` — nome da loja
- `tagline`, `currency`, `currencyBefore`
- `whatsapp` — número para o botão "Finalizar compra" (ex: `"5511999999999"`)

### 2. Logo e banner
Substitua os arquivos (mantendo o nome, ou trocando o caminho nos HTML/CSS):
- `assets/img/logo.svg` → sua logo
- `assets/img/hero.svg` → seu banner (referenciado em `index.html`)

### 3. Produtos e fotos
No `assets/store.js`, edite o array `PRODUCTS`. Para cada produto:
- `name`, `category`, `price`, `badge`, `sizes`, `description`
- `image` / `images` → caminho das **suas** fotos, ex: `"assets/img/products/minha-foto.jpg"`

Basta jogar suas imagens em `assets/img/products/` e apontar o caminho.

> As imagens de produto devem ser suas ou licenciadas pelo seu fornecedor.

## Deploy

```
vercel deploy --prod
```

Como é site estático, o deploy é imediato — sem build.
