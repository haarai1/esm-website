// ESM Home Improvements: enquiry form.
// Until ESM's Nexus Trade account exists, ENQUIRY_ENDPOINT stays blank and the form
// hands the enquiry to the phone's messages app as a text to Jack instead.
// At launch, set it to ESM's Nexus Trade enquiry address (task T20), for example
// 'https://trade.nexusalba.com/api/enquiry/<ESM business key>'.
const ENQUIRY_ENDPOINT = '';
const JACK_SMS = '+447475800058';

const form = document.getElementById('enquiry');
const err = document.getElementById('f-err');
const done = document.getElementById('f-done');
const textBox = document.getElementById('f-text');
const smsLink = document.getElementById('f-sms');

function showError(msg, field) {
  err.textContent = msg;
  err.hidden = false;
  if (field) field.focus();
}

function show(panel) {
  form.hidden = true;
  panel.hidden = false;
  panel.focus();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  err.hidden = true;
  const data = Object.fromEntries(new FormData(form));
  for (const k of Object.keys(data)) data[k] = String(data[k]).trim();

  if (data.website) { show(done); return; } // spam trap filled: pretend it worked

  const labels = { name: 'your name', phone: 'a phone number', area: 'your town or postcode', service: 'what the job is', message: 'a few words about the job' };
  for (const k of ['name', 'phone', 'area', 'service', 'message']) {
    if (!data[k]) return showError(`Please add ${labels[k]}.`, form.elements[k]);
  }
  if (data.phone.replace(/\D/g, '').length < 10) return showError('Please check the phone number.', form.elements.phone);
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return showError('Please check the email address, or leave it blank.', form.elements.email);

  const payload = { name: data.name, phone: data.phone, email: data.email, area: data.area, service: data.service, message: data.message, website: '' };

  if (!ENQUIRY_ENDPOINT) {
    const body = `New enquiry from the website\n${payload.name}, ${payload.phone}${payload.email ? ', ' + payload.email : ''}\n${payload.area}\n${payload.service}: ${payload.message}`;
    smsLink.href = `sms:${JACK_SMS}?&body=${encodeURIComponent(body)}`;
    show(textBox);
    return;
  }

  const button = form.querySelector('button[type=submit]');
  button.disabled = true;
  button.textContent = 'Sending…';
  try {
    const res = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(String(res.status));
    show(done);
  } catch {
    button.disabled = false;
    button.textContent = 'Send enquiry';
    showError("Sorry, that didn't send. Please try again, or call or text 07475 800058.");
  }
});
