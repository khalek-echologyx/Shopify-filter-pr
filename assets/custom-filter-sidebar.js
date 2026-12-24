class CustomFilterSidebar {
  /** @param {HTMLElement} sidebar */
  constructor(sidebar) {
    this.sidebar = sidebar;
    this.panel = /** @type {HTMLElement | null} */ (sidebar.querySelector('.custom-filter-sidebar__panel'));
    this.openButtons = /** @type {NodeListOf<HTMLElement>} */ (
      document.querySelectorAll('[data-custom-filter-open]')
    );
    this.closeButtons = /** @type {NodeListOf<HTMLElement>} */ (sidebar.querySelectorAll('[data-custom-filter-close]'));
    this.lastFocusedElement = null;

    this.openButtons.forEach((button) => {
      button.addEventListener('click', () => this.open(button));
    });
    this.closeButtons.forEach((button) => {
      button.addEventListener('click', () => this.close());
    });
    sidebar.addEventListener('change', (/** @type {Event} */ event) => {
      const target = /** @type {HTMLElement | null} */ (event.target);
      const input = target?.closest('input');
      const form = /** @type {HTMLFormElement | null} */ (input?.closest('.custom-filter-sidebar__form'));

      if (form) form.submit();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.sidebar.getAttribute('aria-hidden') === 'false') {
        this.close();
      }
    });
  }

  /** @param {HTMLElement} trigger */
  open(trigger) {
    this.lastFocusedElement = trigger;
    this.sidebar.setAttribute('aria-hidden', 'false');
    this.openButtons.forEach((button) => button.setAttribute('aria-expanded', 'true'));
    document.documentElement.style.overflow = 'hidden';
    this.panel?.querySelector('button')?.focus();
  }

  close() {
    this.sidebar.setAttribute('aria-hidden', 'true');
    this.openButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
    document.documentElement.style.overflow = '';
    this.lastFocusedElement?.focus();
  }
}

/** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('[data-custom-filter-sidebar]')).forEach((sidebar) => {
  new CustomFilterSidebar(sidebar);
});
