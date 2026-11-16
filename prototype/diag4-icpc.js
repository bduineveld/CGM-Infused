/* Mira Infused — ICPC diag4
 * Plak ALLES in de DevTools-Console op de dossierpagina (met een episode actief, testpatiënt).
 * Stuur daarna de regel die begint met: [Mira ICPC diag4]
 */
(async function () {
  const out = {};
  const inp = document.querySelector('.eval-icpc-group .icpc input, input[placeholder="ICPC Code"]');
  if (!inp) {
    out.err = 'geen ICPC-input gevonden (open een SOEP/deelcontact)';
    console.log('[Mira ICPC diag4]', JSON.stringify(out, null, 1));
    return out;
  }
  const setVal = (el, v) => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(el, v);
  };
  const ti = () => {
    const c = document.querySelector('.episodeOfCareEncounter-tab--icpc');
    return c ? c.textContent.trim() : '(geen tab)';
  };
  const td = () => {
    const d = document.querySelector('.episodeOfCareEncounter-tab--descr');
    return d ? d.textContent.trim() : '(geen)';
  };
  const md = () => {
    const m = document.querySelector('cgm-nl-modal-confirm-invalid-icpc, [role=dialog]');
    return m ? (m.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120) : '(geen)';
  };
  async function type(code) {
    inp.focus();
    setVal(inp, code);
    inp.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: code }));
    inp.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', code: 'Enter', keyCode: 13, which: 13 }));
    inp.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter', code: 'Enter', keyCode: 13, which: 13 }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
    inp.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
    try { inp.blur(); } catch (e) {}
    await new Promise(r => setTimeout(r, 1100));
    return { code: code, input: inp.value, icpc: ti(), descr: td(), modal: md() };
  }
  out.start = { icpc: ti(), descr: td() };
  out.base = await type('T90');      // basiscode — lost Mira dit zelf op naar T90.02?
  out.full = await type('T90.02');   // volledige code met subcode
  console.log('[Mira ICPC diag4]', JSON.stringify(out, null, 1));
  return out;
})();
