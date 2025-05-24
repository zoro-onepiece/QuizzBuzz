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

    // Utility function for robust fetch error handling
    async function fetchWithErrorHandling(url, options) {
        const response = await fetch(url, options);
        if (!response.ok) {
            let errorMsg = 'Request failed.';
            try {
                const errorData = await response.json();
                errorMsg = errorData.message || JSON.stringify(errorData);
            } catch {
                errorMsg = await response.text();
            }
            throw new Error(errorMsg);
        }
        return response.json();
    }

    // Save question to backend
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
        const question = {
            Quiz_ID: quizId,
            Type: type,
            Statement: statement,
            Correct_Answer: correctAnswer,
            Marks: marks,
            Options: options
        };
        try {
            await fetchWithErrorHandling('/api/crud/questions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, options })
            });
            alert('Question saved successfully!');
            location.reload();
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
                const options = (q.options || []).map(opt => opt.option_Text).join(', ');
                tbody.innerHTML += `
                    <tr>
                        <td>${qNo++}</td>
                        <td>${question.quiz_ID ?? ''}</td>
                        <td>${question.type ?? ''}</td>
                        <td>${question.statement ?? ''}</td>
                        <td>${options}</td>
                        <td>${question.correct_Answer ?? ''}</td>
                        <td>${question.marks ?? ''}</td>
                        <td class="action-cell">
                            <button class="btn btn-warning btn-action btn-edit-question" onclick="editQuestion(${question.question_ID})">Edit</button>
                            <button class="btn btn-danger btn-action btn-delete-question" onclick="deleteQuestion(${question.question_ID})">Delete</button>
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
            const question = await fetchWithErrorHandling(`/api/crud/questions/${id}`);
            document.getElementById('questionId').value = question.Question_ID;
            document.getElementById('questionType').value = question.Type;
            document.getElementById('questionText').value = question.Statement;
            document.getElementById('marks').value = question.Marks;
            updateQuestionForm();
            if (question.Type === 'MCQ' && question.Options) {
                question.Options.forEach((opt, idx) => {
                    document.getElementById(`option${idx+1}`).value = opt.Option_Text;
                });
                document.getElementById('correctAnswer').value = question.Correct_Answer;
            } else if (question.Type === 'TrueFalse') {
                document.getElementById('correctAnswer').value = question.Correct_Answer;
            } else if (question.Type === 'QuestionAnswer' && question.Options) {
                document.getElementById('option1').value = question.Options[0]?.Option_Text || '';
            }
            // Show modal
            const modal = new bootstrap.Modal(document.getElementById('addQuestionModal'));
            modal.show();
            // On Add Question, update the question if questionId is set
            document.querySelector('.btn-lavender[onclick="saveQuestion()"]')?.addEventListener('click', async function handler() {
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
                const updatedQuestion = {
                    Question_ID: question.Question_ID,
                    Quiz_ID: question.Quiz_ID,
                    Type: type,
                    Statement: statement,
                    Correct_Answer: correctAnswer,
                    Marks: marks,
                    Options: options
                };
                await fetchWithErrorHandling(`/api/crud/questions/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question: updatedQuestion, options })
                });
                modal.hide();
                loadQuestions();
            }, { once: true });
        } catch (err) {
            alert('Error loading question: ' + err.message);
        }
    };
    window.deleteQuestion = async function(id) {
        if (!confirm('Are you sure you want to delete this question?')) return;
        try {
            await fetchWithErrorHandling(`/api/crud/questions/${id}`, { method: 'DELETE' });
            loadQuestions();
        } catch (err) {
            alert('Error deleting question: ' + err.message);
        }
    };
    // State Pattern: publishQuiz transitions quiz state from draft to published
    window.publishQuiz = async function() {
        const urlParams = new URLSearchParams(window.location.search);
        const quizId = parseInt(urlParams.get('quizId'));
        if (isNaN(quizId)) return alert('Invalid Quiz ID');
        try {
            await fetchWithErrorHandling(`/api/crud/quizzes/${quizId}/publish`, { method: 'POST' });
            alert('Quiz published!');
            // Optionally redirect or update UI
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