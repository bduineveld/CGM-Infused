/* Mira Infused — ICPC diag6: lost een BASISCODE (T90) zelf op? (teken-voor-teken)
 * Plak in de Console op de dossierpagina (episode actief, testpatiënt, leeg deelcontact).
 * Stuur de regel [Mira ICPC diag6]. Kijk ook even zelf naar de episode-tab. Niets opslaan.
 */
(async function () {
  const out = {};
  const inp = document.querySelector('.eval-icpc-group .icpc input, input[placeholder="ICPC Code"]');
  if (!inp) { out.err = 'geen ICPC-input'; console.log('[Mira ICPC diag6]', JSON.stringify(out)); return out; }
  const setV = (el, v) => { Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(el, v); };
  async function typeReal(el, text) {
    el.focus(); setV(el, ''); el.dispatchEvent(new Event('input', { bubbles: true }));
    let a = '';
    for (const ch of text) {
      el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: ch }));
      el.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, inputType: 'insertText', data: ch }));
      a += ch; setV(el, a);
      el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: ch }));
      el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: ch }));
      await new Promise(r => setTimeout(r, 30));
    }
    el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', keyCode: 13, which: 13 }));
    el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter', keyCode: 13, which: 13 }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new FocusEvent('blur', { bubbles: true })); try { el.blur(); } catch (e) {}
    await new Promise(r => setTimeout(r, 1000));
  }
  function readTab(doc, label) {
    try {
      if (!doc) return null;
      const c = doc.querySelector('.episodeOfCareEncounter-tab--icpc');
      const d = doc.querySelector('.episodeOfCareEncounter-tab--descr');
      if (c || d) return { where: label, icpc: c ? c.textContent.trim() : '(geen)', descr: d ? d.textContent.trim() : '(geen)' };
    } catch (e) { return { where: label, err: String(e).slice(0, 40) }; }
    return null;
  }
  await typeReal(inp, 'T90');   // BASISCODE (geen subcode)
  out.icpcInput = inp.value;
  out.tabs = [
    readTab(document, 'self'),
    readTab(window.opener && window.opener.document, 'opener'),
    readTab(window.parent && window.parent.document, 'parent'),
    readTab(window.top && window.top.document, 'top')
  ].filter(Boolean);
  console.log('[Mira ICPC diag6]', JSON.stringify(out, null, 1));
  return out;
})();
