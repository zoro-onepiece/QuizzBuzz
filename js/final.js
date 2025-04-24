// // // // // // // // existing code



// // // // // // // AOS.init({
// // // // // // //   duration: 1000,
// // // // // // //   once: true
// // // // // // // });


// // // // // // // // Mock API response (replace with actual API fetch)
// // // // // // // const mockMCQs = [
// // // // // // //   {
// // // // // // //     id: 1,
// // // // // // //     question: "What is 2 + 2?",
// // // // // // //     options: ["2", "3", "4", "5"],
// // // // // // //     correctAnswer: "4"
// // // // // // //   },
// // // // // // //   {
// // // // // // //     id: 2,
// // // // // // //     question: "Which planet is known as the Red Planet?",
// // // // // // //     options: ["Earth", "Mars", "Jupiter", "Venus"],
// // // // // // //     correctAnswer: "Mars"
// // // // // // //   }
// // // // // // // ];

// // // // // // // let currentQuestionIndex = 0;
// // // // // // // let score = 0;
// // // // // // // let userAnswers = []; // Track user answers for summary

// // // // // // // // Fetch MCQs from backend API
// // // // // // // async function fetchMCQs() {
// // // // // // //   try {
// // // // // // //     // Replace with your actual API endpoint
// // // // // // //     /*
// // // // // // //     const response = await fetch('https://your-api-endpoint.com/mcqs', {
// // // // // // //       method: 'GET',
// // // // // // //       headers: { 'Content-Type': 'application/json' }
// // // // // // //     });
// // // // // // //     if (!response.ok) throw new Error('Failed to fetch MCQs');
// // // // // // //     const data = await response.json();
// // // // // // //     return data.mcqs || data; // Adjust based on API response structure
// // // // // // //     */
// // // // // // //     return mockMCQs; // Mock data for development
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Error fetching MCQs:', error);
// // // // // // //     document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
// // // // // // //     return [];
// // // // // // //   }
// // // // // // // }

// // // // // // // // Render the current MCQ
// // // // // // // function renderMCQ(mcq) {
// // // // // // //   const questionText = document.getElementById('question-text');
// // // // // // //   const optionsContainer = document.getElementById('options');
// // // // // // //   const nextBtn = document.getElementById('next-btn');
// // // // // // //   const prevBtn = document.getElementById('prev-btn');
// // // // // // //   const skipBtn = document.getElementById('skip-btn');

// // // // // // //   questionText.textContent = mcq.question;
// // // // // // //   optionsContainer.innerHTML = '';

// // // // // // //   mcq.options.forEach((option, index) => {
// // // // // // //     const optionDiv = document.createElement('div');
// // // // // // //     optionDiv.className = 'option';
// // // // // // //     optionDiv.innerHTML = `
// // // // // // //       <input type="radio" name="option" id="option${index}" value="${option}">
// // // // // // //       <label for="option${index}">${option}</label>
// // // // // // //     `;
// // // // // // //     optionDiv.addEventListener('change', () => {
// // // // // // //       document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
// // // // // // //       optionDiv.classList.add('selected');
// // // // // // //       nextBtn.disabled = false;
// // // // // // //     });
// // // // // // //     optionsContainer.appendChild(optionDiv);
// // // // // // //   });

// // // // // // //   // Restore previously selected answer
// // // // // // //   const selectedAnswer = userAnswers[currentQuestionIndex];
// // // // // // //   if (selectedAnswer) {
// // // // // // //     const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
// // // // // // //     if (radioInput) {
// // // // // // //       radioInput.checked = true;
// // // // // // //       radioInput.parentElement.classList.add('selected');
// // // // // // //       nextBtn.disabled = false;
// // // // // // //     }
// // // // // // //   }

// // // // // // //   // Update button states
// // // // // // //   prevBtn.disabled = currentQuestionIndex === 0;
// // // // // // //   skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
// // // // // // //   nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
// // // // // // // }

// // // // // // // // Load and display the current question
// // // // // // // async function loadQuestion() {
// // // // // // //   const mcqs = await fetchMCQs();
// // // // // // //   if (mcqs.length === 0) {
// // // // // // //     document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
// // // // // // //     return;
// // // // // // //   }
// // // // // // //   if (currentQuestionIndex < mcqs.length) {
// // // // // // //     renderMCQ(mcqs[currentQuestionIndex]);
// // // // // // //   } else {
// // // // // // //     displayQuizSummary(mcqs);
// // // // // // //   }
// // // // // // // }

// // // // // // // // Display quiz summary
// // // // // // // function displayQuizSummary(mcqs) {
// // // // // // //   let summary = `<p>Quiz completed!</p>
// // // // // // //                  <p>Your score: ${score} out of ${mcqs.length}</p>
// // // // // // //                  <h3>Summary:</h3>
// // // // // // //                  <ul>`;
// // // // // // //   mcqs.forEach((mcq, index) => {
// // // // // // //     const userAnswer = userAnswers[index] || "Not answered";
// // // // // // //     const isCorrect = userAnswer === mcq.correctAnswer;
// // // // // // //     summary += `<li>
// // // // // // //                   Question ${index + 1}: ${mcq.question} <br>
// // // // // // //                   Your Answer: ${userAnswer} <br>
// // // // // // //                   Correct Answer: ${mcq.correctAnswer} <br>
// // // // // // //                   <span class="${isCorrect ? 'text-success' : 'text-danger'}">
// // // // // // //                     ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
// // // // // // //                   </span>
// // // // // // //                 </li>`;
// // // // // // //   });
// // // // // // //   summary += `</ul>`;
// // // // // // //   document.getElementById('mcq-content').innerHTML = summary;
// // // // // // // }

