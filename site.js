// ESM Home Improvements: enquiry form.
// ENQUIRY_ENDPOINT is ESM's own address in Nexus Trade (docs/WEBSITE-FORM.md in haarai1/nexus-trade says where to get
// it). While it's blank, the form only hands the enquiry to the phone's messages app, as a text to Jack.
const ENQUIRY_ENDPOINT = 'https://trade.nexusalba.com/api/enquiry/pXqdEkXPQKGLImCt8NaTNw';
// While Jack isn't using Nexus Trade yet, nobody reads the enquiries there. So keep this true: each enquiry is saved in
// Nexus Trade and the customer is still asked to text it to Jack. Set it to false on the day Jack starts.
const TEXT_JACK_TOO = true;
// Nexus Alba's test link: the website's address with ?test on the end. The form then sends only to Nexus Alba's own test
// account, never to ESM's, and never offers the text to Jack. Real visitors' enquiries never go to the test account.
const TEST_ENDPOINT = '';
const TESTING = new URLSearchParams(location.search).has('test');
const JACK_SMS = '+447475800058';

const form = document.getElementById('enquiry');
const err = document.getElementById('f-err');
const done = document.getElementById('f-done');
const textBox = document.getElementById('f-text');
const smsLink = document.getElementById('f-sms');

if (TESTING) {
  const note = document.createElement('p');
  note.id = 'f-test';
  note.innerHTML = '<strong>Test form.</strong> This goes to the Nexus Alba test account, not to ESM. For a real enquiry, <a href="/#quote">use the normal form</a>.';
  form.prepend(note);
}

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

  const body = `New enquiry from the website\n${payload.name}, ${payload.phone}${payload.email ? ', ' + payload.email : ''}\n${payload.area}\n${payload.service}: ${payload.message}`;
  smsLink.href = `sms:${JACK_SMS}?&body=${encodeURIComponent(body)}`;

  const send = () => fetch(TESTING ? TEST_ENDPOINT : ENQUIRY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true, // still goes if the customer moves on to their messages app
  });

  if (TESTING && !TEST_ENDPOINT) return showError("The test form isn't set up yet, so nothing was sent.");

  if (!TESTING && (!ENQUIRY_ENDPOINT || TEXT_JACK_TOO)) {
    if (ENQUIRY_ENDPOINT) send().catch(() => {}); // the text to Jack is what counts for now
    show(textBox);
    return;
  }

  const button = form.querySelector('button[type=submit]');
  button.disabled = true;
  button.textContent = 'Sending…';
  try {
    const res = await send();
    if (res.ok) { show(done); return; }
    const answer = await res.json().catch(() => ({}));
    // Something the customer can put right: tell them what. Anything else: offer the text instead, so it isn't lost.
    if (answer.status === 'invalid' && answer.message) showError(answer.message);
    else if (TESTING) showError(`Test not sent. ${answer.message || ''}`);
    else show(textBox);
  } catch {
    if (TESTING) showError("Test not sent: couldn't reach Nexus Trade.");
    else show(textBox);
  } finally {
    button.disabled = false;
    button.textContent = 'Send enquiry';
  }
});
