<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Padaria do Bairro</title>
  <link rel="stylesheet" href="css/normalize.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <!-- Header -->
  <header class="header">
    <div class="logo">
      <img src="images/logo.jpeg" alt="Logo da Padaria do Bairro">
    </div>

    <!-- Menu hamburger -->
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">
      <span class="menu-icon"></span>
    </button>

    <!-- Menu de navegação -->
    <nav class="menu-nav">
      <ul class="menu">
        <li><a href="#hero">Início</a></li>
        <li><a href="#produtos">Produtos</a></li>
        <li><a href="#depoimentos">Depoimentos</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>

    <!-- Overlay de fundo -->
    <div class="menu-overlay"></div>
  </header>

  <!-- Hero -->
  <section id="hero" class="hero">
    <div class="hero-texto">
      <h1>O sabor do pão quentinho todos os dias</h1>
      <p>Produtos artesanais feitos com amor e fermentação natural.</p>
      <button class="btn-hero">Peça Agora</button>
    </div>
    <picture>
      <source srcset="images/pães artesanais.jpeg" media="(min-width:1024px)">
      <source srcset="images/pães artesanais.jpeg" media="(min-width:600px)">
      <img src="images/pães artesanais.jpeg" alt="Pães artesanais" class="hero-imagem" loading="lazy">
    </picture>
  </section>

  <!-- Produtos -->
  <section id="produtos" class="produtos">
    <h2>Nossos Produtos</h2>
    <div class="cards-produtos">
      <article class="card-produto">
        <img src="images/pão francês.jpg" alt="Pão artesanal" loading="lazy">
        <h3>Pão Francês</h3>
        <p>Tradicional e crocante.</p>
        <button class="btn">Comprar</button>
      </article>
      <article class="card-produto">
        <img src="images/bolo de cenoura.jpeg" alt="Bolo de cenoura" loading="lazy">
        <h3>Bolo de Cenoura</h3>
        <p>Irresistível.</p>
        <button class="btn">Comprar</button>
      </article>
      <article class="card-produto">
        <img src="images/croissant.jpeg" alt="Croissant" loading="lazy">
        <h3>Croissant</h3>
        <p>Folhado e delicioso.</p>
        <button class="btn">Comprar</button>
      </article>
    </div>
  </section>

  <!-- Depoimentos -->
  <section id="depoimentos" class="depoimentos">
    <h2>O que dizem nossos clientes</h2>
    <div class="cards-depoimentos">
      <div class="card">"Pães deliciosos e atendimento impecável!"</div>
      <div class="card">"Melhor croissant da cidade!"</div>
      <div class="card">"Sempre fresquinho e com ótimo preço."</div>
    </div>
  </section>

  <!-- Sidebar -->
  <aside class="sidebar">
    <h3>Promoções do Dia</h3>
    <ul>
      <li>🥐 Croissant R$6,00</li>
      <li>🍞 Pão Francês R$1,00</li>
      <li>☕ Combo Café + Pão de Queijo R$8,00</li>
    </ul>
  </aside>

  <!-- Contato -->
  <section id="contato" class="contato">
    <h2>Fale Conosco</h2>
    <form>
      <label for="nome">Nome</label>
      <input type="text" id="nome" name="nome" placeholder="Seu nome" required>

      <label for="email">E-mail</label>
      <input type="email" id="email" name="email" placeholder="Seu e-mail" required>

      <label for="mensagem">Mensagem</label>
      <textarea id="mensagem" name="mensagem" rows="4" placeholder="Digite sua mensagem"></textarea>

      <button type="submit" class="btn">Enviar</button>
    </form>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="coluna">
      <h4>Endereço</h4>
      <p>Rua dos Sabores, 226 — Jd. Magali - Jacareí/SP</p>
    </div>
    <div class="coluna">
      <h4>Contato</h4>
      <p>📞 (12) 3952-2576</p>
      <p>📧 contato@padariadobairro.com</p>
    </div>
    <div class="coluna">
      <h4>Redes Sociais</h4>
      <p>📸 Instagram | 👍 Facebook</p>
    </div>
  </footer>

  <script src="js/menu.js"></script>
</body>
</html>