// // // // // // // // Start countdown timer
// // // // // // // function startTimer(duration, display) {
// // // // // // //   let timer = duration, hours, minutes, seconds;
// // // // // // //   const interval = setInterval(() => {
// // // // // // //     hours = Math.floor(timer / 3600);
// // // // // // //     minutes = Math.floor((timer % 3600) / 60);
// // // // // // //     seconds = timer % 60;

// // // // // // //     hours = hours < 10 ? "0" + hours : hours;
// // // // // // //     minutes = minutes < 10 ? "0" + minutes : minutes;
// // // // // // //     seconds = seconds < 10 ? "0" + seconds : seconds;

// // // // // // //     display.textContent = `${hours}:${minutes}:${seconds}`;

// // // // // // //     if (--timer < 0) {
// // // // // // //       clearInterval(interval);
// // // // // // //       display.textContent = "Time's up!";
// // // // // // //       document.getElementById('next-btn').disabled = true;
// // // // // // //       document.getElementById('prev-btn').disabled = true;
// // // // // // //       document.getElementById('skip-btn').disabled = true;
// // // // // // //       document.getElementById('mcq-content').innerHTML = `
// // // // // // //         <p>Time's up! Quiz ended.</p>
// // // // // // //         <p>Your score: ${score} out of ${currentQuestionIndex}</p>
// // // // // // //       `;
// // // // // // //       alert("Quiz ended! Time's up.");
// // // // // // //     }
// // // // // // //   }, 1000);
// // // // // // // }

// // // // // // // // Handle Next button click
// // // // // // // document.getElementById('next-btn').addEventListener('click', async () => {
// // // // // // //   const selectedOption = document.querySelector('input[name="option"]:checked');
// // // // // // //   if (selectedOption) {
// // // // // // //     const mcqs = await fetchMCQs();
// // // // // // //     const currentMCQ = mcqs[currentQuestionIndex];
// // // // // // //     const userAnswer = selectedOption.value;
// // // // // // //     userAnswers[currentQuestionIndex] = userAnswer;
// // // // // // //     const isCorrect = userAnswer === currentMCQ.correctAnswer;
// // // // // // //     if (isCorrect) score++;
// // // // // // //     console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
// // // // // // //     currentQuestionIndex++;
// // // // // // //     loadQuestion();
// // // // // // //   }
// // // // // // // });

// // // // // // // // Handle Previous button click
// // // // // // // document.getElementById('prev-btn').addEventListener('click', async () => {
// // // // // // //   if (currentQuestionIndex > 0) {
// // // // // // //     currentQuestionIndex--;
// // // // // // //     loadQuestion();
// // // // // // //   }
// // // // // // // });

// // // // // // // // Handle Skip button click
// // // // // // // document.getElementById('skip-btn').addEventListener('click', async () => {
// // // // // // //   const mcqs = await fetchMCQs();
// // // // // // //   if (currentQuestionIndex < mcqs.length - 1) {
// // // // // // //     userAnswers[currentQuestionIndex] = null; // Mark as skipped
// // // // // // //     currentQuestionIndex++;
// // // // // // //     loadQuestion();
// // // // // // //   }
// // // // // // // });

// // // // // // // // Initialize quiz and timer
// // // // // // // window.onload = () => {
// // // // // // //   const oneHour = 60 * 60; // 1 hour in seconds
// // // // // // //   const timerTime = document.getElementById('timer');
// // // // // // //   startTimer(oneHour, timerTime);
// // // // // // //   loadQuestion();
// // // // // // // };
// // // // // // // xaiArtifact

// // // // // // // // Function to start test and prevent back navigation
// // // // // // // function startTest() {
// // // // // // //   // Replace current page in history with testpanel.html
// // // // // // //   window.location.replace('testpanel.html');
// // // // // // // }






// // // // // // AOS.init({
// // // // // //   duration: 1000,
// // // // // //   once: true
// // // // // // });

// // // // // // // Mock API response (replace with actual API fetch)
// // // // // // const mockMCQs = [
// // // // // //   {
// // // // // //     id: 1,
// // // // // //     question: "What is 2 + 2?",
// // // // // //     options: ["2", "3", "4", "5"],
// // // // // //     correctAnswer: "4"
// // // // // //   },
// // // // // //   {
// // // // // //     id: 2,
// // // // // //     question: "Which planet is known as the Red Planet?",
// // // // // //     options: ["Earth", "Mars", "Jupiter", "Venus"],
// // // // // //     correctAnswer: "Mars"
// // // // // //   }
// // // // // // ];

// // // // // // let currentQuestionIndex = 0;
// // // // // // let score = 0;
// // // // // // let userAnswers = []; // Track user answers for summary

// // // // // // // Fetch MCQs from backend API
// // // // // // async function fetchMCQs() {
// // // // // //   try {
// // // // // //     // Replace with your actual API endpoint
// // // // // //     /*
// // // // // //     const response = await fetch('https://your-api-endpoint.com/mcqs', {
// // // // // //       method: 'GET',
// // // // // //       headers: { 'Content-Type': 'application/json' }
// // // // // //     });
// // // // // //     if (!response.ok) throw new Error('Failed to fetch MCQs');
// // // // // //     const data = await response.json();
// // // // // //     return data.mcqs || data; // Adjust based on API response structure
// // // // // //     */
// // // // // //     return mockMCQs; // Mock data for development
// // // // // //   } catch (error) {
// // // // // //     console.error('Error fetching MCQs:', error);
// // // // // //     document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
// // // // // //     return [];
// // // // // //   }
// // // // // // }

// // // // // // // Render the current MCQ
// // // // // // function renderMCQ(mcq) {
// // // // // //   const questionText = document.getElementById('question-text');
// // // // // //   const optionsContainer = document.getElementById('options');
// // // // // //   const nextBtn = document.getElementById('next-btn');
// // // // // //   const prevBtn = document.getElementById('prev-btn');
// // // // // //   const skipBtn = document.getElementById('skip-btn');

