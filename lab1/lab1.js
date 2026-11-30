// Lab 1 — Caesar cipher using an 8-bit bitwise key.

function deriveShift(key) {
  // Mask the low five bits (0–31), then fold into the alphabet range 0–25.
  return (key & 0x1f) % 26;
}

function shiftChar(ch, amount) {
  const code = ch.charCodeAt(0);
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(((code - 65 + amount) % 26 + 26) % 26 + 65);
  }
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(((code - 97 + amount) % 26 + 26) % 26 + 97);
  }
  return ch;
}

function transform(text, key, decrypt) {
  const delta = decrypt ? -deriveShift(key) : deriveShift(key);
  let out = '';
  for (const ch of text) {
    out += shiftChar(ch, delta);
  }
  return out;
}

function readKeyFromBits() {
  let key = 0;
  for (const box of document.querySelectorAll('.bit')) {
    if (box.checked) {
      key |= 1 << Number(box.value);
    }
  }
  return key;
}

function formatKey(key) {
  const bits = [];
  for (let i = 7; i >= 0; i--) {
    bits.push(key & (1 << i) ? 'b' + i : null);
  }
  const selected = bits.filter(Boolean);
  return {
    selected: selected.length ? selected.join(', ') : 'none',
    binary: key.toString(2).padStart(8, '0'),
    decimal: String(key),
  };
}

function refreshKeyDisplay() {
  const parts = formatKey(readKeyFromBits());
  document.getElementById('key-bits').textContent = parts.selected;
  document.getElementById('key-binary').textContent = parts.binary;
  document.getElementById('key-decimal').textContent = parts.decimal;
}

function runTransform() {
  const text = document.getElementById('plaintext').value;
  const key = readKeyFromBits();
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const output = transform(text, key, mode === 'decrypt');
  document.getElementById('result').textContent = output;
}

function runRoundTrip() {
  const original = document.getElementById('plaintext').value;
  const key = readKeyFromBits();
  const encrypted = transform(original, key, false);
  const decrypted = transform(encrypted, key, true);
  const status = document.getElementById('roundtrip-status');
  if (decrypted === original) {
    status.textContent = original
      ? 'OK — "' + original + '" → "' + encrypted + '" → "' + decrypted + '"'
      : 'OK (empty input)';
  } else {
    status.textContent = 'FAILED — "' + decrypted + '" ≠ "' + original + '"';
  }
}

function loadSourceDisplay() {
  const target = document.getElementById('source-display');
  fetch('./lab1.js')
    .then(function (response) {
      return response.text();
    })
    .then(function (source) {
      target.textContent = source;
    })
    .catch(function () {
      target.textContent = '// Source unavailable: serve the site over HTTP to display it.';
    });
}

function initLab1() {
  for (const box of document.querySelectorAll('.bit')) {
    box.addEventListener('change', refreshKeyDisplay);
  }
  document.getElementById('run').addEventListener('click', runTransform);
  document.getElementById('roundtrip').addEventListener('click', runRoundTrip);
  refreshKeyDisplay();
  loadSourceDisplay();
}

if (typeof document !== 'undefined' && document.getElementById) {
  initLab1();
}
