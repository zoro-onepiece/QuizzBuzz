document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS
  AOS.init();

  // Shared storage for MCQs, students, quiz settings, and reviews
  let mcqs = JSON.parse(localStorage.getItem('mcqs')) || [];
  let students = JSON.parse(localStorage.getItem('students')) || [];
  let quizSettings = JSON.parse(localStorage.getItem('quizSettings')) || { quizDuration: 60 }; // Default 1 minute
  let reviews = JSON.parse(localStorage.getItem('reviews')) || [];
  let isAdmin = false;

  // Admin Panel Functions
  function saveMcq() {
      const mcq = {
          id: document.getElementById('mcqId').value || Date.now(),
          question: document.getElementById('question').value,
          options: [
              document.getElementById('option1').value,
              document.getElementById('option2').value,
              document.getElementById('option3').value,
              document.getElementById('option4').value
          ],
          correctAnswer: parseInt(document.getElementById('correctAnswer').value)
      };

      const index = mcqs.findIndex(m => m.id == mcq.id);
      if (index !== -1) {
          mcqs[index] = mcq;
      } else {
          mcqs.push(mcq);
      }

      quizSettings.quizDuration = parseInt(document.getElementById('quizDuration').value) * 60;
      localStorage.setItem('mcqs', JSON.stringify(mcqs));
      localStorage.setItem('quizSettings', JSON.stringify(quizSettings));
      document.getElementById('addMcqModal').querySelector('form')?.reset();
      bootstrap.Modal.getInstance(document.getElementById('addMcqModal')).hide();
      loadMcqs();
  }

  function loadMcqs() {
      const tbody = document.getElementById('mcqTableBody');
      if (!tbody) return;
      tbody.innerHTML = '';
      mcqs.forEach(mcq => {
          const row = document.createElement('tr');
          row.innerHTML = `
              <td>${mcq.id}</td>
              <td>${mcq.question}</td>
              <td>${mcq.options.join(', ')}</td>
              <td>Option ${mcq.correctAnswer}</td>
              <td>
                  <button class="btn btn-sm btn-warning" onclick="editMcq(${mcq.id})">Edit</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteMcq(${mcq.id})">Delete</button>
              </td>
          `;
          tbody.appendChild(row);
      });
  }

  function editMcq(id) {
      const mcq = mcqs.find(m => m.id == id);
      if (!mcq) return;
      document.getElementById('mcqId').value = mcq.id;
      document.getElementById('question').value = mcq.question;
      document.getElementById('option1').value = mcq.options[0];
      document.getElementById('option2').value = mcq.options[1];
      document.getElementById('option3').value = mcq.options[2];
      document.getElementById('option4').value = mcq.options[3];
      document.getElementById('correctAnswer').value = mcq.correctAnswer;
      document.getElementById('quizDuration').value = quizSettings.quizDuration / 60;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('addMcqModal')).show();
  }

  function deleteMcq(id) {
      mcqs = mcqs.filter(m => m.id != id);
      localStorage.setItem('mcqs', JSON.stringify(mcqs));
      loadMcqs();
  }

  function saveStudent() {
      const student = {
          id: document.getElementById('studentId').value || Date.now(),
          name: document.getElementById('studentName').value,
          username: document.getElementById('studentUsername').value,
          email: document.getElementById('studentEmail').value,
          regNumber: document.getElementById('studentRegNumber').value || `REG-${Date.now()}`
      };

      const index = students.findIndex(s => s.id == student.id);
      if (index !== -1) {
          students[index] = student;
      } else {
          students.push(student);
      }

<<<<<<< HEAD
    async function saveQuestion() {
        const type = document.getElementById('questionType').value;
        let correctAnswerValue;
        const options = [];
        // Only add options for MCQ and TrueFalse
        if (type === 'MCQ' || type === 'TrueFalse') {
            for (let i = 0; i < optionCount; i++) {
                const optionText = document.getElementById(`optionText${i}`).value;
                const optionId = document.getElementById(`optionId${i}`).value;
                options.push({
                    Option_Text: optionText,
                    Option_ID: optionId ? parseInt(optionId) : undefined
                });
            }
            // Get the selected option index
            const selectedIndex = parseInt(document.getElementById('correctAnswer').value);
            // After options are created, get the correct option's ID
            correctAnswerValue = options[selectedIndex] && options[selectedIndex].Option_ID
                ? options[selectedIndex].Option_ID
                : selectedIndex; // fallback for new options
        } else if (type === 'QuestionAnswer') {
            correctAnswerValue = '';
        }
        const question = {
            Quiz_ID: currentQuizId,
            Type: type,
            Statement: document.getElementById('questionText').value,
            Correct_Answer: correctAnswerValue,
            Marks: parseInt(document.getElementById('marks').value)
        };
        try {
            const response = await fetch('/api/crud/questions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, options })
            });
            if (!response.ok) throw new Error('Failed to save question');
            bootstrap.Modal.getInstance(document.getElementById('addQuestionModal')).hide();
            loadQuestions();
        } catch (error) {
            console.error('Error saving question:', error);
            alert('Failed to save question');
        }
    }

    async function loadQuestions() {
        const tbody = document.getElementById('questionTableBody');
        if (!tbody) return;
        const urlParams = new URLSearchParams(window.location.search);
        currentQuizId = parseInt(urlParams.get('quizId'));
        try {
            const response = await fetch(`/api/crud/questions/quiz/${currentQuizId}`);
            const data = await response.json();
            questions = data;
            tbody.innerHTML = '';
            data.forEach((item, index) => {
                // Find the correct answer text by matching option_ID
                let correctAnswerText = 'N/A';
                if (item.options && item.options.length > 0) {
                    const correctOption = item.options.find(o => o.option_ID == item.question.correct_Answer);
                    correctAnswerText = correctOption ? correctOption.option_Text : item.question.correct_Answer;
                } else if (item.question.type === 'TrueFalse') {
                    correctAnswerText = item.question.correct_Answer == 0 ? 'True' : 'False';
                }
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.question.quiz_ID}</td>
                    <td>${item.question.type}</td>
                    <td>${item.question.statement}</td>
                    <td>${item.options && item.options.length > 0 ? item.options.map(o => o.option_Text).join(', ') : 'N/A'}</td>
                    <td>${correctAnswerText}</td>
                    <td>${item.question.marks}</td>
                    <td>
                        <button class="btn btn-sm btn-warning btn-action-table" onclick="editQuestion(${item.question.question_ID})">Edit</button>
                        <button class="btn btn-sm btn-danger btn-action-table" onclick="deleteQuestion(${item.question.question_ID})">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading questions:', error);
            alert('Failed to load questions');
        }
    }

    async function editQuestion(id) {
        try {
            const response = await fetch(`/api/crud/questions/${id}`);
            const data = await response.json();
            const question = data.question;
            document.getElementById('questionId').value = question.question_ID;
            document.getElementById('questionType').value = question.Type;
            document.getElementById('questionText').value = question.statement;
            document.getElementById('marks').value = question.marks;
            updateQuestionForm();
            const optionInputs = document.getElementById('optionInputs');
            optionInputs.innerHTML = '';
            optionCount = 0;
            data.options.forEach((opt, index) => {
                addOptionInput(opt.option_Text);
                document.getElementById(`optionId${index}`).value = opt.option_ID;
                document.getElementById(`optionQuestionId${index}`).value = opt.question_ID;
                optionCount = index + 1;
            });
            // Set correct answer select to the correct option index
            if (question.Type === 'MCQ' || question.Type === 'TrueFalse') {
                const correctIndex = data.options.findIndex(o => o.option_ID == question.correct_Answer);
                document.getElementById('correctAnswer').value = correctIndex;
            }
            bootstrap.Modal.getOrCreateInstance(document.getElementById('addQuestionModal')).show();
        } catch (error) {
            console.error('Error editing question:', error);
            alert('Failed to edit question');
        }
    }
=======
      localStorage.setItem('students', JSON.stringify(students));
      document.getElementById('addStudentModal').querySelector('form')?.reset();
      bootstrap.Modal.getInstance(document.getElementById('addStudentModal')).hide();
      loadStudents();
  }

  function loadStudents() {
      const tbody = document.getElementById('studentTableBody');
      if (!tbody) return;
      tbody.innerHTML = '';
      students.forEach(student => {
          const row = document.createElement('tr');
          row.innerHTML = `
              <td>${student.regNumber}</td>
              <td>${student.username}</td>
              <td>${student.name}</td>
              <td>${student.email}</td>
              <td>
                  <button class="btn btn-sm btn-warning" onclick="editStudent(${student.id})">Edit</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
              </td>
          `;
          tbody.appendChild(row);
      });
  }

  function editStudent(id) {
      const student = students.find(s => s.id == id);
      if (!student) return;
      document.getElementById('studentId').value = student.id;
      document.getElementById('studentName').value = student.name;
      document.getElementById('studentUsername').value = student.username;
      document.getElementById('studentEmail').value = student.email;
      document.getElementById('studentRegNumber').value = student.regNumber;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('addStudentModal')).show();
  }
