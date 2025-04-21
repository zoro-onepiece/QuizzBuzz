// AOS.init();

// // You can also pass an optional settings object
// // below listed default settings
// AOS.init({
//   // Global settings:
//    // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
//   offset: 120, // offset (in px) from the original trigger point
//   delay: 0, // values from 0 to 3000, with step 50ms
//   duration: 700, // values from 0 to 3000, with step 50ms
//   easing: 'ease', // default easing for AOS animations
//   once: false, // whether animation should happen only once - while scrolling down
//   mirror: false, // whether elements should animate out while scrolling past them
//   anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

// });
// //for timer

// window.onload = function () {
//   let duration = 60; // in seconds
//   const timerDisplay = document.getElementById("timer");

//   const countdown = setInterval(() => {
//     const minutes = Math.floor(duration / 60);
//     const seconds = duration % 60;

//     timerDisplay.textContent = 
//       `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

//     duration--;

//     if (duration < 0) {
//       clearInterval(countdown);
//       timerDisplay.textContent = "Time's up!";
//       // Optionally: document.getElementById("quiz-form").submit();
//     }
//   }, 1000);
// };

    
//         // Mock data (replace with API call)
//         const mcqs = [
//             {
//                 id: 1,
//                 question: "What is 2 + 2?",
//                 options: ["2", "3", "4", "5"],
//                 correctAnswer: "4"
//             },
//             {
//                 id: 2,
//                 question: "Which planet is known as the Red Planet?",
//                 options: ["Earth", "Mars", "Jupiter", "Venus"],
//                 correctAnswer: "Mars"
//             }
//         ];

//         let currentQuestionIndex = 0;

//         // Function to fetch MCQs (replace with actual API call)
//         async function fetchMCQs() {
//             // Example API call (uncomment and modify as needed)
            
//             try {
//                 const response = await fetch('/api/mcqs');
//                 const data = await response.json();
//                 return data;
//             } catch (error) {
//                 console.error('Error fetching MCQs:', error);
//                 return [];
//             }
            
//             return mcqs; // Using mock data for now
//         }

//         // Function to render the current MCQ
//         function renderMCQ(mcq) {
//             const questionText = document.getElementById('question-text');
//             const optionsContainer = document.getElementById('options');
//             const nextBtn = document.getElementById('next-btn');

//             // Set question text
//             questionText.textContent = mcq.question;

//             // Clear previous options
//             optionsContainer.innerHTML = '';

//             // Create radio buttons for options
//             mcq.options.forEach((option, index) => {
//                 const optionDiv = document.createElement('div');
//                 optionDiv.className = 'option';
//                 optionDiv.innerHTML = `
//                     <input type="radio" name="option" id="option${index}" value="${option}">
//                     <label for="option${index}">${option}</label>
//                 `;
//                 optionsContainer.appendChild(optionDiv);
//             });

//             // Enable/disable Next button based on selection
//             const radioButtons = document.querySelectorAll('input[name="option"]');
//             radioButtons.forEach(radio => {
//                 radio.addEventListener('change', () => {
//                     nextBtn.disabled = false;
//                 });
//             });

//             // Update Next button state
//             nextBtn.disabled = true;
//         }

//         // Function to load and display the current question
//         async function loadQuestion() {
//             const mcqs = await fetchMCQs();
//             if (mcqs.length === 0) {
//                 document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
//                 return;
//             }
//             if (currentQuestionIndex < mcqs.length) {
//                 renderMCQ(mcqs[currentQuestionIndex]);
//             } else {
//                 document.getElementById('mcq-content').innerHTML = '<p>Quiz completed!</p>';
//             }
//         }

//         // Event listener for Next button
//         document.getElementById('next-btn').addEventListener('click', () => {
//             const selectedOption = document.querySelector('input[name="option"]:checked');
//             if (selectedOption) {
//                 // Optionally, you can store the answer or send it to the backend
//                 console.log(`Selected answer: ${selectedOption.value}`);
//                 currentQuestionIndex++;
//                 loadQuestion();
//             }
//         });

//         // Initialize the first question
//         loadQuestion();
      
AOS.init({
  duration: 1000,
  once: true
});

