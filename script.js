const html = document.documentElement;
const themeBtn = document.getElementById('theme-btn');

// 1. Gestão de Temas com LocalStorage
const savedTheme = localStorage.getItem('theme') || 
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeBtn.textContent = theme === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro';
}

applyTheme(savedTheme);
themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// 2. Botão de Copiar Código
document.querySelectorAll('.copy-btn').forEach(button => {
  button.addEventListener('click', () => {
    const code = button.nextElementSibling.innerText;
    navigator.clipboard.writeText(code).then(() => {
      button.textContent = 'Copiado!';
      setTimeout(() => button.textContent = 'Copiar', 2000);
    });
  });
});

// 3. Filtro Interativo por Categoria
function filterPosts(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  document.querySelectorAll('.post').forEach(post => {
    if (category === 'all' || post.dataset.category === category) {
      post.style.display = 'flex';
    } else {
      post.style.display = 'none';
    }
  });
}
