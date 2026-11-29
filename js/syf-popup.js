(function () {
  if (new URLSearchParams(window.location.search).get('sent') !== '1') return;
  history.replaceState(null, '', window.location.pathname);

  const style = document.createElement('style');
  style.textContent = `
    #syf-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;animation:syfFadeIn 0.3s ease;}
    #syf-box{background:white;border-radius:24px;padding:48px 40px;max-width:440px;width:100%;text-align:center;box-shadow:0 24px 64px rgba(0,0,0,0.18);animation:syfSlideUp 0.35s ease;}
    @keyframes syfFadeIn{from{opacity:0}to{opacity:1}}
    @keyframes syfSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    #syf-close{margin-top:28px;padding:14px 36px;background:#1d4ed8;color:white;border:none;border-radius:12px;font-size:16px;font-weight:600;cursor:pointer;width:100%;transition:background 0.2s;}
    #syf-close:hover{background:#1e40af;}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'syf-overlay';
  overlay.innerHTML = `
    <div id="syf-box">
      <div style="width:72px;height:72px;background:#dcfce7;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
        <svg width="36" height="36" fill="none" stroke="#16a34a" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
      </div>
      <h2 style="font-size:26px;font-weight:800;color:#0f172a;margin:0 0 10px;">Message Sent!</h2>
      <p style="font-size:16px;color:#64748b;line-height:1.6;margin:0;">Thank you for reaching out.<br>We'll get back to you within <strong style="color:#1d4ed8;">24 hours</strong>.</p>
      <button id="syf-close" onclick="document.getElementById('syf-overlay').remove()">Done</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
})();
