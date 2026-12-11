const form = document.querySelector('#capture-form');
const phone = document.querySelector('#phone');

phone.addEventListener('input', () => {
  const digits = phone.value.replace(/\D/g, '').slice(0, 11);
  phone.value = digits.length > 6
    ? '(' + digits.slice(0, 2) + ') ' + digits.slice(2, digits.length - 4) + '-' + digits.slice(-4)
    : digits.length > 2 ? '(' + digits.slice(0, 2) + ') ' + digits.slice(2) : digits;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  // Integração com o Talkify será configurada posteriormente.
  // Nenhum dado pessoal é salvo ou enviado nesta versão.
  // Ao conectar o Talkify, redirecione somente após confirmar o cadastro.
  window.location.assign(new URL('./obrigado/', window.location.href));
});
