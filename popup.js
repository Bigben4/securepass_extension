
const API = 'http://localhost:5000/api';
let token = '';

function showTab(id) {
  document.querySelectorAll('.tab').forEach(t => t.style.display = 'none');
  document.getElementById(id + 'Tab').style.display = 'block';
}

// Unlock vault with email + master
async function unlock() {
  const email = document.getElementById('email').value;
  const master = document.getElementById('master').value;
  let res = await fetch(`${API}/login`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ email, password: master })
  });
  let j = await res.json();
  if (res.ok && j.token) {
    token = j.token;
    loadVault();
  } else {
    alert(j.message || 'Login failed');
  }
}

// Load saved credentials
async function loadVault() {
  showTab('vault');
  let res = await fetch(`${API}/vault`, {
    headers: { Authorization: 'Bearer ' + token }
  });
  let creds = await res.json();
  const ul = document.getElementById('vaultList');
  ul.innerHTML = '';
  creds.forEach(c => {
    let li = document.createElement('li');
    li.textContent = `${c.website} — ${c.username} / ${c.password}`;
    ul.appendChild(li);
  });
}

// Manually add a credential
async function addManual() {
  const site = document.getElementById('site').value;
  const username = document.getElementById('user').value;
  const password = document.getElementById('pass').value;
  let res = await fetch(`${API}/vault`, {
    method:'POST',
    headers: {
      'Content-Type':'application/json',
      Authorization: 'Bearer ' + token
    },
    body: JSON.stringify({ website: site, username, password })
  });
  if (res.ok) loadVault();
  else alert('Save failed');
}
