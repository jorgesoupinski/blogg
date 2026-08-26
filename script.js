class UltraThemeToggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.init();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        .segmented-control {
          display: inline-flex;
          align-items: center;
          background: var(--bg-surface, #1e293b);
          border: 1px solid var(--border-color, #334155);
          padding: 3px;
          border-radius: 999px;
          gap: 2px;
        }
        button {
          background: transparent;
          border: 0;
          color: var(--text-muted, #94a3b8);
          padding: 6px 10px;
          border-radius: 999px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 500;
          transition: color 0.15s ease, background-color 0.15s ease;
          outline: none;
        }
        button:focus-visible {
          box-shadow: 0 0 0 2px var(--brand-color, #3b82f6);
        }
        button[aria-checked="true"] {
          background: var(--bg-main, #0f172a);
          color: var(--text-main, #f8fafc);
          box-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }
        svg {
          width: 14px;
          height: 14px;
          fill: currentColor;
        }
      </style>
      <div class="segmented-control" role="radiogroup" aria-label="Seletor de Tema">
        <button data-value="light" role="radio" aria-checked="false" aria-label="Tema Claro">
          <svg viewBox="0 0 24 24"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1z"/></svg>
          Claro
        </button>
        <button data-value="dark" role="radio" aria-checked="false" aria-label="Tema Escuro">
          <svg viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 4.97 0 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>
          Escuro
        </button>
        <button data-value="system" role="radio" aria-checked="false" aria-label="Tema do Sistema">
          <svg viewBox="0 0 24 24"><path d="M20 3H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h6l-2 3v1h8v-1l-2-3h6c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H4V5h16v10z"/></svg>
          Auto
        </button>
      </div>
    `;
  }

  init() {
    this.buttons = Array.from(this.shadowRoot.querySelectorAll('button'));
    const saved = localStorage.getItem('theme-pref') || 'system';
    this.applyTheme(saved, false);

    this.buttons.forEach((btn, index) => {
      btn.addEventListener('click', (e) => this.handleSelect(btn.dataset.value, e));
      btn.addEventListener('keydown', (e) => this.handleKeyDown(e, index));
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (!localStorage.getItem('theme-pref')) this.applyTheme('system', false);
    });
  }

  handleKeyDown(e, index) {
    let newIndex = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') newIndex = (index + 1) % this.buttons.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') newIndex = (index - 1 + this.buttons.length) % this.buttons.length;

    if (newIndex !== index) {
      this.buttons[newIndex].focus();
      this.handleSelect(this.buttons[newIndex].dataset.value, e);
    }
  }

  handleSelect(value, event) {
    if (value === 'system') {
      localStorage.removeItem('theme-pref');
    } else {
      localStorage.setItem('theme-pref', value);
    }
    this.applyTheme(value, true, event);
  }

  applyTheme(pref, animate = false, event = null) {
    const isDarkSystem = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = pref === 'system' ? (isDarkSystem ? 'dark' : 'light') : pref;

    const update = () => {
      document.documentElement.setAttribute('data-theme', resolved);
      this.buttons.forEach(btn => {
        const active = btn.dataset.value === pref;
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
        btn.tabIndex = active ? 0 : -1;
      });
    };

    // Efeito Visual Circular de Revelação de Tema (View Transitions API + Clip Path)
    if (animate && document.startViewTransition && event) {
      const x = event.clientX ?? window.innerWidth / 2;
      const y = event.clientY ?? window.innerHeight / 2;
      const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      const transition = document.startViewTransition(update);
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
          { duration: 400, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
        );
      });
    } else {
      update();
    }
  }
}

customElements.define('ultra-theme-toggle', UltraThemeToggle);