// // // // // //   questionText.textContent = mcq.question;
// // // // // //   optionsContainer.innerHTML = '';

// // // // // //   mcq.options.forEach((option, index) => {
// // // // // //     const optionDiv = document.createElement('div');
// // // // // //     optionDiv.className = 'option';
// // // // // //     optionDiv.innerHTML = `
// // // // // //       <input type="radio" name="option" id="option${index}" value="${option}">
// // // // // //       <label for="option${index}">${option}</label>
// // // // // //     `;
// // // // // //     optionDiv.addEventListener('change', () => {
// // // // // //       document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
// // // // // //       optionDiv.classList.add('selected');
// // // // // //       nextBtn.disabled = false;
// // // // // //     });
// // // // // //     optionsContainer.appendChild(optionDiv);
// // // // // //   });

// // // // // //   // Restore previously selected answer
// // // // // //   const selectedAnswer = userAnswers[currentQuestionIndex];
// // // // // //   if (selectedAnswer) {
// // // // // //     const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
// // // // // //     if (radioInput) {
// // // // // //       radioInput.checked = true;
// // // // // //       radioInput.parentElement.classList.add('selected');
// // // // // //       nextBtn.disabled = false;
// // // // // //     }
// // // // // //   }

// // // // // //   // Update button states
// // // // // //   prevBtn.disabled = currentQuestionIndex === 0;
// // // // // //   skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
// // // // // //   nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
// // // // // // }

// // // // // // // Load and display the current question
// // // // // // async function loadQuestion() {
// // // // // //   const mcqs = await fetchMCQs();
// // // // // //   if (mcqs.length === 0) {
// // // // // //     document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
// // // // // //     return;
// // // // // //   }
// // // // // //   if (currentQuestionIndex < mcqs.length) {
// // // // // //     renderMCQ(mcqs[currentQuestionIndex]);
// // // // // //   } else {
// // // // // //     displayQuizSummary(mcqs);
// // // // // //   }
// // // // // // }

// // // // // // // Display quiz summary
// // // // // // function displayQuizSummary(mcqs) {
// // // // // //   let summary = `<p>Quiz completed!</p>
// // // // // //                  <p>Your score: ${score} out of ${mcqs.length}</p>
// // // // // //                  <h3>Summary:</h3>
// // // // // //                  <ul>`;
// // // // // //   mcqs.forEach((mcq, index) => {
// // // // // //     const userAnswer = userAnswers[index] || "Not answered";
// // // // // //     const isCorrect = userAnswer === mcq.correctAnswer;
// // // // // //     summary += `<li>
// // // // // //                   Question ${index + 1}: ${mcq.question} <br>
// // // // // //                   Your Answer: ${userAnswer} <br>
// // // // // //                   Correct Answer: ${mcq.correctAnswer} <br>
// // // // // //                   <span class="${isCorrect ? 'text-success' : 'text-danger'}">
// // // // // //                     ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
// // // // // //                   </span>
// // // // // //                 </li>`;
// // // // // //   });
// // // // // //   summary += `</ul>`;
// // // // // //   document.getElementById('mcq-content').innerHTML = summary;
// // // // // // }

// // // // // // // Start countdown timer
// // // // // // function startTimer(duration, display) {
// // // // // //   let timer = duration, hours, minutes, seconds;
// // // // // //   const interval = setInterval(() => {
// // // // // //     hours = Math.floor(timer / 3600);
// // // // // //     minutes = Math.floor((timer % 3600) / 60);
// // // // // //     seconds = timer % 60;

// // // // // //     hours = hours < 10 ? "0" + hours : hours;
// // // // // //     minutes = minutes < 10 ? "0" + minutes : minutes;
// // // // // //     seconds = seconds < 10 ? "0" + seconds : seconds;

// // // // // //     display.textContent = `${hours}:${minutes}:${seconds}`;

// // // // // //     if (--timer < 0) {
// // // // // //       clearInterval(interval);
// // // // // //       display.textContent = "Time's up!";
// // // // // //       document.getElementById('next-btn').disabled = true;
// // // // // //       document.getElementById('prev-btn').disabled = true;
// // // // // //       document.getElementById('skip-btn').disabled = true;
// // // // // //       document.getElementById('mcq-content').innerHTML = `
// // // // // //         <p>Time's up! Quiz ended.</p>
// // // // // //         <p>Your score: ${score} out of ${currentQuestionIndex}</p>
// // // // // //       `;
// // // // // //       alert("Quiz ended! Time's up.");
// // // // // //     }
// // // // // //   }, 1000);
// // // // // // }

// // // // // // // Handle Next button click
// // // // // // document.getElementById('next-btn')?.addEventListener('click', async () => {
// // // // // //   const selectedOption = document.querySelector('input[name="option"]:checked');
// // // // // //   if (selectedOption) {
// // // // // //     const mcqs = await fetchMCQs();
// // // // // //     const currentMCQ = mcqs[currentQuestionIndex];
// // // // // //     const userAnswer = selectedOption.value;
// // // // // //     userAnswers[currentQuestionIndex] = userAnswer;
// // // // // //     const isCorrect = userAnswer === currentMCQ.correctAnswer;
// // // // // //     if (isCorrect) score++;
// // // // // //     console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
// // // // // //     currentQuestionIndex++;
// // // // // //     loadQuestion();
// // // // // //   }
// // // // // // });

// // // // // // // Handle Previous button click
// // // // // // document.getElementById('prev-btn')?.addEventListener('click', async () => {
// // // // // //   if (currentQuestionIndex > 0) {
// // // // // //     currentQuestionIndex--;
// // // // // //     loadQuestion();
// // // // // //   }
// // // // // // });

