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

    // Initialize form on load
    updateQuestionForm();
}); 