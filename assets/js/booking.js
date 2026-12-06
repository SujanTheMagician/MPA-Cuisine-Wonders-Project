/* Table booking: inline validation, confirmation panel, localStorage record. */
'use strict';

(function () {
  const form = document.getElementById('booking-form');
  const panel = document.getElementById('booking-confirm');
  const details = document.getElementById('confirm-details');
  const status = document.getElementById('booking-status');
  const again = document.getElementById('booking-again');
  const dateInput = document.getElementById('bk-date');
  if (!form) return;

  const fields = {
    name: { input: document.getElementById('bk-name'), error: document.getElementById('err-name') },
    phone: { input: document.getElementById('bk-phone'), error: document.getElementById('err-phone') },
    date: { input: dateInput, error: document.getElementById('err-date') },
    time: { input: document.getElementById('bk-time'), error: document.getElementById('err-time') },
    size: { input: document.getElementById('bk-size'), error: document.getElementById('err-size') }
  };

  function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function addDaysISO(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  dateInput.min = todayISO();
  dateInput.max = addDaysISO(90);

  const rules = {
    name: function (value) {
      if (!value.trim()) return 'Please tell us your name.';
      if (value.trim().length < 2) return 'That name looks too short.';
      return '';
    },
    phone: function (value) {
      const digits = value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
      if (!value.trim()) return 'We need a phone number to hold the table.';
      if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a 10-digit Indian mobile number.';
      return '';
    },
    date: function (value) {
      if (!value) return 'Pick a date.';
      if (value < todayISO()) return 'That date has passed.';
      if (value > addDaysISO(90)) return 'We only take bookings 90 days ahead.';
      return '';
    },
    time: function (value) {
      if (!value) return 'Choose a time slot.';
      return '';
    },
    size: function (value) {
      const n = Number(value);
      if (!n || n < 1 || n > 8) return 'For more than eight people, please call us.';
      return '';
    }
  };

  function validateField(key) {
    const field = fields[key];
    const message = rules[key](field.input.value);
    field.error.textContent = message;
    field.input.closest('.field').classList.toggle('has-error', Boolean(message));
    field.input.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener('blur', function () { validateField(key); });
    fields[key].input.addEventListener('input', function () {
      if (fields[key].input.closest('.field').classList.contains('has-error')) validateField(key);
    });
  });

  function prettyDate(value) {
    const parsed = new Date(value + 'T00:00:00');
    return parsed.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function showConfirmation(booking) {
    const rows = [
      ['Reference', booking.reference],
      ['Name', booking.name],
      ['Phone', booking.phone],
      ['Date', prettyDate(booking.date)],
      ['Time', booking.time],
      ['Party', booking.size + (Number(booking.size) === 1 ? ' person' : ' people')]
    ];

    if (booking.notes) rows.push(['Notes', booking.notes]);

    details.replaceChildren();
    rows.forEach(function (row) {
      const wrap = document.createElement('div');
      const term = document.createElement('dt');
      term.textContent = row[0];
      const value = document.createElement('dd');
      value.textContent = row[1];
      wrap.append(term, value);
      details.appendChild(wrap);
    });

    form.hidden = true;
    panel.hidden = false;
    panel.focus();
    MPA.toast('Table booked for ' + booking.size + ' on ' + prettyDate(booking.date));
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = '';

    const results = Object.keys(fields).map(validateField);
    if (results.includes(false)) {
      status.textContent = 'Please fix the highlighted fields.';
      const firstInvalid = Object.keys(fields).find(function (key) { return !results[Object.keys(fields).indexOf(key)]; });
      if (firstInvalid) fields[firstInvalid].input.focus();
      return;
    }

    const booking = {
      reference: MPA.makeReference('B'),
      createdAt: new Date().toISOString(),
      name: fields.name.input.value.trim(),
      phone: fields.phone.input.value.trim(),
      date: fields.date.input.value,
      time: fields.time.input.value,
      size: Number(fields.size.input.value),
      notes: document.getElementById('bk-notes').value.trim()
    };

    const saved = MPA.storage.read('bookings', []);
    saved.unshift(booking);
    MPA.storage.write('bookings', saved.slice(0, 50));

    showConfirmation(booking);
  });

  again.addEventListener('click', function () {
    form.reset();
    fields.size.input.value = '2';
    Object.keys(fields).forEach(function (key) {
      fields[key].error.textContent = '';
      fields[key].input.closest('.field').classList.remove('has-error');
      fields[key].input.removeAttribute('aria-invalid');
    });
    status.textContent = '';
    panel.hidden = true;
    form.hidden = false;
    fields.name.input.focus();
  });
})();