// // // // // // // Handle Skip button click
// // // // // // document.getElementById('skip-btn')?.addEventListener('click', async () => {
// // // // // //   const mcqs = await fetchMCQs();
// // // // // //   if (currentQuestionIndex < mcqs.length - 1) {
// // // // // //     userAnswers[currentQuestionIndex] = null; // Mark as skipped
// // // // // //     currentQuestionIndex++;
// // // // // //     loadQuestion();
// // // // // //   }
// // // // // // });

// // // // // // // Function to start test (for index.html)
// // // // // // function startTest() {
// // // // // //   // Replace current page in history with testpanel.html
// // // // // //   window.location.replace('testpanel.html');
// // // // // // }

// // // // // // // Back-navigation prevention (for testpanel.html)
// // // // // // if (window.location.pathname.includes('testpanel.html')) {
// // // // // //   history.pushState(null, null, window.location.href);
// // // // // //   window.addEventListener('popstate', function(event) {
// // // // // //     history.pushState(null, null, window.location.href);
// // // // // //     alert('You cannot navigate back during the quiz.');
// // // // // //   });
// // // // // // }

// // // // // // // Initialize quiz and timer (for testpanel.html)
// // // // // // if (window.location.pathname.includes('testpanel.html')) {
// // // // // //   window.onload = () => {
// // // // // //     const oneHour = 60 * 60; // 1 hour in seconds
// // // // // //     const timerTime = document.getElementById('timer');
// // // // // //     startTimer(oneHour, timerTime);
// // // // // //     loadQuestion();
// // // // // //   };
// // // // // // }

// // browser overriding code
// AOS.init({
//   duration: 1000,
//   once: true
// });

// // Mock API response (replace with actual API fetch)
// const mockMCQs = [
//   {
//     id: 1,
//     question: "What is 2 + 2?",
//     options: ["2", "3", "4", "5"],
//     correctAnswer: "4"
//   },
//   {
//     id: 2,
//     question: "Which planet is known as the Red Planet?",
//     options: ["Earth", "Mars", "Jupiter", "Venus"],
//     correctAnswer: "Mars"
//   }
// ];

// let currentQuestionIndex = 0;
// let score = 0;
// let userAnswers = []; // Track user answers for summary

// // Fetch MCQs from backend API
// async function fetchMCQs() {
//   try {
//     // Replace with your actual API endpoint
//     /*
//     const response = await fetch('https://your-api-endpoint.com/mcqs', {
//       method: 'GET',
//       headers: { 'Content-Type': 'application/json' }
//     });
//     if (!response.ok) throw new Error('Failed to fetch MCQs');
//     const data = await response.json();
//     return data.mcqs || data; // Adjust based on API response structure
//     */
//     return mockMCQs; // Mock data for development
//   } catch (error) {
//     console.error('Error fetching MCQs:', error);
//     document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
//     return [];
//   }
// }

// // Render the current MCQ
// function renderMCQ(mcq) {
//   const questionText = document.getElementById('question-text');
//   const optionsContainer = document.getElementById('options');
//   const nextBtn = document.getElementById('next-btn');
//   const prevBtn = document.getElementById('prev-btn');
//   const skipBtn = document.getElementById('skip-btn');

//   questionText.textContent = mcq.question;
//   optionsContainer.innerHTML = '';

//   mcq.options.forEach((option, index) => {
//     const optionDiv = document.createElement('div');
//     optionDiv.className = 'option';
//     optionDiv.innerHTML = `
//       <input type="radio" name="option" id="option${index}" value="${option}">
//       <label for="option${index}">${option}</label>
//     `;
//     optionDiv.addEventListener('change', () => {
//       document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
//       optionDiv.classList.add('selected');
//       nextBtn.disabled = false;
//     });
//     optionsContainer.appendChild(optionDiv);
//   });

//   // Restore previously selected answer
//   const selectedAnswer = userAnswers[currentQuestionIndex];
//   if (selectedAnswer) {
//     const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
//     if (radioInput) {
//       radioInput.checked = true;
//       radioInput.parentElement.classList.add('selected');
//       nextBtn.disabled = false;
//     }
//   }

//   // Update button states
//   prevBtn.disabled = currentQuestionIndex === 0;
//   skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
//   nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
// }

// // Load and display the current question
// async function loadQuestion() {
//   const mcqs = await fetchMCQs();
//   if (mcqs.length === 0) {
//     document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
//     return;
//   }
//   if (currentQuestionIndex < mcqs.length) {
//     renderMCQ(mcqs[currentQuestionIndex]);
//   } else {
//     displayQuizSummary(mcqs);
//   }
// }

// // Display quiz summary
// function displayQuizSummary(mcqs) {
//   let summary = `<p>Quiz completed!</p>
//                  <p>Your score: ${score} out of ${mcqs.length}</p>
//                  <h3>Summary:</h3>
//                  <ul>`;
//   mcqs.forEach((mcq, index) => {
//     const userAnswer = userAnswers[index] || "Not answered";
//     const isCorrect = userAnswer === mcq.correctAnswer;
//     summary += `<li>
//                   Question ${index + 1}: ${mcq.question} <br>
//                   Your Answer: ${userAnswer} <br>
//                   Correct Answer: ${mcq.correctAnswer} <br>
//                   <span class="${isCorrect ? 'text-success' : 'text-danger'}">
//                     ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
//                   </span>
//                 </li>`;
//   });
//   summary += `</ul>`;
//   document.getElementById('mcq-content').innerHTML = summary;
// }

// // Start countdown timer
// function startTimer(duration, display) {
//   let timer = duration, hours, minutes, seconds;
//   const interval = setInterval(() => {
//     hours = Math.floor(timer / 3600);
//     minutes = Math.floor((timer % 3600) / 60);
//     seconds = timer % 60;

