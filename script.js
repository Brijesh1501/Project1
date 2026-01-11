// Simple functions to handle question posting and answering

// Post a question
function postQuestion() {
    const questionText = document.getElementById('question-text').value;
    if (questionText) {
        const questionsContainer = document.querySelector('.questions');
        const newQuestion = document.createElement('div');
        newQuestion.classList.add('question-card');
        newQuestion.innerHTML = `
            <h2>${questionText}</h2>
            <p>${questionText}</p>
            <button onclick="toggleAnswerForm(${Date.now()})">Answer</button>
            <div id="answer-form-${Date.now()}" class="answer-form" style="display: none;">
                <textarea placeholder="Write your answer..."></textarea>
                <button onclick="postAnswer(${Date.now()})">Post Answer</button>
            </div>
            <div id="answers-${Date.now()}" class="answers"></div>
        `;
        questionsContainer.appendChild(newQuestion);
        document.getElementById('question-text').value = ''; // Clear input
    }
}

// Toggle the visibility of the answer form
function toggleAnswerForm(id) {
    const answerForm = document.getElementById(`answer-form-${id}`);
    answerForm.style.display = answerForm.style.display === 'none' ? 'block' : 'none';
}

// Post an answer
function postAnswer(id) {
    const answerText = document.querySelector(`#answer-form-${id} textarea`).value;
    if (answerText) {
        const answersContainer = document.getElementById(`answers-${id}`);
        const newAnswer = document.createElement('div');
        newAnswer.classList.add('answer');
        newAnswer.innerHTML = `
            <p>${answerText}</p>
        `;
        answersContainer.appendChild(newAnswer);
        document.querySelector(`#answer-form-${id} textarea`).value = ''; // Clear answer input
    }
}

// Register user (mock)
function register() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    alert(`Registered with username: ${username}, email: ${email}`);
}

// Login user (mock)
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    alert(`Logged in with email: ${email}`);
}
// Function to handle user registration
function register() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if the fields are filled
    if (!username || !email || !password) {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate storing user data in localStorage
    const user = {
        username: username,
        email: email,
        password: password // In a real app, never store passwords as plain text.
    };

    localStorage.setItem('user', JSON.stringify(user));

    alert('Registration successful! You can now log in.');
    window.location.href = 'login.html'; // Redirect to login page
}

// Function to handle user login
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Check if the fields are filled
    if (!email || !password) {
        alert('Please fill in both email and password.');
        return;
    }

    // Retrieve the stored user data from localStorage
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!storedUser) {
        alert('No user found. Please register first.');
        return;
    }

    // Check if the login credentials match the stored data
    if (storedUser.email === email && storedUser.password === password) {
        alert('Login successful!');
        // Redirect to home page or dashboard
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password.');
    }
}
