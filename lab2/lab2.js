// Lab 2 — Rail Fence cipher with exactly two rows.

function railFenceEncrypt(text) {
  let row1 = '';
  let row2 = '';
  for (let i = 0; i < text.length; i++) {
    if (i % 2 === 0) {
      row1 += text[i];
    } else {
      row2 += text[i];
    }
  }
  return { ciphertext: row1 + row2, row1: row1, row2: row2 };
}

function railFenceDecrypt(ciphertext) {
  const row1Length = Math.ceil(ciphertext.length / 2);
  const row1 = ciphertext.slice(0, row1Length);
  const row2 = ciphertext.slice(row1Length);
  let plaintext = '';
  for (let i = 0; i < row2.length; i++) {
    plaintext += row1[i] + row2[i];
  }
  if (row1.length > row2.length) {
    plaintext += row1[row1.length - 1];
  }
  return plaintext;
}

function runRailFence() {
  const text = document.getElementById('input-text').value;
  const mode = document.querySelector('input[name="mode"]:checked').value;
  if (mode === 'encrypt') {
    const result = railFenceEncrypt(text);
    document.getElementById('result').textContent = result.ciphertext;
    document.getElementById('rows').textContent =
      text.length
        ? 'Row 1: ' + result.row1 + ' | Row 2: ' + result.row2
        : '—';
  } else {
    document.getElementById('result').textContent = railFenceDecrypt(text);
    document.getElementById('rows').textContent = '—';
  }
}

function onRailFenceModeChange() {
  const input = document.getElementById('input-text');
  const result = document.getElementById('result');
  // Operate on the previous result so toggling mode reverses the operation.
  input.value = result.textContent;
  runRailFence();
}

function runRailFenceRoundTrip() {
  const original = document.getElementById('input-text').value;
  const encrypted = railFenceEncrypt(original).ciphertext;
  const decrypted = railFenceDecrypt(encrypted);
  const status = document.getElementById('roundtrip-status');
  if (decrypted === original) {
    status.textContent = original
      ? 'OK — "' + original + '" → "' + encrypted + '" → "' + decrypted + '"'
      : 'OK (empty input)';
  } else {
    status.textContent = 'FAILED — "' + decrypted + '" ≠ "' + original + '"';
  }
}

function initLab2() {
  const input = document.getElementById('input-text');
  input.addEventListener('input', runRailFence);
  for (const radio of document.querySelectorAll('input[name="mode"]')) {
    radio.addEventListener('change', function () {
      if (this.checked) {
        onRailFenceModeChange();
      }
    });
  }
  document.getElementById('roundtrip').addEventListener('click', runRailFenceRoundTrip);
  runRailFence();
}

if (typeof document !== 'undefined' && document.getElementById) {
  initLab2();
}
