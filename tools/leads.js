// Sends the public site forms to the lead receiver on Xtreme-living.com (Wix site function
// /_functions/lead, which files each lead as a "XL Website Leads" Wix Forms submission).
// Added by tools/embed.py. Runs in the capture phase so the page's own thank-you handlers
// only run after the lead is stored.
(function(){
  if (window.__xlLeads) return; window.__xlLeads = 1;
  var URL = 'https://www.xtreme-living.com/_functions/lead';
  function kind(f){
    if (f.id === 'applyForm') return 'Prequal application';
    if (f.id === 'agentForm') return 'Realtor certification';
    var v = f.closest('[data-view]'); v = v && v.getAttribute('data-view');
    if (v === 'tenants') return 'Tenant waitlist';
    if (v === 'providers') return 'Service provider';
    return null;
  }
  function label(el){
    var l = el.closest('label'); if (!l) return el.name || '';
    var t = ''; l.childNodes.forEach(function(n){ if (n.nodeType === 3) t += n.textContent; });
    return t.trim();
  }
  document.addEventListener('submit', function(e){
    var f = e.target, type = kind(f);
    if (!type || f.__xlSent) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var name = '', email = '', phone = '', lines = [];
    f.querySelectorAll('input,select,textarea').forEach(function(el){
      var k = label(el), v = (el.value || '').trim(); if (!v) return;
      if (el.type === 'email' && !email) email = v;
      else if (el.type === 'tel' && !phone) phone = v;
      else if (!name && /^(full name|company name)$/i.test(k)) { name = v; if (/company/i.test(k)) lines.push('Company: ' + v); }
      else lines.push(k + ': ' + v);
    });
    var btn = f.querySelector('button'), bt = btn && btn.textContent;
    var err = f.querySelector('.xl-err');
    if (!err) { err = document.createElement('p'); err.className = 'xl-err'; err.setAttribute('role', 'alert'); err.style.cssText = 'color:#b42318;font-size:14px;margin:4px 0 0'; f.appendChild(err); }
    err.textContent = '';
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ type: type, name: name, email: email, phone: phone, details: lines.join('\n'), page: location.host + location.pathname + location.hash }) })
      .then(function(r){ if (!r.ok) throw new Error(r.status); })
      .then(function(){
        if (btn) { btn.disabled = false; btn.textContent = bt; }
        f.__xlSent = 1;
        f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        f.__xlSent = 0; f.reset();
      })
      .catch(function(){
        if (btn) { btn.disabled = false; btn.textContent = bt; }
        err.textContent = "Sorry, that didn't go through. Please try again in a moment.";
      });
  }, true);
})();
