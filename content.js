
// On every page, detect forms with a password field
const detect = () => {
  document.querySelectorAll('form').forEach(form => {
    const pwd = form.querySelector('input[type="password"]');
    if (!pwd) return;

    // SIGNUP detection
    if (/sign ?up|register/i.test(form.innerText)) {
      const btn = document.createElement('button');
      btn.textContent = 'Generate Secure Password';
      btn.style.margin = '8px';
      btn.onclick = e => {
        e.preventDefault();
        const pw = Array.from(crypto.getRandomValues(new Uint8Array(16)))
                        .map(n => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"[n % 72])
                        .join('');
        pwd.value = pw;
        const userField = form.querySelector('input[type="email"], input[name*="user"]');
        const user = userField ? userField.value : '';
        chrome.runtime.sendMessage({
          action:'save', data:{ site:location.origin, username: user, password: pw }
        });
      };
      pwd.parentNode.insertBefore(btn, pwd.nextSibling);
    }

    // LOGIN autofill
    chrome.runtime.sendMessage({ action:'get', site: location.origin }, creds => {
      if (creds) {
        const userField = form.querySelector('input[type="email"], input[name*="user"]');
        userField && (userField.value = creds.username);
        pwd.value = creds.password;
        // form.submit(); // uncomment to auto-login
      }
    });
  });
};
detect();
