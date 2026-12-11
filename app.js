const form = document.querySelector('#capture-form');
const phone = document.querySelector('#phone');
const status = document.querySelector('#form-status');
const submitButton = form.querySelector('button[type="submit"]');
const TALKIFY_WEBHOOK = 'https://app.usetalkify.com.br/webhooks/api-leads?workspace_id=1dbda7cc-c2d7-429e-ac39-8bf4724b47a6';
const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];

const query = new URLSearchParams(window.location.search);
ATTRIBUTION_KEYS.forEach(key => {
  const value = query.get(key);
  if (value) sessionStorage.setItem(key, value);
});

phone.addEventListener('input', () => {
  const digits = phone.value.replace(/\D/g, '').slice(0, 11);
  phone.value = digits.length > 6
    ? '(' + digits.slice(0, 2) + ') ' + digits.slice(2, digits.length - 4) + '-' + digits.slice(-4)
    : digits.length > 2 ? '(' + digits.slice(0, 2) + ') ' + digits.slice(2) : digits;
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando inscrição...';
  status.hidden = true;

  const attribution = Object.fromEntries(
    ATTRIBUTION_KEYS.map(key => [key, sessionStorage.getItem(key) || ''])
  );
  const payload = {
    name: form.querySelector('[data-field="name"]').value.trim(),
    email: form.querySelector('[data-field="email"]').value.trim(),
    phone: phone.value.trim(),
    whatsapp: phone.value.trim(),
    consent: form.querySelector('[data-field="consent"]').checked,
    source: 'KoreOS Masterclass',
    page_url: window.location.href,
    ...attribution
  };

  try {
    const response = await fetch(TALKIFY_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('Talkify returned ' + response.status);
    window.location.assign('/obrigado/');
  } catch (error) {
    console.error('Erro ao enviar inscrição para a Talkify:', error);
    status.textContent = 'Não foi possível concluir sua inscrição agora. Tente novamente em instantes.';
    status.hidden = false;
    submitButton.disabled = false;
    submitButton.textContent = 'Quero receber meu convite';
  }
});