//     hours = hours < 10 ? "0" + hours : hours;
//     minutes = minutes < 10 ? "0" + minutes : minutes;
//     seconds = seconds < 10 ? "0" + seconds : seconds;

//     display.textContent = `${hours}:${minutes}:${seconds}`;

//     if (--timer < 0) {
//       clearInterval(interval);
//       display.textContent = "Time's up!";
//       document.getElementById('next-btn').disabled = true;
//       document.getElementById('prev-btn').disabled = true;
//       document.getElementById('skip-btn').disabled = true;
//       document.getElementById('mcq-content').innerHTML = `
//         <p>Time's up! Quiz ended.</p>
//         <p>Your score: ${score} out of ${currentQuestionIndex}</p>
//       `;
//       alert("Quiz ended! Time's up.");
//     }
//   }, 1000);
// }

// // Handle Next button click
// document.getElementById('next-btn')?.addEventListener('click', async () => {
//   const selectedOption = document.querySelector('input[name="option"]:checked');
//   if (selectedOption) {
//     const mcqs = await fetchMCQs();
//     const currentMCQ = mcqs[currentQuestionIndex];
//     const userAnswer = selectedOption.value;
//     userAnswers[currentQuestionIndex] = userAnswer;
//     const isCorrect = userAnswer === currentMCQ.correctAnswer;
//     if (isCorrect) score++;
//     console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
//     currentQuestionIndex++;
//     loadQuestion();
//   }
// });

// // Handle Previous button click
// document.getElementById('prev-btn')?.addEventListener('click', async () => {
//   if (currentQuestionIndex > 0) {
//     currentQuestionIndex--;
//     loadQuestion();
//   }
// });

// // Handle Skip button click
// document.getElementById('skip-btn')?.addEventListener('click', async () => {
//   const mcqs = await fetchMCQs();
//   if (currentQuestionIndex < mcqs.length - 1) {
//     userAnswers[currentQuestionIndex] = null; // Mark as skipped
//     currentQuestionIndex++;
//     loadQuestion();
//   }
// });

// // Function to start test (for index.html)
// function startTest() {
//   // Replace current page in history with testpanel.html
//   window.location.replace('testpanel.html');
// }

// // Page-specific logic for testpanel.html
// if (window.location.pathname.includes('testpanel.html')) {
//   // Back-navigation prevention
//   history.pushState(null, null, window.location.href);
//   window.addEventListener('popstate', function(event) {
//     history.pushState(null, null, window.location.href);
//     alert('You cannot navigate back during the quiz.');
//   });

//   // Prevent page refresh
//   window.addEventListener('beforeunload', function(event) {
//     // Standard message for confirmation dialog (browsers may override)
//     const message = 'Refreshing the page will end the quiz and your progress will be lost. Are you sure?';
//     event.returnValue = message; // For most browsers
//     return message; // For some older browsers
//   });

//   // Initialize quiz and timer
//   window.onload = () => {
//     const oneHour = 60 * 60; // 1 hour in seconds
//     const timerTime = document.getElementById('timer');
//     startTimer(oneHour, timerTime);
//     loadQuestion();
//   };
// }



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
  const prevBtn = document.getElementById('prev-btn');
  const skipBtn = document.getElementById('skip-btn');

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

  // Restore previously selected answer
  const selectedAnswer = userAnswers[currentQuestionIndex];
  if (selectedAnswer) {
    const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
    if (radioInput) {
      radioInput.checked = true;
      radioInput.parentElement.classList.add('selected');
      nextBtn.disabled = false;
    }
  }

  // Update button states
  prevBtn.disabled = currentQuestionIndex === 0;
  skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
  nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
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
                    ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
                  </span>
                </li>`;
  });
  summary += `</ul>`;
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
      document.getElementById('prev-btn').disabled = true;
      document.getElementById('skip-btn').disabled = true;
      document.getElementById('mcq-content').innerHTML = `
        <p>Time's up! Quiz ended.</p>
        <p>Your score: ${score} out of ${currentQuestionIndex}</p>
      `;
      alert("Quiz ended! Time's up.");
    }
  }, 1000);
}

// Handle Next button click
document.getElementById('next-btn')?.addEventListener('click', async () => {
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

// Handle Previous button click
document.getElementById('prev-btn')?.addEventListener('click', async () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
  }
});

// Handle Skip button click
document.getElementById('skip-btn')?.addEventListener('click', async () => {
  const mcqs = await fetchMCQs();
  if (currentQuestionIndex < mcqs.length - 1) {
    userAnswers[currentQuestionIndex] = null; // Mark as skipped
    currentQuestionIndex++;
    loadQuestion();
  }
});

// Function to start test (for index.html)
function startTest() {
  // Replace current page in history with testpanel.html
  window.location.replace('testpanel.html');
}

// Page-specific logic for testpanel.html
if (window.location.pathname.includes('testpanel.html')) {
  // Back-navigation prevention
  history.pushState(null, null, window.location.href);
  window.addEventListener('popstate', function(event) {
    history.pushState(null, null, window.location.href);
    alert('You cannot navigate back during the quiz.');
  });

  // Prevent page refresh via keyboard shortcuts
  document.addEventListener('keydown', function(event) {
    // Block F5
    if (event.key === 'F5') {
      event.preventDefault();
      alert('Refreshing the page will end the quiz and your progress will be lost. Please continue with the quiz.');
    }
    // Block Ctrl+R (Windows) or Cmd+R (Mac)
    if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
      event.preventDefault();
      alert('Refreshing the page will end the quiz and your progress will be lost. Please continue with the quiz.');
    }
  });

  // Initialize quiz and timer
  window.onload = () => {
    const oneHour = 60 * 60; // 1 hour in seconds
    const timerTime = document.getElementById('timer');
    startTimer(oneHour, timerTime);
    loadQuestion();
  };
}



// AOS.init({
//   duration: 1000,
//   once: true
// });

// // Mock API response (replace with actual API fetch)
// const mockMCQs = [
//   {
//     id: 1,
//     question: "What is 2 + 2?",
//     options: ["2", "3", "4", "5"],
//     correctAnswer: "4"
//   },
//   {
//     id: 2,
//     question: "Which planet is known as the Red Planet?",
//     options: ["Earth", "Mars", "Jupiter", "Venus"],
//     correctAnswer: "Mars"
//   }
// ];

// let currentQuestionIndex = 0;
// let score = 0;
// let userAnswers = []; // Track user answers for summary

// // Fetch MCQs from backend API
// async function fetchMCQs() {
//   try {
//     // Replace with your actual API endpoint
//     /*
//     const response = await fetch('https://your-api-endpoint.com/mcqs', {
//       method: 'GET',
//       headers: { 'Content-Type': 'application/json' }
//     });
//     if (!response.ok) throw new Error('Failed to fetch MCQs');
//     const data = await response.json();
//     return data.mcqs || data; // Adjust based on API response structure
//     */
//     return mockMCQs; // Mock data for development
//   } catch (error) {
//     console.error('Error fetching MCQs:', error);
//     document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
//     return [];
//   }
// }

// // Render the current MCQ
// function renderMCQ(mcq) {
//   const questionText = document.getElementById('question-text');
//   const optionsContainer = document.getElementById('options');
//   const nextBtn = document.getElementById('next-btn');
//   const prevBtn = document.getElementById('prev-btn');
//   const skipBtn = document.getElementById('skip-btn');

//   questionText.textContent = mcq.question;
//   optionsContainer.innerHTML = '';

//   mcq.options.forEach((option, index) => {
//     const optionDiv = document.createElement('div');
//     optionDiv.className = 'option';
//     optionDiv.innerHTML = `
//       <input type="radio" name="option" id="option${index}" value="${option}">
//       <label for="option${index}">${option}</label>
//     `;
//     optionDiv.addEventListener('change', () => {
//       document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
//       optionDiv.classList.add('selected');
//       nextBtn.disabled = false;
//     });
//     optionsContainer.appendChild(optionDiv);
//   });

