document.addEventListener('DOMContentLoaded', () => {
    AOS.init();

    let isAdmin = false;
    let optionCount = 0;
    let currentQuizId = null;
    let questions = [];
    const courseName = "CS"; // Assume fetched from admin session/database after signup

    // Admin Panel Functions

    function addOptionInput(value = '') {
        const optionInputs = document.getElementById('optionInputs');
        const index = optionCount;
        const div = document.createElement('div');
        div.className = 'mb-3';
        div.innerHTML = `
        <input type="hidden" id="optionId${index}" value="">
        <input type="hidden" id="optionQuestionId${index}" value="${currentQuizId || ''}"> <!-- Use empty string if null -->
        <label for="optionText${index}" class="form-label">Option ${index + 1}</label>
        <input type="text" class="form-control" id="optionText${index}" value="${value}" required>
    `;
        optionInputs.appendChild(div);
        optionCount++;
    }


    function proceedToAddQuestions() {
        const quiz = {
            Quiz_ID: document.getElementById('quizId').value || 0, // Will be auto-incremented by DB
            Title: `${courseName}-Quiz-${document.getElementById('quizNumber').value}`,
            Creation_Date: document.getElementById('creationDate').value,
            Start_Time: document.getElementById('startTime').value,
            End_Time: document.getElementById('endTime').value,
            No_of_Attempts: parseInt(document.getElementById('noOfAttempts').value),
            Total_Marks: parseInt(document.getElementById('totalMarks').value),
            is_published: false // Default to unpublished
        };

        if (quiz.No_of_Attempts < 1 || quiz.Total_Marks < 1 || !quiz.Title.match(/^[A-Z]+-Quiz-[1-9][0-9]?$/)) {
            alert('Invalid input. Ensure Quiz Number is between 1-100 and other fields are valid.');
            return;
        }

        fetch(quiz.Quiz_ID ? `/api/crud/quizzes/${quiz.Quiz_ID}` : '/api/crud/quizzes', {
            method: quiz.Quiz_ID ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(quiz)
        })
            .then(response => {
                if (!response.ok) throw new Error('Failed to save quiz');
                return response.json();
            })
            .then(data => {
                currentQuizId = data.quiz_ID || quiz.Quiz_ID; // Adjust for camelCase response
                window.location.href = `Questions.html?quizId=${currentQuizId}`;
            })
            .catch(error => {
                console.error('Error saving quiz:', error);
                alert('Failed to save quiz');
            });
    }

    function updateQuestionForm() {
        const type = document.getElementById('questionType').value;
        const optionInputs = document.getElementById('optionInputs');
        const correctAnswerContainer = document.getElementById('correctAnswerContainer');
        const correctAnswerSelect = document.getElementById('correctAnswer');
        optionInputs.innerHTML = '';
        correctAnswerSelect.innerHTML = '';
        optionCount = 0;

        if (type === 'TrueFalse') {
            addOptionInput('True');
            addOptionInput('False');
            correctAnswerSelect.innerHTML = `
                <option value="0">True</option>
                <option value="1">False</option>
            `;
            correctAnswerContainer.style.display = 'block';
        } else if (type === 'MCQ') {
            for (let i = 0; i < 4; i++) addOptionInput();
            correctAnswerSelect.innerHTML = `
                <option value="0">Option 1</option>
                <option value="1">Option 2</option>
                <option value="2">Option 3</option>
                <option value="3">Option 4</option>
            `;
            correctAnswerContainer.style.display = 'block';
        } else {
            correctAnswerContainer.style.display = 'none';
        }
    }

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

    async function deleteQuestion(id) {
        try {
            const response = await fetch(`/api/crud/questions/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete question');
            loadQuestions();
        } catch (error) {
            console.error('Error deleting question:', error);
            alert('Failed to delete question');
        }
    }

    function saveQuizAndPromptPublish() {
        if (questions.length === 0) {
            alert('Please add at least one question before saving the quiz.');
            return;
        }
        const confirmPublish = confirm('Quiz saved! Do you want to publish it now?');
        fetch(`/api/crud/quizzes/${currentQuizId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_published: confirmPublish }) // Only send the field being updated
        })
            .then(response => {
                if (!response.ok) throw new Error('Failed to update quiz');
                window.location.href = 'index.html';
            })
            .catch(error => {
                console.error('Error updating quiz:', error);
                alert('Failed to update quiz');
            });
    }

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

    async function editQuiz(id) {
        currentQuizId = id;
        window.location.href = `Questions.html?quizId=${id}`;
    }

    async function deleteQuiz(id) {
        if (!confirm('Are you sure you want to delete this quiz? This will delete all associated questions.')) return;
        try {
            const response = await fetch(`/api/crud/quizzes/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete quiz');
            loadQuizzes();
        } catch (error) {
            console.error('Error deleting quiz:', error);
            alert('Failed to delete quiz');
        }
    }

    // Student Panel Functions
    let currentQuestionIndex = 0;
    let answers = {};
    let timeLeft; // Added to fix undefined variable issue
    let timerInterval;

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

    function preventNavigation(event) {
        event.preventDefault();
        event.returnValue = 'Leaving the page will end your quiz. Are you sure?';
    }

    function blockKeyboardShortcuts(event) {
        if (event.ctrlKey || event.altKey || event.metaKey) {
            event.preventDefault();
        }
    }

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

    // Initialize based on page
    if (document.getElementById('quizTableBody')) {
        loadQuizzes();
        // loadStudentRequests(); // Commented out in original code
        // loadStudents(); // Commented out in original code
    }
    if (document.getElementById('questionTableBody')) {
        loadQuestions();
        updateQuestionForm();
    }
    if (document.getElementById('testpanel')) {
        startQuiz();
    }
});