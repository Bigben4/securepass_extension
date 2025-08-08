let token = '';

function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  fetch('http://localhost:5000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.token) {
      token = data.token;
      document.getElementById('auth').style.display = 'none';
      document.getElementById('vault').style.display = 'block';
      loadVault();
    } else {
      alert('Login failed');
    }
  });
}

function register() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

function recover() {
  const email = document.getElementById('email').value;
  fetch('http://localhost:5000/recover', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}

async function saveCredentialToServer(site, username, password, token) {
  try {
    const response = await fetch('http://localhost:5000/api/vault/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`  // Use the JWT you received at login
      },
      body: JSON.stringify({
        site,
        username,
        password
      })
    });

    const data = await response.json();
    if (response.ok) {
      console.log('Credential saved:', data);
    } else {
      console.error('Error saving credential:', data.message);
    }
  } catch (err) {
    console.error('Fetch error:', err);
  }
}


function loadVault() {
  fetch('http://localhost:5000/vault', {
    headers: {
      'Authorization': 'Bearer ' + token
    }
  })
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById('credentialsList');
    list.innerHTML = '';
    data.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.site}: ${item.username} / ${item.password}`;
      list.appendChild(li);
    });
  });
}

function logout() {
  token = '';
  document.getElementById('auth').style.display = 'block';
  document.getElementById('vault').style.display = 'none';
}