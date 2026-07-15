export function mostrarMensaje(texto, tipo='exito') {
  const box = document.getElementById('mensajeSistema');
  if (!box) return;
  box.textContent = texto;
  box.className = `mensaje-sistema ${tipo}`;
  box.style.display = 'block';
  setTimeout(() => { box.style.display = 'none'; }, 5000);
}
