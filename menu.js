// Language menu: close it with Escape or a click elsewhere.
{
  const menu = document.querySelector('.lang');
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !menu.open) return;
    const inside = menu.contains(document.activeElement);
    menu.open = false;
    if (inside) menu.querySelector('summary').focus();
  });
  addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
}