//   // Restore previously selected answer
//   const selectedAnswer = userAnswers[currentQuestionIndex];
//   if (selectedAnswer) {
//     const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
//     if (radioInput) {
//       radioInput.checked = true;
//       radioInput.parentElement.classList.add('selected');
//       nextBtn.disabled = false;
//     }
//   }

//   // Update button states
//   prevBtn.disabled = currentQuestionIndex === 0;
//   skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
//   nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
// }

// // Load and display the current question
// async function loadQuestion() {
//   const mcqs = await fetchMCQs();
//   if (mcqs.length === 0) {
//     document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
//     return;
//   }
//   if (currentQuestionIndex < mcqs.length) {
//     renderMCQ(mcqs[currentQuestionIndex]);
//   } else {
//     displayQuizSummary(mcqs);
//   }
// }

// // Display quiz summary
// function displayQuizSummary(mcqs) {
//   let summary = `<p>Quiz completed!</p>
//                  <p>Your score: ${score} out of ${mcqs.length}</p>
//                  <h3>Summary:</h3>
//                  <ul>`;
//   mcqs.forEach((mcq, index) => {
//     const userAnswer = userAnswers[index] || "Not answered";
//     const isCorrect = userAnswer === mcq.correctAnswer;
//     summary += `<li>
//                   Question ${index + 1}: ${mcq.question} <br>
//                   Your Answer: ${userAnswer} <br>
//                   Correct Answer: ${mcq.correctAnswer} <br>
//                   <span class="${isCorrect ? 'text-success' : 'text-danger'}">
//                     ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
//                   </span>
//                 </li>`;
//   });
//   summary += `</ul>`;
//   document.getElementById('mcq-content').innerHTML = summary;
// }

// // Start countdown timer
// function startTimer(duration, display) {
//   let timer = duration, hours, minutes, seconds;
//   const interval = setInterval(() => {
//     hours = Math.floor(timer / 3600);
//     minutes = Math.floor((timer % 3600) / 60);
//     seconds = timer % 60;

//     hours = hours < 10 ? "0" + hours : hours;
//     minutes = minutes < 10 ? "0" + minutes : minutes;
//     seconds = seconds < 10 ? "0" + seconds : seconds;

//     display.textContent = `${hours}:${minutes}:${seconds}`;

//     if (--timer < 0) {
//       clearInterval(interval);
//       display.textContent = "Time's up!";
//       document.getElementById('next-btn').disabled = true;
//       document.getElementById('prev-btn').disabled = true;
//       document.getElementById('skip-btn').disabled = true;
//       document.getElementById('mcq-content').innerHTML = `
//         <p>Time's up! Quiz ended.</p>
//         <p>Your score: ${score} out of ${currentQuestionIndex}</p>
//       `;
//       alert("Quiz ended! Time's up.");
//     }
//   }, 1000);
// }

// // Handle Next button click
// document.getElementById('next-btn')?.addEventListener('click', async () => {
//   const selectedOption = document.querySelector('input[name="option"]:checked');
//   if (selectedOption) {
//     const mcqs = await fetchMCQs();
//     const currentMCQ = mcqs[currentQuestionIndex];
//     const userAnswer = selectedOption.value;
//     userAnswers[currentQuestionIndex] = userAnswer;
//     const isCorrect = userAnswer === currentMCQ.correctAnswer;
//     if (isCorrect) score++;
//     console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
//     currentQuestionIndex++;
//     loadQuestion();
//   }
// });