// Mock API response (replace with actual API fetch)
const mockMCQs = [
  {
    id: 1,
    question: "What is 2 + 2?",
    options: ["2", "3", "4", "5"],
    correctAnswer: "4"
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: "Mars"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Track user answers for summary

// Fetch MCQs from backend API
async function fetchMCQs() {
  try {
    // Replace with your actual API endpoint
    /*
    const response = await fetch('https://your-api-endpoint.com/mcqs', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error('Failed to fetch MCQs');
    const data = await response.json();
    return data.mcqs || data; // Adjust based on API response structure
    */
    return mockMCQs; // Mock data for development
  } catch (error) {
    console.error('Error fetching MCQs:', error);
    document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
    return [];
  }
}

// Render the current MCQ
function renderMCQ(mcq) {
  const questionText = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options');
  const nextBtn = document.getElementById('next-btn');

  questionText.textContent = mcq.question;
  optionsContainer.innerHTML = '';

  mcq.options.forEach((option, index) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option';
    optionDiv.innerHTML = `
      <input type="radio" name="option" id="option${index}" value="${option}">
      <label for="option${index}">${option}</label>
    `;
    optionDiv.addEventListener('change', () => {
      document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
      optionDiv.classList.add('selected');
      nextBtn.disabled = false;
    });
    optionsContainer.appendChild(optionDiv);
  });

  nextBtn.disabled = true;
}

// Load and display the current question
async function loadQuestion() {
  const mcqs = await fetchMCQs();
  if (mcqs.length === 0) {
    document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
    return;
  }
  if (currentQuestionIndex < mcqs.length) {
    renderMCQ(mcqs[currentQuestionIndex]);
  } else {
    displayQuizSummary(mcqs);
  }
}

// Display quiz summary
function displayQuizSummary(mcqs) {
  let summary = `<p>Quiz completed!</p>
                 <p>Your score: ${score} out of ${mcqs.length}</p>
                 <h3>Summary:</h3>
                 <ul>`;
  mcqs.forEach((mcq, index) => {
    const userAnswer = userAnswers[index] || "Not answered";
    const isCorrect = userAnswer === mcq.correctAnswer;
    summary += `<li>
                  Question ${index + 1}: ${mcq.question} <br>
                  Your Answer: ${userAnswer} <br>
                  Correct Answer: ${mcq.correctAnswer} <br>
                  <span class="${isCorrect ? 'text-success' : 'text-danger'}">
                    ${isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </li>`;
  });
  summary += `</ul>
              <button class="btn btn-brand" onclick="restartQuiz()">Restart Quiz</button>`;
  document.getElementById('mcq-content').innerHTML = summary;
}

// Start countdown timer
function startTimer(duration, display) {
  let timer = duration, hours, minutes, seconds;
  const interval = setInterval(() => {
    hours = Math.floor(timer / 3600);
    minutes = Math.floor((timer % 3600) / 60);
    seconds = timer % 60;

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = `${hours}:${minutes}:${seconds}`;

    if (--timer < 0) {
      clearInterval(interval);
      display.textContent = "Time's up!";
      document.getElementById('next-btn').disabled = true;
      document.getElementById('mcq-content').innerHTML = `
        <p>Time's up! Quiz ended.</p>
        <p>Your score: ${score} out of ${currentQuestionIndex}</p>
        <button class="btn btn-primary" onclick="restartQuiz()">Restart Quiz</button>
      `;
      alert("Quiz ended! Time's up.");
    }
  }, 1000);
}

// Restart the quiz
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  loadQuestion();
  const oneHour = 60 * 60; // Reset timer
  const timerDisplay = document.getElementById('timer');
  startTimer(oneHour, timerDisplay);
}

// Handle Next button click
document.getElementById('next-btn').addEventListener('click', async () => {
  const selectedOption = document.querySelector('input[name="option"]:checked');
  if (selectedOption) {
    const mcqs = await fetchMCQs();
    const currentMCQ = mcqs[currentQuestionIndex];
    const userAnswer = selectedOption.value;
    userAnswers[currentQuestionIndex] = userAnswer;
    const isCorrect = userAnswer === currentMCQ.correctAnswer;
    if (isCorrect) score++;
    console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
    currentQuestionIndex++;
    loadQuestion();
  }
});

// Initialize quiz and timer
window.onload = () => {
  const oneHour = 60 * 60; // 1 hour in seconds
  const timerDisplay = document.getElementById('timer');
  startTimer(oneHour, timerDisplay);
  loadQuestion();
};
