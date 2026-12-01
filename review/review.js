document.querySelectorAll('[data-reset]').forEach(button => {
  button.addEventListener('click', () => {
    const variant = button.dataset.reset;
    const prefix = `agents-discovery-20261117-${variant}`;
    [localStorage, sessionStorage].forEach(storage => {
      Object.keys(storage).filter(key => key.startsWith(prefix)).forEach(key => storage.removeItem(key));
    });
    window.open(variant === 'home' ? '/picsart-agents-home/home/' : '/picsart-agents-home/marketplace/', '_blank', 'noopener');
  });
});
