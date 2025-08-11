document.addEventListener("DOMContentLoaded", () => {
  const backendBaseUrl = "http://127.0.0.1:8000";
  //const backendBaseUrl = "https://api.silverbirds.in"

  // ------------------ Authentication Dropdown -----------------
  const userMenuButton = document.getElementById('userMenuButton');
  const dropdownMenu = document.getElementById('dropdownMenu');
  const logoutBtn = document.getElementById('logoutBtn');
  let isLoggedIn = !!localStorage.getItem('access_token');

  userMenuButton.onclick = () => {
    dropdownMenu.classList.toggle('hidden');
    dropdownMenu.classList.toggle('show');
  };

  // ------------------ CHAT UI HANDLERS -----------------
  const userInput = document.getElementById('userInput');
  const sendButton = document.getElementById('sendButton');
  const chatMessages = document.getElementById('chatMessages');
  const chatContainer = document.getElementById('chatContainer');

  sendButton.addEventListener('click', submitChatQuery);
  userInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
      submitChatQuery();
    }
  });

  function submitChatQuery() {
    const input = userInput.value.trim();
    if (!input) return;

    renderMessage(input, 'user');
    userInput.value = '';

    const token = localStorage.getItem('access_token');
    const queryParam = encodeURIComponent(input);

    fetch(`${backendBaseUrl}/query/process_query?user_query=${queryParam}&user_id=${'a3344b3e-4260-4587-8722-bd9c9ace57d8'}`, {
      method: 'GET',
      headers: token ? { "Authorization": "Bearer " + token } : {}
    })
    .then(res => {
      if (!res.ok) {
        return res.json().then(err => { throw err; });
      }
      return res.json();
    })
    .then(response => {
      renderMessage(
         response?.response,
        'bot'
      );
      // renderMessage(response, 'BOT')
    })
    .catch(error => {
      let errMsg = 'Error processing query.';
      if (error.detail) errMsg = error.detail;
      renderMessage(errMsg, 'bot');
    });
  }

  function renderMessage(msg, sender) {
    chatContainer.style.display = "block";
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    //div.textContent = msg;
    div.innerHTML = marked.parse(msg);
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // ------------------ AUTH BUTTON HANDLERS -----------------
  document.getElementById('loginBtn')?.addEventListener('click', loginUser);
  document.getElementById('signupBtn')?.addEventListener('click', signupUser);
  document.getElementById('logoutBtn')?.addEventListener('click', performLogout);
  document.getElementById('userLoginBtn')?.addEventListener('click', openLoginModal);
  document.getElementById('userSignUpBtn')?.addEventListener('click', openSignupModal);
  document.getElementById('closeLoginModalBtn')?.addEventListener('click', () => closeModal('loginModal'));
  document.getElementById('closeSignupModalBtn')?.addEventListener('click', () => closeModal('signupModal'));
});