// // Handle Previous button click
// document.getElementById('prev-btn')?.addEventListener('click', async () => {
//   if (currentQuestionIndex > 0) {
//     currentQuestionIndex--;
//     loadQuestion();
//   }
// });

// // Handle Skip button click
// document.getElementById('skip-btn')?.addEventListener('click', async () => {
//   const mcqs = await fetchMCQs();
//   if (currentQuestionIndex < mcqs.length - 1) {
//     userAnswers[currentQuestionIndex] = null; // Mark as skipped
//     currentQuestionIndex++;
//     loadQuestion();
//   }
// });

// // Function to start test (for index.html)
// function startTest() {
//   // Replace current page in history with testpanel.html
//   window.location.replace('testpanel.html');
// }

// // Page-specific logic for testpanel.html
// if (window.location.pathname.includes('testpanel.html')) {
//   // Back-navigation prevention
//   history.pushState(null, null, window.location.href);
//   window.addEventListener('popstate', function(event) {
//     history.pushState(null, null, window.location.href);
//     alert('You cannot navigate back during the quiz.');
//   });

//   // Prevent page refresh via keyboard shortcuts
//   document.addEventListener('keydown', function(event) {
//     // Block F5
//     if (event.key === 'F5') {
//       event.preventDefault();
//       // Trigger Bootstrap modal
//       const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
//       refreshModal.show();
//     }
//     // Block Ctrl+R (Windows) or Cmd+R (Mac)
//     if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
//       event.preventDefault();
//       // Trigger Bootstrap modal
//       const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
//       refreshModal.show();
//     }
//   });

//   // Fallback for refresh button (minimal beforeunload)
//   window.addEventListener('beforeunload', function(event) {
//     // Minimal message (browsers may ignore or override)
//     event.returnValue = '';
//     // Trigger Bootstrap modal immediately
//     const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
//     refreshModal.show();
//   });

//   // Initialize quiz and timer
//   window.onload = () => {
//     const oneHour = 60 * 60; // 1 hour in seconds
//     const timerTime = document.getElementById('timer');
//     startTimer(oneHour, timerTime);
//     loadQuestion();
//   };
// }



// // AOS.init({
// //   duration: 1000,
// //   once: true
// // });

// // // Mock API response (replace with actual API fetch)
// // const mockMCQs = [
// //   {
// //     id: 1,
// //     question: "What is 2 + 2?",
// //     options: ["2", "3", "4", "5"],
// //     correctAnswer: "4"
// //   },
// //   {
// //     id: 2,
// //     question: "Which planet is known as the Red Planet?",
// //     options: ["Earth", "Mars", "Jupiter", "Venus"],
// //     correctAnswer: "Mars"
// //   }
// // ];

// // let currentQuestionIndex = 0;
// // let score = 0;
// // let userAnswers = []; // Track user answers for summary

// // // Fetch MCQs from backend API
// // async function fetchMCQs() {
// //   try {
// //     // Replace with your actual API endpoint
// //     /*
// //     const response = await fetch('https://your-api-endpoint.com/mcqs', {
// //       method: 'GET',
// //       headers: { 'Content-Type': 'application/json' }
// //     });
// //     if (!response.ok) throw new Error('Failed to fetch MCQs');
// //     const data = await response.json();
// //     return data.mcqs || data; // Adjust based on API response structure
// //     */
// //     return mockMCQs; // Mock data for development
// //   } catch (error) {
// //     console.error('Error fetching MCQs:', error);
// //     document.getElementById('mcq-content').innerHTML = '<p>Error loading questions. Please try again later.</p>';
// //     return [];
// //   }
// // }

// // // Render the current MCQ
// // function renderMCQ(mcq) {
// //   const questionText = document.getElementById('question-text');
// //   const optionsContainer = document.getElementById('options');
// //   const nextBtn = document.getElementById('next-btn');
// //   const prevBtn = document.getElementById('prev-btn');
// //   const skipBtn = document.getElementById('skip-btn');

// //   questionText.textContent = mcq.question;
// //   optionsContainer.innerHTML = '';

// //   mcq.options.forEach((option, index) => {
// //     const optionDiv = document.createElement('div');
// //     optionDiv.className = 'option';
// //     optionDiv.innerHTML = `
// //       <input type="radio" name="option" id="option${index}" value="${option}">
// //       <label for="option${index}">${option}</label>
// //     `;
// //     optionDiv.addEventListener('change', () => {
// //       document.querySelectorAll('.option').forEach(div => div.classList.remove('selected'));
// //       optionDiv.classList.add('selected');
// //       nextBtn.disabled = false;
// //     });
// //     optionsContainer.appendChild(optionDiv);
// //   });

// //   // Restore previously selected answer
// //   const selectedAnswer = userAnswers[currentQuestionIndex];
// //   if (selectedAnswer) {
// //     const radioInput = optionsContainer.querySelector(`input[value="${selectedAnswer}"]`);
// //     if (radioInput) {
// //       radioInput.checked = true;
// //       radioInput.parentElement.classList.add('selected');
// //       nextBtn.disabled = false;
// //     }
// //   }

// //   // Update button states
// //   prevBtn.disabled = currentQuestionIndex === 0;
// //   skipBtn.disabled = currentQuestionIndex === mockMCQs.length - 1;
// //   nextBtn.disabled = !optionsContainer.querySelector('input[name="option"]:checked');
// // }

// // // Load and display the current question
// // async function loadQuestion() {
// //   const mcqs = await fetchMCQs();
// //   if (mcqs.length === 0) {
// //     document.getElementById('mcq-content').innerHTML = '<p>No questions available.</p>';
// //     return;
// //   }
// //   if (currentQuestionIndex < mcqs.length) {
// //     renderMCQ(mcqs[currentQuestionIndex]);
// //   } else {
// //     displayQuizSummary(mcqs);
// //   }
// // }

