// "Set up a meeting" form on the Home page.
// Nothing is stored or sent from here: it opens a filled-in Google Calendar
// invite or email, and the visitor presses send.
(() => {
  const EMAIL = 'ramukul7@gmail.com';
  const form = document.getElementById('meet');
  const toggle = document.getElementById('meet-toggle');
  const ist = document.getElementById('meet-ist');
  const start = form.elements.start;
  const hint = ist.textContent;

  const show = (date, timeZone) => date.toLocaleString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true, timeZone,
  });

  toggle.addEventListener('click', () => {
    form.hidden = !form.hidden;
    toggle.setAttribute('aria-expanded', String(!form.hidden));
    if (!form.hidden) form.elements.name.focus();
  });

  // Show the chosen time in India, and refuse times that have passed.
  const check = () => {
    const date = new Date(start.value);
    const valid = !isNaN(date);
    ist.textContent = valid ? `For me in India, that's ${show(date, 'Asia/Kolkata')}.` : hint;
    start.setCustomValidity(valid && date <= new Date() ? 'Please pick a time in the future.' : '');
  };
  start.addEventListener('input', check);
  // Runs before the browser validates, in case the form sat open for a while.
  form.querySelectorAll('button').forEach(b => b.addEventListener('click', check));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const topic = form.elements.topic.value.trim();
    const minutes = Number(form.elements.minutes.value);
    const from = new Date(start.value);
    const to = new Date(from.getTime() + minutes * 60000);

    if (event.submitter?.value === 'email') {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const body = [
        'Hi Mukul,', '',
        `I'd like to set up a ${minutes}-minute meeting about: ${topic}`, '',
        `India time: ${show(from, 'Asia/Kolkata')}`,
        `My time: ${show(from)} (${zone})`, '',
        'Does that work for you?', '', name,
      ].join('\r\n');
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Meeting request: ${topic}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    const utc = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
    const url = new URL('https://calendar.google.com/calendar/render');
    url.search = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${name} / Mukul: ${topic}`,
      dates: `${utc(from)}/${utc(to)}`,
      details: `Requested by ${name} from Mukul's website.`,
      add: EMAIL,
    });
    window.open(url, '_blank', 'noopener');
  });
})();
