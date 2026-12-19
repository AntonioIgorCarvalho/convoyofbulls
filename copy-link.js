/* "Copy link" buttons: copy the address of the link right before the button. */
document.addEventListener('click', async (e) => {
  const button = e.target.closest('.copy');
  if (!button || button.dataset.busy) return;
  const url = button.previousElementSibling.href;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    prompt(button.textContent.trim(), url); // clipboard blocked: let the visitor copy by hand
    return;
  }
  const label = button.innerHTML;
  button.dataset.busy = '1';
  button.style.minWidth = `${button.offsetWidth}px`; // keep the layout still
  button.textContent = button.dataset.copied;
  setTimeout(() => {
    button.innerHTML = label;
    button.style.minWidth = '';
    delete button.dataset.busy;
  }, 2000);
});
