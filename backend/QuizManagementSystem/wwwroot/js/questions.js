document.addEventListener('DOMContentLoaded', function () {
    // Dynamically update the form based on question type
    window.updateQuestionForm = function () {
        const type = document.getElementById('questionType').value;
        const optionsContainer = document.getElementById('optionsContainer');
        const optionInputs = document.getElementById('optionInputs');
        const correctAnswerContainer = document.getElementById('correctAnswerContainer');
        optionInputs.innerHTML = '';
        correctAnswerContainer.style.display = '';

        if (type === 'MCQ') {
            for (let i = 1; i <= 4; i++) {
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'form-control mb-2';
                input.placeholder = `Option ${i}`;
                input.id = `option${i}`;
                optionInputs.appendChild(input);
            }
            // Correct answer dropdown
            const correctAnswer = document.getElementById('correctAnswer');
            correctAnswer.innerHTML = '';
            for (let i = 1; i <= 4; i++) {
                const opt = document.createElement('option');
                opt.value = i;
                opt.textContent = `Option ${i}`;
                correctAnswer.appendChild(opt);
            }
        } else if (type === 'TrueFalse') {
            // Only two options: True/False
            const trueInput = document.createElement('input');
            trueInput.type = 'text';
            trueInput.className = 'form-control mb-2';
            trueInput.value = 'True';
            trueInput.readOnly = true;
            trueInput.id = 'option1';
            optionInputs.appendChild(trueInput);
            const falseInput = document.createElement('input');
            falseInput.type = 'text';
            falseInput.className = 'form-control mb-2';
            falseInput.value = 'False';
            falseInput.readOnly = true;
            falseInput.id = 'option2';
            optionInputs.appendChild(falseInput);
            // Correct answer dropdown
            const correctAnswer = document.getElementById('correctAnswer');
            correctAnswer.innerHTML = '';
            ['True', 'False'].forEach((val, idx) => {
                const opt = document.createElement('option');
                opt.value = idx + 1;
                opt.textContent = val;
                correctAnswer.appendChild(opt);
            });
        } else {
            // Question-Answer type: hide options and correct answer index
            optionInputs.innerHTML = '<input type="text" class="form-control mb-2" id="option1" placeholder="Answer">';
            correctAnswerContainer.style.display = 'none';
        }
    };

    // Robust error handling for all fetch calls
    async function fetchWithErrorHandling(url, options) {
        const response = await fetch(url, options);
        let responseBody = null;
        if (response.status === 204) return null; // No Content
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            try {
                responseBody = await response.json();
            } catch {
                responseBody = null;
            }
        } else {
            try {
                responseBody = await response.text();
            } catch {
                responseBody = null;
            }
        }
        if (!response.ok) {
            let errorMsg = 'Request failed.';
            if (typeof responseBody === 'object' && responseBody !== null) {
                errorMsg = responseBody.message || JSON.stringify(responseBody);
            } else if (typeof responseBody === 'string') {
                errorMsg = responseBody;
            }
            throw new Error(errorMsg);
        }
        return responseBody;
    }

    // Track modal mode: 'add' or 'edit'
    let questionModalMode = 'add';

    // When opening modal for new question
    const addQuestionBtn = document.querySelector('[data-bs-target="#addQuestionModal"]');
    if (addQuestionBtn) {
        addQuestionBtn.addEventListener('click', function() {
            questionModalMode = 'add';
            document.getElementById('addQuestionModalLabel').textContent = 'Add New Question';
            document.getElementById('saveQuestionBtn').textContent = 'Save';
            document.getElementById('saveQuestionBtn').onclick = saveQuestion;
            document.getElementById('questionId').value = '';
            document.getElementById('questionType').value = 'TrueFalse';
            document.getElementById('questionText').value = '';
            document.getElementById('marks').value = '';
            updateQuestionForm();
        });
    }

    // Save or update question
    window.saveQuestion = async function () {
        const urlParams = new URLSearchParams(window.location.search);
        const quizId = parseInt(urlParams.get('quizId'));
        if (isNaN(quizId) || quizId > 2147483647) {
            alert('Invalid Quiz ID.');
            return;
        }
        const type = document.getElementById('questionType').value;
        const statement = document.getElementById('questionText').value;
        const marks = parseInt(document.getElementById('marks').value);
        let options = [];
        let correctAnswer = 1;
        if (type === 'MCQ') {
            for (let i = 1; i <= 4; i++) {
                options.push({ Option_Text: document.getElementById(`option${i}`).value, Option_Number: i });
            }
            correctAnswer = parseInt(document.getElementById('correctAnswer').value);
        } else if (type === 'TrueFalse') {
            options = [
                { Option_Text: 'True', Option_Number: 1 },
                { Option_Text: 'False', Option_Number: 2 }
            ];
            correctAnswer = parseInt(document.getElementById('correctAnswer').value);
        } else {
            options = [{ Option_Text: document.getElementById('option1').value, Option_Number: 1 }];
            correctAnswer = 1;
        }
        const questionId = document.getElementById('questionId').value;
        // Always use PascalCase for backend
        const question = {
            Question_ID: questionId ? parseInt(questionId) : undefined,
            Quiz_ID: quizId,
            Type: type,
            Statement: statement,
            Correct_Answer: correctAnswer,
            Marks: marks,
            Options: options
        };
        try {
            if (questionId) {
                // Update existing question
                await fetchWithErrorHandling(`/api/crud/questions/${question.Question_ID}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question, options })
                });
                bootstrap.Modal.getInstance(document.getElementById('addQuestionModal')).hide();
                loadQuestions();
            } else {
                // Add new question
                await fetchWithErrorHandling('/api/crud/questions', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question, options })
                });
                alert('Question saved successfully!');
                location.reload();
            }
        } catch (err) {
            alert('Error saving question: ' + err.message);
        }
    };

    // Strategy Pattern: fetchWithErrorHandling is a strategy for robust error handling in all fetch calls
    // Observer Pattern: loadQuestions observes quizId and updates the UI when questions change
    async function loadQuestions() {
        const urlParams = new URLSearchParams(window.location.search);
        const quizId = parseInt(urlParams.get('quizId'));
        const tbody = document.getElementById('questionTableBody');
        if (!tbody || isNaN(quizId)) return;
        tbody.innerHTML = '<tr><td colspan="8">Loading...</td></tr>';
        try {
            const questions = await fetchWithErrorHandling(`/api/crud/questions/quiz/${quizId}`);
            tbody.innerHTML = '';
            let qNo = 1;
            questions.forEach(q => {
                const question = q.question || {};
                const options = q.options || [];
                // Find the correct answer text
                let correctAnswerText = '';
                if (options.length && (question.type === 'MCQ' || question.Type === 'MCQ' || question.type === 'TrueFalse' || question.Type === 'TrueFalse')) {
                    // For MCQ/TrueFalse, Correct_Answer is the Option_ID
                    const correctOption = options.find(opt => (opt.option_ID || opt.Option_ID) === (question.correct_Answer || question.Correct_Answer));
                    correctAnswerText = correctOption ? (correctOption.option_Text || correctOption.Option_Text) : (question.correct_Answer || question.Correct_Answer);
                } else {
                    correctAnswerText = question.correct_Answer || question.Correct_Answer;
                }
                const optionsText = options.map(opt => opt.option_Text || opt.Option_Text).join(', ');
                tbody.innerHTML += `
                    <tr>
                        <td>${qNo++}</td>
                        <td>${question.quiz_ID ?? question.Quiz_ID ?? ''}</td>
                        <td>${question.type ?? question.Type ?? ''}</td>
                        <td>${question.statement ?? question.Statement ?? ''}</td>
                        <td>${optionsText}</td>
                        <td>${correctAnswerText}</td>
                        <td>${question.marks ?? question.Marks ?? ''}</td>
                        <td class="action-cell">
                            <button class="btn btn-warning btn-action btn-edit-question" onclick="editQuestion(${question.question_ID || question.Question_ID})">Edit</button>
                            <button class="btn btn-danger btn-action btn-delete-question" onclick="deleteQuestion(${question.question_ID || question.Question_ID})">Delete</button>
                        </td>
                    </tr>
                `;
            });
            if (questions.length === 0) {
                tbody.innerHTML = '<tr><td colspan="8">No questions found.</td></tr>';
            }
        } catch (err) {
            tbody.innerHTML = `<tr><td colspan="8">Error loading questions: ${err.message}</td></tr>`;
        }
    }
    // Command Pattern: Each button triggers a single, clear action (edit or delete)
    window.editQuestion = async function(id) {
        try {
            const q = await fetchWithErrorHandling(`/api/crud/questions/${id}`);
            const question = q.question || q;
            const options = q.options || question.Options || [];
            document.getElementById('questionId').value = question.question_ID || question.Question_ID;
            document.getElementById('questionType').value = question.type || question.Type;
            document.getElementById('questionText').value = question.statement || question.Statement;
            document.getElementById('marks').value = question.marks || question.Marks;
            updateQuestionForm();
            if ((question.type || question.Type) === 'MCQ') {
                // Always fill all 4 option fields, even if fewer options exist
                for (let i = 1; i <= 4; i++) {
                    document.getElementById(`option${i}`).value = options[i-1]?.option_Text || options[i-1]?.Option_Text || '';
                }
                document.getElementById('correctAnswer').value = question.correct_Answer || question.Correct_Answer;
            } else if ((question.type || question.Type) === 'TrueFalse') {
                document.getElementById('correctAnswer').value = question.correct_Answer || question.Correct_Answer;
            } else if ((question.type || question.Type) === 'QuestionAnswer' && options.length) {
                document.getElementById('option1').value = options[0]?.option_Text || options[0]?.Option_Text || '';
            }
            // Show modal
            const modal = new bootstrap.Modal(document.getElementById('addQuestionModal'));
            modal.show();
            // Set Save button to update
            const saveBtn = document.getElementById('saveQuestionBtn');
            if (saveBtn) {
                saveBtn.textContent = 'Save';
                saveBtn.onclick = saveQuestion;
            }
            document.getElementById('addQuestionModalLabel').textContent = 'Edit Question';
        } catch (err) {
            alert('Error loading question: ' + err.message);
        }
    };
    window.deleteQuestion = async function(id) {
        if (!confirm('Are you sure you want to delete this question?')) return;
        try {
            const response = await fetch(`/api/crud/questions/${id}`, { method: 'DELETE' });
            if (!response.ok && response.status !== 204) {
                let msg = 'Request failed.';
                try { msg = (await response.json()).message; } catch { msg = await response.text(); }
                throw new Error(msg);
            }
            loadQuestions();
        } catch (err) {
            alert('Error deleting question: ' + err.message);
        }
    };
    // Publish quiz: only if not already published
    window.publishQuiz = async function() {
        const urlParams = new URLSearchParams(window.location.search);
        const quizId = parseInt(urlParams.get('quizId'));
        if (isNaN(quizId)) return alert('Invalid Quiz ID');
        try {
            // Fetch quiz to check publish status
            const quiz = await fetchWithErrorHandling(`/api/crud/quizzes/${quizId}`);
            if (quiz.is_published) {
                alert('Quiz is already published!');
                return;
            }
            await fetchWithErrorHandling(`/api/crud/quizzes/${quizId}/publish`, { method: 'POST' });
            alert('Quiz published!');
            // Optionally update UI
        } catch (err) {
            alert('Error publishing quiz: ' + err.message);
        }
    }
    // On page load, fetch and render questions
    if (document.getElementById('questionTableBody')) {
        loadQuestions();
    }

    // Initialize form on load
    updateQuestionForm();
}); 