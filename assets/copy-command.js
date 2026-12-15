const button = document.querySelector('[data-copy]');

if (navigator.clipboard?.writeText) {
  const command = document.getElementById(button.dataset.copy);
  const status = document.querySelector('.copy-status');

  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(command.textContent);
      status.textContent = 'Commands copied.';
    } catch {
      status.textContent = 'Clipboard unavailable. Select the commands to copy them.';
    }
  });
}
