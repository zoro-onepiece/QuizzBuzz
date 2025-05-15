// Initialize AOS
AOS.init({ once: true });

// Function to load and display leaderboard
function loadLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list');
    const quizResults = JSON.parse(localStorage.getItem('quizResults')) || [];

    console.log('Quiz Results:', quizResults); // Debug log

    // Sort results by score in descending order
    quizResults.sort((a, b) => b.score - a.score);

    leaderboardList.innerHTML = ''; // Clear existing list

    quizResults.forEach((result, index) => {
        console.log('Rendering:', result.name, result.score); // Debug log
        const listItem = `
            <li class="list-group-item d-flex justify-content-between align-items-center" data-aos="fade-up" data-aos-delay="${index * 100}">
                <span>${result.name}</span>
                <span class="badge bg-brand rounded-pill">${result.score}</span>
            </li>`;
        leaderboardList.innerHTML += listItem;
    });
}

// Handle form submission for quiz results
function handleQuizSubmission(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('studentName').value.trim();
    const score = parseInt(document.getElementById('quizScore').value);

    // Validate inputs
    if (!name || isNaN(score)) {
        alert('Please enter a valid name and score.');
        return;
    }

    // Get existing quiz results from LocalStorage
    const quizResults = JSON.parse(localStorage.getItem('quizResults')) || [];

    // Add new result
    quizResults.push({ name, score });

    // Save to LocalStorage
    localStorage.setItem('quizResults', JSON.stringify(quizResults));

    // Clear form
    e.target.reset();

    // Show success message
    alert('Score added successfully!');

    // Refresh leaderboard if on leaderboard page
    if (document.getElementById('leaderboard-list')) {
        loadLeaderboard();
    }
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Load leaderboard on leaderboard.html
    if (document.getElementById('leaderboard-list')) {
        loadLeaderboard();
    }

    // Attach form submission handler on stuPanel.html
    const quizForm = document.getElementById('quizForm');
    if (quizForm) {
        quizForm.addEventListener('submit', handleQuizSubmission);
    }
});