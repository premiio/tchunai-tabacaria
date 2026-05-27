# Manual de Customização e Manutenção - Tchunai Tabacaria

Bem-vindo ao manual do desenvolvedor do site da **Tchunai Tabacaria**! Este documento foi estruturado especificamente para ajudar você nos seus estudos de front-end, explicando de forma didática o funcionamento do site e como fazer alterações comuns sozinho.

---

## 📂 Estrutura de Arquivos do Projeto

O projeto é construído em front-end puro (HTML5, CSS3 e JS Vanilla):
1. **`index.html`**: Contém a estrutura do site, abas, carrossel e o rodapé.
2. **`style.css`**: Define todas as cores (variáveis CSS), fontes, responsividade (mobile/desktop) e efeitos visuais.
3. **`app.js`**: Funciona como o "motor" do site. Nele estão cadastrados os produtos, a lógica do carrinho, filtros de categorias e a integração do WhatsApp.
4. **`assets/`**: Pasta contendo as imagens do banner, produtos e feed do Instagram.

---

## 🛒 1. Como Adicionar ou Alterar Produtos

Para evitar ter que cadastrar produtos direto no HTML, o site utiliza um **"Banco de Dados" fictício** (um Array de objetos em JavaScript) no topo do arquivo `app.js`.

### Onde alterar?
Abra o arquivo `app.js` e localize a lista `const products = [ ... ]` no início do arquivo.

### Como adicionar um novo produto?
Basta adicionar um novo bloco `{ ... }` no final da lista, separando por vírgula. Exemplo de estrutura:

```javascript
const products = [
    // ... produtos existentes ...
    {
        id: 9, // O ID deve ser único (incremental: 9, 10, 11, etc.)
        name: "Nome do Seu Produto",
        description: "Descrição detalhada do item para o cliente ler.",
        priceOriginal: 45.00, // Preço riscado de "De R$ 45,00"
        pricePromo: 34.90,    // Preço de venda "Por R$ 34,90"
        image: "assets/seu-produto.png", // Caminho da imagem na pasta assets
        category: "sedas", // Categoria para o filtro (sedas, isqueiros, dichavadores ou acessorios)
        promo: false // Se for true, o produto aparece AUTOMATICAMENTE na seção "PROMOÇÕES" no topo
    }
];
```

> [!TIP]
> Se você definir `promo: true`, o produto ganhará um selo dourado "PROMO" e aparecerá tanto na seção de ofertas do topo quanto na vitrine geral. Se for `false`, aparecerá apenas na vitrine geral.

---

## 🏷️ 2. Como Criar uma Nova Categoria

Se você quiser vender uma nova categoria de produto (por exemplo, *"Carvão"* ou *"Bong"*), siga estes três passos:

### Passo A: Criar a categoria no HTML
No arquivo `index.html`, vá até a seção `#categorias` e adicione um novo botão de filtro, definindo o atributo `data-category`:
```html
<div class="category-filters">
    <button class="filter-btn active" data-category="todos">Todos</button>
    <button class="filter-btn" data-category="sedas">Sedas</button>
    ...
    <button class="filter-btn" data-category="carvao">Carvão</button> <!-- Nova Categoria -->
</div>
```

### Passo B: Adicionar produtos com essa nova categoria no JS
No arquivo `app.js`, crie ou edite um produto e altere o atributo `category` para bater exatamente com o `data-category` criado no HTML:
```javascript
{
    id: 10,
    name: "Carvão de Coco Premium",
    ...
    category: "carvao", // Deve ser igual ao data-category do HTML
    promo: false
}
```

---

## 💬 3. Como Atualizar os Dados de Contato e WhatsApp

Toda a finalização do pedido é feita enviando a lista de produtos formatada para o WhatsApp do seu pai.

### Mudar número do WhatsApp
No arquivo `app.js`, logo após a lista de produtos, encontre esta linha e substitua o número:
```javascript
const WHATSAPP_NUMBER = "5537999510966";
```
*Use sempre o formato internacional:* `55` (Brasil) + `DDD` (2 dígitos) + `Número` (sem traços, parênteses ou espaços).

### Mudar Endereço ou Telefone visíveis no Rodapé
No arquivo `index.html`, vá até a tag `<footer>` e altere os textos dentro do bloco `<div class="footer-contacts">`:
```html
<div class="footer-contacts">
    <p><i data-lucide="map-pin"></i> Seu Novo Endereço aqui</p>
    <p><i data-lucide="phone"></i> Seu Novo Telefone aqui</p>
</div>
```

---

## 🎨 4. Como Alterar as Cores do Site (Identidade Visual)

O design rústico e sofisticado foi construído usando **Variáveis CSS** (custom properties). Isso permite mudar as cores de todo o site alterando apenas uma linha!

No topo do arquivo `style.css`, localize o bloco `:root`:
```css
:root {
    /* Cores Principais */
    --bg-parchment: #EFE3CE;       /* Bege Claro (Fundo pergaminho) */
    --color-chocolate: #3D1E0B;    /* Marrom Escuro (Contraste e textos) */
    --color-gold: #D9A65D;         /* Dourado (Destaques e botões CTA) */
    --color-tobacco: #A66D3F;      /* Marrom Médio (Bordas e detalhes) */
    ...
}
```
Basta alterar os códigos hexadecimais (`#EFE3CE`, etc.) por outras cores para mudar o tema visual do site instantaneamente.

---

## ⚙️ 5. Como Funciona a Lógica de Carregamento ("Carregar Mais")

No arquivo `app.js`, controlamos o número de produtos exibidos através destas variáveis de estado:
* `visibleProductsLimit`: Define quantos produtos aparecem na tela (inicialmente `4`).
* Ao clicar no botão **"Carregar Mais"**, incrementamos essa variável em mais `4` itens e chamamos `renderProducts()` novamente.
* Ao clicar em um filtro de categoria, resetamos `visibleProductsLimit = 4` para que o cliente veja apenas o topo da nova categoria escolhida.
