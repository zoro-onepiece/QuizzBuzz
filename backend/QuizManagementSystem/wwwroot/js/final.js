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
        let correctAnswerValue = document.getElementById('correctAnswer').value;
        // For MCQ, store index as string; for others, store value as string
        if (type === 'MCQ') {
            correctAnswerValue = String(correctAnswerValue);
        } else if (type === 'TrueFalse') {
            // Store 'True' or 'False' as string
            correctAnswerValue = document.getElementById('correctAnswer').options[document.getElementById('correctAnswer').selectedIndex].text;
        } // For QuestionAnswer, it will be blank or handled elsewhere
        const question = {
            Quiz_ID: currentQuizId,
            Type: type,
            Statement: document.getElementById('questionText').value,
            Correct_Answer: correctAnswerValue,
            Marks: parseInt(document.getElementById('marks').value)
        };
        const options = [];
        // Only add options for MCQ
        if (type === 'MCQ') {
            for (let i = 0; i < optionCount; i++) {
                options.push({
                    Option_Text: document.getElementById(`optionText${i}`).value
                });
            }
        }
        // For True/False and QuestionAnswer, do not send options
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
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${index + 1}</td>
                    <td>${item.question.quiz_ID}</td>
                    <td>${item.question.Type}</td>
                    <td>${item.question.statement}</td>
                    <td>${item.options && item.options.length > 0 ? item.options.map(o => o.option_Text).join(', ') : 'N/A'}</td>
                    <td>${item.question.correct_Answer || 'N/A'}</td>
                    <td>${item.question.marks}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editQuestion(${item.question.question_ID})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteQuestion(${item.question.question_ID})">Delete</button>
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
            document.getElementById('correctAnswer').value = question.correct_Answer;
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
                        <button class="btn btn-sm btn-warning" onclick="editQuiz(${quiz.quiz_ID})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteQuiz(${quiz.quiz_ID})">Delete</button>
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

    function startQuiz() {
        fetch('/api/crud/quizzes/active')
            .then(response => response.json())
            .then(quiz => {
                const now = new Date();
                const start = new Date(quiz.start_Time);
                const end = new Date(quiz.end_Time);
                if (now < start || now > end) {
                    alert('Quiz is not active at this time.');
                    return;
                }
                fetch(`/api/crud/questions/quiz/${quiz.quiz_ID}`)
                    .then(response => response.json())
                    .then(data => {
                        questions = data;
                        if (questions.length === 0) {
                            alert('No questions available. Please contact the admin.');
                            return;
                        }
                        document.getElementById('results').style.display = 'none';
                        document.getElementById('mcq-content').style.display = 'block';
                        timeLeft = Math.floor((end - now) / 1000);
                        startTimer();
                        loadQuestion();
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
            document.getElementById('timer').textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    function loadQuestion() {
        const question = questions[currentQuestionIndex].question;
        document.getElementById('question-text').textContent = question.statement;
        const optionsDiv = document.getElementById('options');
        const answerInput = document.getElementById('answerInput');
        optionsDiv.innerHTML = '';

        if (question.Type === 'QuestionAnswer') {
            optionsDiv.style.display = 'none';
            answerInput.style.display = 'block';
            document.getElementById('studentAnswer').value = answers[currentQuestionIndex] || '';
        } else {
            optionsDiv.style.display = 'block';
            answerInput.style.display = 'none';
            questions[currentQuestionIndex].options.forEach((option, index) => {
                const div = document.createElement('div');
                div.className = 'form-check';
                div.innerHTML = `
                    <input class="form-check-input" type="radio" name="option" id="option${index}" value="${index}" ${answers[currentQuestionIndex] == index ? 'checked' : ''}>
                    <label class="form-check-label" for="option${index}">${option.option_Text}</label>
                `;
                optionsDiv.appendChild(div);
            });

            document.querySelectorAll('input[name="option"]').forEach(input => {
                input.addEventListener('change', () => {
                    answers[currentQuestionIndex] = parseInt(input.value);
                });
            });
        }

        document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
        document.getElementById('next-btn').disabled = currentQuestionIndex === questions.length - 1;
        document.getElementById('skip-btn').disabled = currentQuestionIndex === questions.length - 1;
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
            if (question.Type === 'QuestionAnswer') {
                displayAnswer = userAnswer || 'Not answered';
                // Question-Answer type requires manual grading; assume not scored here
            } else {
                isCorrect = userAnswer === question.correct_Answer;
                if (isCorrect) score += question.marks || 1;
                displayAnswer = userAnswer !== undefined ? item.options[userAnswer].option_Text : 'Not answered';
                resultsContent.innerHTML += `
                    <p>Question ${index + 1}: ${question.statement}<br>
                    Your Answer: ${displayAnswer}<br>
                    Correct Answer: ${item.options[question.correct_Answer].option_Text}<br>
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
                if (questions[currentQuestionIndex].question.Type === 'QuestionAnswer') {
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
                if (questions[currentQuestionIndex].question.Type === 'QuestionAnswer') {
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
                if (questions[currentQuestionIndex].question.Type === 'QuestionAnswer') {
                    answers[currentQuestionIndex] = document.getElementById('studentAnswer').value;
                }
                currentQuestionIndex++;
                loadQuestion();
            }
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