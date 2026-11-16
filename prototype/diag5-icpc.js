/* Mira Infused — ICPC diag5 (teken-voor-teken, + Evaluatie-eerst-variant)
 * Plak ALLES in de DevTools-Console op de dossierpagina (episode actief, testpatiënt, leeg deelcontact).
 * Stuur daarna de regel die begint met: [Mira ICPC diag5]
 * (Niets wordt opgeslagen; annuleer het deelcontact daarna.)
 */
(async function () {
  const out = {};
  const evalTa = document.querySelector('.eval-icpc-group .evaluatie textarea');
  const inp = document.querySelector('.eval-icpc-group .icpc input, input[placeholder="ICPC Code"]');
  if (!inp) { out.err = 'geen ICPC-input'; console.log('[Mira ICPC diag5]', JSON.stringify(out)); return out; }
  const setV = (el, v) => {
    const p = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(p, 'value').set.call(el, v);
  };
  const ti = () => { const c = document.querySelector('.episodeOfCareEncounter-tab--icpc'); return c ? c.textContent.trim() : '(geen tab)'; };
  const td = () => { const d = document.querySelector('.episodeOfCareEncounter-tab--descr'); return d ? d.textContent.trim() : '(geen)'; };
  const md = () => { const m = document.querySelector('cgm-nl-modal-confirm-invalid-icpc'); return m ? (m.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120) : '(geen)'; };
  async function typeReal(el, text) {
    el.focus(); setV(el, ''); el.dispatchEvent(new Event('input', { bubbles: true }));
    let acc = '';
    for (const ch of text) {
      el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: ch }));
      el.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, inputType: 'insertText', data: ch }));
      acc += ch; setV(el, acc);
      el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: ch }));
      el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: ch }));
      await new Promise(r => setTimeout(r, 25));
    }
    el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', keyCode: 13, which: 13 }));
    el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter', keyCode: 13, which: 13 }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new FocusEvent('blur', { bubbles: true })); try { el.blur(); } catch (e) {}
    await new Promise(r => setTimeout(r, 900));
  }
  // Test 1: alleen ICPC, teken-voor-teken
  await typeReal(inp, 'T90.02');
  out.icpcOnly = { input: inp.value, icpc: ti(), descr: td(), modal: md() };
  // reset
  setV(inp, ''); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
  await new Promise(r => setTimeout(r, 300));
  // Test 2: eerst Evaluatie, dan ICPC (jouw hypothese)
  if (evalTa) await typeReal(evalTa, 'Diabetes mellitus');
  await typeReal(inp, 'T90.02');
  out.evalThenIcpc = { evalInput: evalTa ? evalTa.value : '(geen eval)', icpcInput: inp.value, icpc: ti(), descr: td(), modal: md() };
  console.log('[Mira ICPC diag5]', JSON.stringify(out, null, 1));
  return out;
})();