>>>>>>> e9ee4527c882eca776b0901c915aef21b62ee8da

  function deleteStudent(id) {
      students = students.filter(s => s.id != id);
      localStorage.setItem('students', JSON.stringify(students));
      loadStudents();
  }

  // Student Panel Functions
  function startTest() {
      window.location.href = 'testpanel.html';
  }

<<<<<<< HEAD
    async function loadQuizzes() {
        const tbody = document.getElementById('quizTableBody');
        if (!tbody) return;
        try {
            const response = await fetch('/api/crud/quizzes');
            const quizzes = await response.json();
            tbody.innerHTML = '';
            quizzes.forEach(quiz => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${quiz.quiz_ID}</td>
                    <td>${quiz.Title || quiz.title}</td>
                    <td>${quiz.creation_Date}</td>
                    <td>${quiz.start_Time}</td>
                    <td>${quiz.end_Time}</td>
                    <td>${quiz.no_of_Attempts}</td>
                    <td>${quiz.total_Marks}</td>
                    <td>${quiz.is_published}</td>
                    <td>
                        <button class="btn btn-sm btn-warning btn-action-table" onclick="editQuiz(${quiz.quiz_ID})">Edit</button>
                        <button class="btn btn-sm btn-danger btn-action-table" onclick="deleteQuiz(${quiz.quiz_ID})">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error loading quizzes:', error);
            alert('Failed to load quizzes');
        }
    }
=======
  // Review Page Functions
  function submitReview() {
      const name = document.getElementById('reviewerName').value.trim();
      const rating = parseInt(document.getElementById('rating').value);
      const comment = document.getElementById('reviewText').value.trim();
>>>>>>> e9ee4527c882eca776b0901c915aef21b62ee8da

      if (!name || rating === 0 || !comment) {
          alert('Please fill in all fields and select a star rating.');
          return;
      }

      const review = {
          id: Date.now(),
          name,
          rating,
          comment,
          platform: 'Website',
          date: new Date().toLocaleString()
      };

      reviews.push(review);
      localStorage.setItem('reviews', JSON.stringify(reviews));
      document.getElementById('reviewerName').value = '';
      document.getElementById('reviewText').value = '';
      document.getElementById('rating').value = '0';
      document.querySelectorAll('#starRating .star').forEach(star => star.classList.remove('selected'));
      loadReviews();
  }

<<<<<<< HEAD
    function getActiveQuizIdForTestPanel() {
        // TEMPORARY: Always return Quiz_ID=1 for testing. Replace with dynamic logic after login/signup is implemented.
        return 1;
    }

    function startQuiz() {
        // Use the temporary function to get the quiz ID
        const quizId = getActiveQuizIdForTestPanel();
        fetch(`/api/crud/quizzes/${quizId}`)
            .then(response => response.json())
            .then(quiz => {
                const now = new Date();
                const start = new Date(quiz.start_Time);
                const end = new Date(quiz.end_Time);
                
                // Check if quiz is active (current time between start and end)
                if (now < start) {
                    alert(`This quiz is not yet active. It will start on ${formatDateTime(start)}`);
                    return;
                }
                
                if (now > end) {
                    alert(`This quiz has ended on ${formatDateTime(end)}`);
                    return;
                }
                
                // Calculate remaining time (in seconds)
                timeLeft = Math.max(0, Math.floor((end - now) / 1000));
                
                // Display quiz time information
                document.getElementById('quiz-time-info').textContent = 
                    `Start: ${formatDateTime(start)} | End: ${formatDateTime(end)}`;
                
                fetch(`/api/crud/questions/quiz/${quiz.quiz_ID}`)
                    .then(response => response.json())
                    .then(data => {
                        questions = data;
                        if (questions.length === 0) {
                            alert('No questions available. Please contact the admin.');
                            return;
                        }
                        
                        // Initialize answers object
                        answers = {};
                        currentQuestionIndex = 0;
                        
                        // Show quiz content, hide results
                        document.getElementById('quiz-info').style.display = 'block';
                        document.getElementById('results').style.display = 'none';
                        document.getElementById('mcq-content').style.display = 'block';
                        
                        // Start timer and load first question
                        startTimer();
                        loadQuestion();
                        
                        // Set up navigation prevention
                        window.addEventListener('beforeunload', preventNavigation);
                        history.pushState(null, null, location.href);
                        window.addEventListener('popstate', () => history.pushState(null, null, location.href));
                        document.addEventListener('keydown', blockKeyboardShortcuts);
                    });
            })
            .catch(error => {
                console.error('Error fetching quiz:', error);
                alert('Failed to start quiz');
            });
    }
=======
  function loadReviews() {
      const reviewsList = document.getElementById('reviewsList');
      if (!reviewsList) return;
      reviewsList.innerHTML = '';
      reviews.forEach((review, index) => {
          const col = document.createElement('div');
          col.className = 'col-12';
          col.setAttribute('data-aos', 'fade-up');
          if (index > 0) col.setAttribute('data-aos-delay', index * 300);
          const starIcons = Array(review.rating).fill('<i class="fa-solid fa-star"></i>').join('');
          col.innerHTML = `
              <div class="review bg-brand p-4 shadow-effect rounded-3">
                  <div class="text-brand2 h5">${starIcons}</div>
                  <p class="my-3 text-center">${review.comment}</p>
                  <div class="person d-flex justify-content-between align-items-center">
                      <div>
                          <h5 class="mb-0">${review.name}</h5>
                          <p class="mb-0">${review.platform}</p>
                      </div>
                      ${isAdmin ? `<button class="btn btn-danger btn-sm" onclick="deleteReview(${review.id})">Delete</button>` : ''}
                  </div>
              </div>
          `;
          reviewsList.appendChild(col);
      });
  }
>>>>>>> e9ee4527c882eca776b0901c915aef21b62ee8da

  function deleteReview(id) {
      reviews = reviews.filter(r => r.id !== id);
      localStorage.setItem('reviews', JSON.stringify(reviews));
      loadReviews();
  }

  function authenticateAdmin() {
      const password = document.getElementById('adminPassword').value;
      const adminPassword = 'admin123'; // Replace with a secure password or backend check
      if (password === adminPassword) {
          isAdmin = true;
          document.getElementById('adminSection').style.display = 'none';
          loadReviews(); // Reload to show delete buttons
          alert('Admin authenticated successfully.');
      } else {
          alert('Incorrect password.');
      }
      document.getElementById('adminPassword').value = '';
  }

<<<<<<< HEAD
    function startTimer() {
        // Clear any existing timer
        clearInterval(timerInterval);
        
        // Update the timer display
        updateTimerDisplay();
        
        // Set up the interval to update every second
        timerInterval = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                alert('Time is up! Your quiz will be submitted automatically.');
                endQuiz();
                return;
            }
            
            timeLeft--;
            updateTimerDisplay();
        }, 1000);
    }

    function updateTimerDisplay() {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        const timerDisplay = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('timer').textContent = timerDisplay;
        
        // Add visual indication when time is running low (less than 5 minutes)
        if (timeLeft < 300) {
            document.getElementById('timer').classList.add('text-danger');
        } else {
            document.getElementById('timer').classList.remove('text-danger');
        }
    }

    function loadQuestion() {
        const question = questions[currentQuestionIndex].question;
        document.getElementById('question-text').textContent = question.statement;
        
        // Update question counter
        document.getElementById('question-counter').textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        
        const optionsDiv = document.getElementById('options');
        const answerInput = document.getElementById('answerInput');
        optionsDiv.innerHTML = '';

        // Handle Next button validation based on whether an answer is provided
        updateNextButtonState();

        if (question.type === 'QuestionAnswer') {
            optionsDiv.style.display = 'none';
            answerInput.style.display = 'block';
            document.getElementById('studentAnswer').value = answers[currentQuestionIndex] || '';
            
            // For question-answer type, enable next button only if there's text
            document.getElementById('studentAnswer').addEventListener('input', function() {
                updateNextButtonState();
            });
        } else {
            optionsDiv.style.display = 'block';
            answerInput.style.display = 'none';
            questions[currentQuestionIndex].options.forEach((option, index) => {
                const div = document.createElement('div');
                div.className = 'form-check';
                if (answers[currentQuestionIndex] == index) {
                    div.classList.add('selected');
                }
                div.innerHTML = `
                    <input class="form-check-input" type="radio" name="option" id="option${index}" value="${index}" ${answers[currentQuestionIndex] == index ? 'checked' : ''}>
                    <label class="form-check-label" for="option${index}">${option.option_Text}</label>
                `;
                optionsDiv.appendChild(div);
            });

            // Add click event to the entire form-check div for better UX
            document.querySelectorAll('.form-check').forEach((div, index) => {
                div.addEventListener('click', () => {
                    // Unselect all options
                    document.querySelectorAll('.form-check').forEach(d => d.classList.remove('selected'));
                    // Select this option
                    div.classList.add('selected');
                    // Check the radio button
                    div.querySelector('input[type="radio"]').checked = true;
                    // Store the answer
                    answers[currentQuestionIndex] = index;
                    // Update next button state
                    updateNextButtonState();
                });
            });

            document.querySelectorAll('input[name="option"]').forEach(input => {
                input.addEventListener('change', () => {
                    answers[currentQuestionIndex] = parseInt(input.value);
                    updateNextButtonState();
                });
            });
        }

        document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
        document.getElementById('skip-btn').disabled = currentQuestionIndex === questions.length - 1;
    }

    // Function to update Next button state based on whether an answer exists
    function updateNextButtonState() {
        const nextBtn = document.getElementById('next-btn');
        const question = questions[currentQuestionIndex].question;
        
        if (currentQuestionIndex === questions.length - 1) {
            nextBtn.disabled = true;
            return;
        }
        
        if (question.type === 'QuestionAnswer') {
            // For Question-Answer type, enable Next only if text is entered
            const hasAnswer = document.getElementById('studentAnswer').value.trim().length > 0;
            nextBtn.disabled = !hasAnswer;
        } else {
            // For MCQ/TrueFalse, enable Next only if an option is selected
            nextBtn.disabled = answers[currentQuestionIndex] === undefined;
        }
    }

    function endQuiz() {
        clearInterval(timerInterval);
        document.getElementById('mcq-content').style.display = 'none';
        document.getElementById('results').style.display = 'block';
        let score = 0;
        const resultsContent = document.getElementById('results-content');
        resultsContent.innerHTML = '<h3>Your Results</h3>';
        questions.forEach((item, index) => {
            const question = item.question;
            const userAnswer = answers[index];
            let isCorrect = false;
            let displayAnswer = '';
            if (question.type === 'QuestionAnswer') {
                displayAnswer = userAnswer || 'Not answered';
                // Question-Answer type requires manual grading; assume not scored here
            } else {
                // userAnswer is index, correct_Answer is option_ID
                const correctOption = item.options.find(o => o.option_ID == question.correct_Answer);
                const correctIndex = item.options.findIndex(o => o.option_ID == question.correct_Answer);
                isCorrect = userAnswer !== undefined && correctIndex === userAnswer;
                if (isCorrect) score += question.marks || 1;
                displayAnswer = userAnswer !== undefined ? item.options[userAnswer].option_Text : 'Not answered';
                resultsContent.innerHTML += `
                    <p>Question ${index + 1}: ${question.statement}<br>
                    Your Answer: ${displayAnswer}<br>
                    Correct Answer: ${correctOption ? correctOption.option_Text : question.correct_Answer}<br>
                    Status: ${isCorrect ? 'Correct' : 'Incorrect'} | Marks: ${isCorrect ? question.marks || 1 : 0}</p>
                `;
            }
        });
        resultsContent.innerHTML += `<h4>Final Score: ${score} (Question-Answer types require manual grading)</h4>`;
        window.removeEventListener('beforeunload', preventNavigation);
        document.removeEventListener('keydown', blockKeyboardShortcuts);
    }

    // Event Listeners for Test Panel
    if (document.getElementById('prev-btn')) {
        document.getElementById('prev-btn').addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                if (questions[currentQuestionIndex].question.type === 'QuestionAnswer') {
                    answers[currentQuestionIndex] = document.getElementById('studentAnswer').value;
                }
                currentQuestionIndex--;
                loadQuestion();
            }
        });
    }

    if (document.getElementById('next-btn')) {
        document.getElementById('next-btn').addEventListener('click', () => {
            if (currentQuestionIndex < questions.length - 1) {
                if (questions[currentQuestionIndex].question.type === 'QuestionAnswer') {
                    answers[currentQuestionIndex] = document.getElementById('studentAnswer').value;
                }
                currentQuestionIndex++;
                loadQuestion();
            }
        });
    }

    if (document.getElementById('skip-btn')) {
        document.getElementById('skip-btn').addEventListener('click', () => {
            if (currentQuestionIndex < questions.length - 1) {
                // Store the answer even when skipping
                if (questions[currentQuestionIndex].question.type === 'QuestionAnswer') {
                    answers[currentQuestionIndex] = document.getElementById('studentAnswer').value;
                }
                currentQuestionIndex++;
                loadQuestion();
            }
        });
    }

    // Format date and time for display
    function formatDateTime(date) {
        return new Date(date).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Expose functions to global scope
    window.proceedToAddQuestions = proceedToAddQuestions;
    window.updateQuestionForm = updateQuestionForm;
    window.addOptionInput = addOptionInput;
    window.saveQuestion = saveQuestion;
    window.loadQuestions = loadQuestions;
    window.editQuestion = editQuestion;
    window.deleteQuestion = deleteQuestion;
    window.saveQuizAndPromptPublish = saveQuizAndPromptPublish;
    window.loadQuizzes = loadQuizzes;
    window.editQuiz = editQuiz;
    window.deleteQuiz = deleteQuiz;
    window.startQuiz = startQuiz;
=======
  function initializeStarRating() {
      const stars = document.querySelectorAll('#starRating .star');
      if (!stars.length) return;
      stars.forEach(star => {
          star.addEventListener('click', () => {
              const rating = parseInt(star.getAttribute('data-value'));
              document.getElementById('rating').value = rating;
              stars.forEach(s => {
                  s.classList.toggle('selected', parseInt(s.getAttribute('data-value')) <= rating);
              });
          });
      });
  }

  // Test Panel Functions
  let currentQuestionIndex = 0;
  let answers = {};
  let timerInterval;
  let timeLeft;

  function blockKeyboardShortcuts(event) {
      const blockedKeys = ['F5', 'F11', 'F12', 'Tab', 'PrintScreen', 'ContextMenu'];
      const blockedCtrlKeys = ['KeyC', 'KeyV', 'KeyT', 'KeyN', 'KeyR', 'KeyW', 'KeyS', 'KeyP', 'KeyU'];
      const blockedAltKeys = ['Tab', 'ArrowLeft', 'ArrowRight'];

      if (blockedKeys.includes(event.key) ||
          (event.ctrlKey && blockedCtrlKeys.includes(event.code)) ||
          (event.altKey && blockedAltKeys.includes(event.code))) {
          event.preventDefault();
          event.stopPropagation();
          return false;
      }
  }

  function startQuiz() {
      if (mcqs.length === 0) {
          alert('No MCQs available. Please add some MCQs in the admin panel.');
          return;
      }
      document.getElementById('results').style.display = 'none';
      document.getElementById('mcq-content').style.display = 'block';
      timeLeft = quizSettings.quizDuration;
      startTimer();
      loadQuestion();
      window.addEventListener('beforeunload', preventNavigation);
      history.pushState(null, null, location.href);
      window.addEventListener('popstate', () => history.pushState(null, null, location.href));
      document.addEventListener('keydown', blockKeyboardShortcuts);
  }

  function preventNavigation(event) {
      event.preventDefault();
      event.returnValue = 'Leaving the page will end your quiz. Are you sure?';
  }

  function startTimer() {
      clearInterval(timerInterval);
      timerInterval = setInterval(() => {
          if (timeLeft <= 0) {
              clearInterval(timerInterval);
              endQuiz();
              return;
          }
          timeLeft--;
          const hours = Math.floor(timeLeft / 3600);
          const minutes = Math.floor((timeLeft % 3600) / 60);
          const seconds = timeLeft % 60;
          document.getElementById('timer').textContent = 
              `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }, 1000);
  }

  function loadQuestion() {
      const question = mcqs[currentQuestionIndex];
      document.getElementById('question-text').textContent = question.question;
      const optionsDiv = document.getElementById('options');
      optionsDiv.innerHTML = '';
      question.options.forEach((option, index) => {
          const div = document.createElement('div');
          div.className = 'form-check';
          div.innerHTML = `
              <input class="form-check-input" type="radio" name="option" id="option${index}" value="${index + 1}" ${answers[currentQuestionIndex] == index + 1 ? 'checked' : ''}>
              <label class="form-check-label" for="option${index}">${option}</label>
          `;
          optionsDiv.appendChild(div);
      });

      document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
      document.getElementById('next-btn').disabled = currentQuestionIndex === mcqs.length - 1;
      document.getElementById('skip-btn').disabled = currentQuestionIndex === mcqs.length - 1;

      document.querySelectorAll('input[name="option"]').forEach(input => {
          input.addEventListener('change', () => {
              answers[currentQuestionIndex] = parseInt(input.value);
          });
      });
  }
>>>>>>> e9ee4527c882eca776b0901c915aef21b62ee8da

  function endQuiz() {
      clearInterval(timerInterval);
      document.getElementById('mcq-content').style.display = 'none';
      document.getElementById('results').style.display = 'block';
      let score = 0;
      const resultsContent = document.getElementById('results-content');
      resultsContent.innerHTML = '<h3>Your Results</h3>';
      mcqs.forEach((mcq, index) => {
          const userAnswer = answers[index];
          const isCorrect = userAnswer === mcq.correctAnswer;
          if (isCorrect) score++;
          resultsContent.innerHTML += `
              <p>Question ${index + 1}: ${mcq.question}<br>
              Your Answer: ${userAnswer ? mcq.options[userAnswer - 1] : 'Not answered'}<br>
              Correct Answer: ${mcq.options[mcq.correctAnswer - 1]}<br>
              Status: ${isCorrect ? 'Correct' : 'Incorrect'}</p>
          `;
      });
      resultsContent.innerHTML += `<h4>Final Score: ${score}/${mcqs.length}</h4>`;
      window.removeEventListener('beforeunload', preventNavigation);
      document.removeEventListener('keydown', blockKeyboardShortcuts);
  }

  function restartQuiz() {
      currentQuestionIndex = 0;
      answers = {};
      startQuiz();
  }

  // Event Listeners for Test Panel
  if (document.getElementById('prev-btn')) {
      document.getElementById('prev-btn').addEventListener('click', () => {
          if (currentQuestionIndex > 0) {
              currentQuestionIndex--;
              loadQuestion();
          }
      });
  }

  if (document.getElementById('next-btn')) {
      document.getElementById('next-btn').addEventListener('click', () => {
          if (currentQuestionIndex < mcqs.length - 1) {
              currentQuestionIndex++;
              loadQuestion();
          }
      });
  }

  if (document.getElementById('skip-btn')) {
      document.getElementById('skip-btn').addEventListener('click', () => {
          if (currentQuestionIndex < mcqs.length - 1) {
              currentQuestionIndex++;
              loadQuestion();
          }
      });
  }

  // Expose functions to global scope for HTML onclick
  window.saveMcq = saveMcq;
  window.saveStudent = saveStudent;
  window.editMcq = editMcq;
  window.deleteMcq = deleteMcq;
  window.editStudent = editStudent;
  window.deleteStudent = deleteStudent;
  window.restartQuiz = restartQuiz;
  window.startTest = startTest;
  window.submitReview = submitReview;
  window.deleteReview = deleteReview;
  window.authenticateAdmin = authenticateAdmin;

  // Initialize based on page
  if (document.getElementById('mcqTableBody')) {
      loadMcqs();
      loadStudents();
  }
  if (document.getElementById('testpanel')) {
      startQuiz();
  }
  if (document.getElementById('reviews')) {
      loadReviews();
      initializeStarRating();
  }
});