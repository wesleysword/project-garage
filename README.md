# GARAG-E

### *Sua plataforma moderna para venda e desapego de itens usados.*

## 📑 Sobre o Projeto

**GARAG-E** é um protótipo de front-end funcional para um site de classificados e venda de garagem online. O projeto foi concebido para ser uma plataforma onde os usuários podem anunciar itens que não usam mais, permitindo que outras pessoas os comprem, retirem de graça ou até mesmo cobrem por um descarte consciente. O design foca em uma experiência de usuário moderna, layout responsivo e funcionalidades dinâmicas construídas com JavaScript puro.

## ✨ Funcionalidades Principais

O projeto, apesar de ser um protótipo de front-end, conta com uma vasta gama de funcionalidades simuladas:

  * **Design Responsivo:** Interface totalmente adaptável para desktops, tablets e celulares.
  * **Tema Escuro Customizado:** Uma paleta de cores moderna e consistente aplicada em todo o site.
  * **Renderização Dinâmica de Produtos:** Os itens são carregados a partir de um objeto JavaScript, simulando o consumo de uma API.
  * **Sistema de Filtros Completo:**
      * Busca por nome do produto.
      * Filtros de localização (Estado, Cidade e Bairro).
  * **Carrossel de "Hot Search":** Destaque para as categorias mais populares na página inicial.
  * **Paginação:** A lista de produtos é paginada para uma navegação mais fluida.
  * **Página de Detalhes do Produto:**
      * Visualização detalhada do item.
      * Sistema de propostas com 3 opções (comprar, retirar de graça, cobrar pela retirada).
      * Seção de Perguntas e Respostas.
  * **Contador Regressivo:** Cada anúncio possui um contador fictício que simula o tempo de encerramento da oferta, criando um senso de urgência.
  * **UI de Autenticação:** Páginas visualmente prontas para Login e Cadastro.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído do zero utilizando tecnologias web fundamentais, sem o uso de frameworks complexos de front-end.

  * **HTML5:** Para a estruturação semântica do conteúdo.
  * **CSS3:** Para estilização, layout (Flexbox) e responsividade.
  * **Bootstrap 5.3:** Utilizado como base para o sistema de grid, componentes (Navbar, Cards, Carrossel, Acordeão) e utilitários.
  * **JavaScript (ES6+):** Utilizado para toda a lógica dinâmica, incluindo renderização, filtros, paginação e o contador regressivo.

## 📁 Estrutura do Projeto

O projeto está organizado da seguinte forma para facilitar a manutenção:

```
GARAG-E/
├── css/
│   ├── _base.css         # Estilos globais (body, fontes, variáveis)
│   ├── _components.css   # Estilos para componentes (botões, cards, navbar)
│   ├── _layout.css       # Estilos de layout (footer, containers de página)
│   └── main.css          # Arquivo principal que importa os outros
├── images/
│   ├── logo.png          # Logo principal do site
│   └── ...               # Imagens de fundo e para o carrossel
├── js/
│   ├── script.js         # Lógica principal da página inicial (produtos, filtros, etc.)
│   └── produto.js        # Lógica da página de detalhes do produto
├── index.html
├── login.html
└── produto.html
```

## 🚀 Como Executar Localmente

Para visualizar o projeto em sua máquina, siga os passos:

1.  Baixe ou clone todos os arquivos deste repositório.
2.  Certifique-se de que todas as pastas (`css`, `js`, `images`) e arquivos (`.html`) estejam no mesmo diretório.
3.  Abra o arquivo `index.html` em qualquer navegador de internet moderno (Chrome, Firefox, Edge, etc.).

## 🔮 Próximos Passos (Melhorias Futuras)

Este protótipo é uma excelente base para uma aplicação completa. Algumas funcionalidades que podem ser adicionadas no futuro são:

  * **Integração com Back-end:** Conectar o front-end a um servidor e banco de dados para tornar o cadastro, login e anúncios funcionais.
  * **Página de Perfil de Usuário:** Onde o usuário pode gerenciar seus anúncios, ver suas propostas e editar suas informações.
  * **Sistema de Favoritos:** Permitir que os usuários salvem anúncios para ver mais tarde.
  * **Sistema de Avaliações:** Implementar um sistema de estrelas para que usuários possam avaliar uns aos outros.