// // // Display quiz summary
// // function displayQuizSummary(mcqs) {
// //   let summary = `<p>Quiz completed!</p>
// //                  <p>Your score: ${score} out of ${mcqs.length}</p>
// //                  <h3>Summary:</h3>
// //                  <ul>`;
// //   mcqs.forEach((mcq, index) => {
// //     const userAnswer = userAnswers[index] || "Not answered";
// //     const isCorrect = userAnswer === mcq.correctAnswer;
// //     summary += `<li>
// //                   Question ${index + 1}: ${mcq.question} <br>
// //                   Your Answer: ${userAnswer} <br>
// //                   Correct Answer: ${mcq.correctAnswer} <br>
// //                   <span class="${isCorrect ? 'text-success' : 'text-danger'}">
// //                     ${isCorrect ? 'Correct' : userAnswer === "Not answered" ? 'Skipped' : 'Incorrect'}
// //                   </span>
// //                 </li>`;
// //   });
// //   summary += `</ul>`;
// //   document.getElementById('mcq-content').innerHTML = summary;
// // }

// // // Start countdown timer
// // function startTimer(duration, display) {
// //   let timer = duration, hours, minutes, seconds;
// //   const interval = setInterval(() => {
// //     hours = Math.floor(timer / 3600);
// //     minutes = Math.floor((timer % 3600) / 60);
// //     seconds = timer % 60;

// //     hours = hours < 10 ? "0" + hours : hours;
// //     minutes = minutes < 10 ? "0" + minutes : minutes;
// //     seconds = seconds < 10 ? "0" + seconds : seconds;

// //     display.textContent = `${hours}:${minutes}:${seconds}`;

// //     if (--timer < 0) {
// //       clearInterval(interval);
// //       display.textContent = "Time's up!";
// //       document.getElementById('next-btn').disabled = true;
// //       document.getElementById('prev-btn').disabled = true;
// //       document.getElementById('skip-btn').disabled = true;
// //       document.getElementById('mcq-content').innerHTML = `
// //         <p>Time's up! Quiz ended.</p>
// //         <p>Your score: ${score} out of ${currentQuestionIndex}</p>
// //       `;
// //       alert("Quiz ended! Time's up.");
// //     }
// //   }, 1000);
// // }

// // // Handle Next button click
// // document.getElementById('next-btn')?.addEventListener('click', async () => {
// //   const selectedOption = document.querySelector('input[name="option"]:checked');
// //   if (selectedOption) {
// //     const mcqs = await fetchMCQs();
// //     const currentMCQ = mcqs[currentQuestionIndex];
// //     const userAnswer = selectedOption.value;
// //     userAnswers[currentQuestionIndex] = userAnswer;
// //     const isCorrect = userAnswer === currentMCQ.correctAnswer;
// //     if (isCorrect) score++;
// //     console.log(`Question ${currentMCQ.id}: Selected: ${userAnswer}, Correct: ${currentMCQ.correctAnswer}, Score: ${score}`);
// //     currentQuestionIndex++;
// //     loadQuestion();
// //   }
// // });

// // // Handle Previous button click
// // document.getElementById('prev-btn')?.addEventListener('click', async () => {
// //   if (currentQuestionIndex > 0) {
// //     currentQuestionIndex--;
// //     loadQuestion();
// //   }
// // });

// // // Handle Skip button click
// // document.getElementById('skip-btn')?.addEventListener('click', async () => {
// //   const mcqs = await fetchMCQs();
// //   if (currentQuestionIndex < mcqs.length - 1) {
// //     userAnswers[currentQuestionIndex] = null; // Mark as skipped
// //     currentQuestionIndex++;
// //     loadQuestion();
// //   }
// // });

// // // Function to start test (for index.html)
// // function startTest() {
// //   // Replace current page in history with testpanel.html
// //   window.location.replace('testpanel.html');
// // }

// // // Page-specific logic for testpanel.html
// // if (window.location.pathname.includes('testpanel.html')) {
// //   // Back-navigation prevention
// //   history.pushState(null, null, window.location.href);
// //   window.addEventListener('popstate', function(event) {
// //     history.pushState(null, null, window.location.href);
// //     alert('You cannot navigate back during the quiz.');
// //   });

// //   // Prevent page refresh via keyboard shortcuts
// //   document.addEventListener('keydown', function(event) {
// //     // Block F5 and Ctrl+F5
// //     if (event.key === 'F5' || (event.ctrlKey && event.key === 'F5')) {
// //       event.preventDefault();
// //       const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
// //       refreshModal.show();
// //     }
// //     // Block Ctrl+R (Windows/Linux) or Cmd+R (Mac)
// //     if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
// //       event.preventDefault();
// //       const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
// //       refreshModal.show();
// //     }
// //     // Block Ctrl+Shift+R (hard refresh)
// //     if (event.ctrlKey && event.shiftKey && event.key === 'R') {
// //       event.preventDefault();
// //       const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
// //       refreshModal.show();
// //     }
// //   });

// //   // Fallback for refresh button and other refresh methods
// //   window.addEventListener('beforeunload', function(event) {
// //     // Minimal trigger for browser dialog
// //     event.returnValue = '';
// //     // Show modal immediately
// //     const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
// //     refreshModal.show();
// //   });

// //   // Disable context menu to prevent refresh via right-click
// //   document.addEventListener('contextmenu', function(event) {
// //     event.preventDefault();
// //     const refreshModal = new bootstrap.Modal(document.getElementById('refreshWarningModal'));
// //     refreshModal.show();
// //   });

// //   // Initialize quiz and timer
// //   window.onload = () => {
// //     const oneHour = 60 * 60; // 1 hour in seconds
// //     const timerTime = document.getElementById('timer');
// //     startTimer(oneHour, timerTime);
// //     loadQuestion();
// //   };
// // }