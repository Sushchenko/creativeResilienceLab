// Send the contact form without leaving the page. Without JavaScript the form still posts normally.
{
  const form = document.querySelector('.contact form');
  const status = form.querySelector('.status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    button.disabled = true;
    status.className = 'status';
    status.textContent = form.dataset.sending;
    let ok = false;
    try {
      ok = (await fetch(form.action, { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } })).ok;
    } catch {}
    if (ok) form.reset();
    else status.classList.add('error');
    status.textContent = ok ? form.dataset.sent : form.dataset.failed;
    button.disabled = false;
  });
}
