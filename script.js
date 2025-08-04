// Function to toggle between light and dark mode
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");

  // Toggle the dark-mode class on the body
  body.classList.toggle('dark-mode');

  // Update the button icon based on the current mode
  if (body.classList.contains('dark-mode')) {
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'dark'); 
  } else {
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'light'); 
  }
}

// Function to set the initial theme when the page loads
function setInitialTheme() {
  const savedTheme = localStorage.getItem('theme');
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle"); // DOM

  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '🌙';
  } else {
    body.classList.remove('dark-mode');
    themeToggle.textContent = '☀️';
  }
}

// Function to display a toast notification using Toastify-JS
function showToast(message, type) {
  let backgroundColor = '#333'; 
  if (type === 'error') {
    backgroundColor = 'linear-gradient(to right, #ff5f6d, #ffc371)';
  } else if (type === 'success') {
    backgroundColor = 'linear-gradient(to right, #11998e, #38ef7d)';
  }

  // Create and show the toast
  Toastify({
    text: message,
    duration: 3000, 
    close: true,
    gravity: "top", 
    position: "right", 
    backgroundColor: backgroundColor,
    stopOnFocus: true,
    style: {
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }
  }).showToast();
}

// Event listener for the theme toggle button
document.addEventListener('DOMContentLoaded', () => {
    // Set the initial theme on page load
    setInitialTheme();

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

function fetchData() {
  const mode = document.getElementById("mode").value;
  const input = document.getElementById("inputValue").value.trim();
  const resultDiv = document.getElementById("result");

  let url = "";

  // Clear previous results and set loading message
  resultDiv.innerHTML = `<p>Loading...</p>`;

  // Reset placeholder for each mode
  document.getElementById("inputValue").placeholder = "Enter User ID";

  if (mode === "jsonplaceholder") {
    if (isNaN(input) || input === "") {
      showToast("Enter a valid numeric ID.", "error");
      resultDiv.innerHTML = "";
      return;
    }
    url = `https://jsonplaceholder.typicode.com/users/${input}`;
  } else if (mode === "randomuser") {
    url = "https://randomuser.me/api/";
    document.getElementById("inputValue").placeholder = "No input needed for this mode.";
  } else if (mode === "url") {
    if (!input.startsWith("http")) {
      showToast("Please enter a valid URL.", "error");
      resultDiv.innerHTML = "";
      return;
    }
    url = input;
  }

 
  axios.get(url)
    .then(response => {
      renderCard(response.data, mode);
      showToast("Data fetched successfully!", "success");
    })
    .catch(error => {
      
      const errorMessage = error.response ? `Error: ${error.response.status} - ${error.response.statusText}` : error.message;
      showToast(errorMessage, "error");
      resultDiv.innerHTML = ""; 
    });
}

function renderCard(data, mode) {
  const resultDiv = document.getElementById("result");

  if (mode === "jsonplaceholder") {
    resultDiv.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2>${data.name}</h2>
          <p style="color: #777; font-style: italic;">@${data.username}</p>
        </div>
        <div class="info-grid">
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Company:</strong> ${data.company?.name}</p>
          <p><strong>City:</strong> ${data.address?.city}</p>
        </div>
        <p style="text-align: center; margin-top: 20px;">
          <a href="https://${data.website}" target="_blank">🔗 Visit Website</a>
        </p>
      </div>
    `;
  } else if (mode === "randomuser") {
    const user = data.results[0];
    resultDiv.innerHTML = `
      <div class="card">
        <div class="card-header">
          <img class="avatar" src="${user.picture.large}" alt="Random User Avatar" />
          <h2>${user.name.first} ${user.name.last}</h2>
          <p style="color: #777; font-style: italic;">@${user.login.username}</p>
        </div>
        <div class="info-grid">
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>City:</strong> ${user.location.city}, ${user.location.country}</p>
          <p><strong>Registered:</strong> ${new Date(user.registered.date).toLocaleDateString()}</p>
        </div>
      </div>
    `;
  } else {
    // Default mode for raw URL
    resultDiv.innerHTML = `
      <div class="card">
        <h2 style="text-align: center; margin-bottom: 20px;">Raw JSON Data</h2>
        <pre>${JSON.stringify(data, null, 2)}</pre>
      </div>
    `;
  }
}
