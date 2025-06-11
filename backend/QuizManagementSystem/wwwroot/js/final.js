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

  function deleteStudent(id) {
      students = students.filter(s => s.id != id);
      localStorage.setItem('students', JSON.stringify(students));
      loadStudents();
  }

  // Student Panel Functions
  function startTest() {
      window.location.href = 'testpanel.html';
  }

  // Review Page Functions
  function submitReview() {
      const name = document.getElementById('reviewerName').value.trim();
      const rating = parseInt(document.getElementById('rating').value);
      const comment = document.getElementById('reviewText').value.trim();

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

  function startQuiz(duration) {
      if (mcqs.length === 0) {
          alert('No MCQs available. Please add some MCQs in the admin panel.');
          return;
      }
      document.getElementById('results').style.display = 'none';
      document.getElementById('mcq-content').style.display = 'block';
      timeLeft = duration * 60;
      startTimer();
      loadQuestion();
      window.addEventListener('beforeunload', preventNavigation);
      history.pushState(null, null, location.href);
      window.addEventListener('popstate', () => history.pushState(null, null, location.href));
      // Commented out to prevent error: blockKeyboardShortcuts is not defined
      // document.addEventListener('keydown', blockKeyboardShortcuts);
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

      const prevBtn = document.getElementById('prev-btn');
      if (prevBtn) prevBtn.disabled = currentQuestionIndex === 0;
      const nextBtn = document.getElementById('next-btn');
      if (nextBtn) nextBtn.disabled = currentQuestionIndex === mcqs.length - 1;
      const skipBtn = document.getElementById('skip-btn');
      if (skipBtn) skipBtn.disabled = currentQuestionIndex === mcqs.length - 1;

      document.querySelectorAll('input[name="option"]').forEach(input => {
          input.addEventListener('change', () => {
              answers[currentQuestionIndex] = parseInt(input.value);
          });
      });
  }

  function endQuiz() {
      clearInterval(timerInterval);
      document.getElementById('mcq-content').style.display = 'none';
      document.getElementById('results').style.display = 'block';
      const timerCard = document.getElementById('time-remaining-card');
      if (timerCard) {
          timerCard.style.display = 'none';
      }
      let score = calculateScore();
      const resultsContent = document.getElementById('results-content');
      resultsContent.innerHTML = '<h3>Your Results</h3>';
      mcqs.forEach((mcq, index) => {
          const userAnswer = answers[index];
          const options = mcq.options || [];
          const correctIndex = (mcq.correctAnswer || 1) - 1;
          const userIndex = userAnswer ? userAnswer - 1 : -1;
          const correctText = options[correctIndex] || '';
          const userText = userIndex >= 0 ? options[userIndex] : 'Not answered';
          const isCorrect = userIndex === correctIndex;
          resultsContent.innerHTML += `
              <p>Question ${index + 1}: ${mcq.question}<br>
              Your Answer: ${userText}<br>
              Correct Answer: ${correctText}<br>
              Status: ${isCorrect ? 'Correct' : 'Incorrect'}</p>
          `;
      });
      resultsContent.innerHTML += `<h4>Final Score: ${score}/${mcqs.length}</h4>`;
      window.removeEventListener('beforeunload', preventNavigation);
      // Commented out to prevent error: blockKeyboardShortcuts is not defined
      // document.removeEventListener('keydown', blockKeyboardShortcuts);
  }

  function restartQuiz() {
      currentQuestionIndex = 0;
      answers = {};
      startQuiz(quizSettings.quizDuration / 60);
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
  window.deleteQuiz = deleteQuiz;

  // Initialize based on page
  if (document.getElementById('mcqTableBody')) {
      loadMcqs();
      loadStudents();
  }
  if (document.getElementById('testpanel')) {
      // Removed: startQuiz(quizSettings.quizDuration / 60);
  }
  if (document.getElementById('reviews')) {
      loadReviews();
      initializeStarRating();
  }

  // Add this after the DOMContentLoaded event
  const addQuestionsBtn = document.getElementById('addQuestionsBtn');
  if (addQuestionsBtn) {
    addQuestionsBtn.addEventListener('click', function() {
      // Call createQuizAndRedirect instead of generating quizId with Date.now()
      createQuizAndRedirect();
    });
  }

  // Start of moved code
  const signupBtn = document.querySelector('#signupForm button[type="submit"]');
  if (signupBtn) {
      signupBtn.disabled = true;
  }
  // ... send request ...
  // On response or error:
  if (signupBtn) {
      signupBtn.disabled = false;
  }
  // End of moved code
});

// --- Teacher Home Page Logic (OOP Patterns) ---
class Teacher {
    constructor(id, name, courseCode, courseName, isCurrentUser) {
        this.id = id;
        this.name = name;
        this.courseCode = courseCode;
        this.courseName = courseName;
        this.isCurrentUser = isCurrentUser;
    }
}
// Factory for creating Teacher objects from backend data
class TeacherFactory {
    static create(data, currentUser) {
        return new Teacher(
            data.id || data.ID || data.teacherId || data.Teacher_ID,
            data.First_Name && data.Last_Name ? `${data.First_Name} ${data.Last_Name}` : data.name || data.Username,
            data.Course_Code || data.courseCode || data.subject || '',
            data.Course_Name || data.courseName || '',
            currentUser && (data.Username === currentUser.Username || data.Email === currentUser.Email)
        );
    }
}
// Iterator for teachers
class TeacherIterator {
    constructor(teachers) {
        this.teachers = teachers;
        this.index = 0;
    }
    hasNext() { return this.index < this.teachers.length; }
    next() { return this.teachers[this.index++]; }
}
// Strategy for button rendering
class ButtonStrategy {
    static getButton(teacher, userType) {
        if (userType === 'teacher' && teacher.isCurrentUser) {
            return `<button class='btn btn-brand w-100' onclick="window.location.href='adminPanel.html'">Manage Quizzes</button>`;
        } else {
            return `<button class='btn btn-brand w-100' onclick="window.location.href='add-teacher.html?teacherId=${teacher.id}'">Take Quiz</button>`;
        }
    }
}




async function fetchTeachersFromBackend() {
    // Adjust API endpoint as needed
    const res = await fetch('/api/crud/teachers');
    return await res.json();
}
function getCurrentUser() {
    // Example: get from localStorage/sessionStorage or backend
    try {
        return JSON.parse(localStorage.getItem('currentUser'));
    } catch { return null; }
}
function getCurrentUserType() {
    const user = getCurrentUser();
    return user ? user.role : null;
}
async function fetchSingleTeacherFromBackend(userId) {
    // Adjust API endpoint as needed
    const res = await fetch(`/api/crud/teacher/${userId}`);
    return await res.json();
}
async function renderTeachersOOP() {
    const teacherList = document.getElementById('teacher-list');
    if (!teacherList) return;
    teacherList.innerHTML = '';
    const currentUser = getCurrentUser();
    const userType = getCurrentUserType();
    let teachersRaw = [];
    if (userType === 'teacher' && currentUser && currentUser.id) {
        // Only fetch this teacher
        try {
            const teacher = await fetchSingleTeacherFromBackend(currentUser.id);
            teachersRaw = [teacher];
            // Set heading for teacher
            const heading = document.getElementById('mainHeading');
            if (heading) heading.innerText = 'Welcome Teacher';
        } catch (e) {
            teacherList.innerHTML = '<div class="alert alert-danger">Failed to load your teacher profile.</div>';
            return;
        }
    } else {
        // Fetch all teachers
        try {
            teachersRaw = await fetchTeachersFromBackend();
            // Set heading for students
            const heading = document.getElementById('mainHeading');
            if (heading) heading.innerText = "let's meet our Teachers";
        } catch (e) {
            teacherList.innerHTML = '<div class="alert alert-danger">Failed to load teachers.</div>';
            return;
        }
    }
    const teachers = teachersRaw.map(t => TeacherFactory.create(t, currentUser));
    const iterator = new TeacherIterator(teachers);
    let index = 0;
    while (iterator.hasNext()) {
        const teacher = iterator.next();
        const card = document.createElement('div');
        card.className = 'col-md-4';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', index * 300);
        card.innerHTML = `
            <div class="services p-4 bg-brand rounded-3 shadow-effect">
                <div class="iconbox rounded-3"><i class="fa-solid fa-chalkboard-teacher"></i></div>
                <h5 class="mt-4 mb-2">${teacher.name}</h5>
                <p class="lead mt-2 mb-4">${teacher.courseCode} - ${teacher.courseName}</p>
                ${ButtonStrategy.getButton(teacher, userType)}
            </div>
        `;
        teacherList.appendChild(card);
        index++;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('teacher-list')) {
        renderTeachersOOP();
    }
});

// Strategy Pattern: Robust error handling for all fetch calls
async function fetchWithErrorHandling(url, options) {
    const response = await fetch(url, options);
    let responseBody;
    try {
        responseBody = await response.clone().json();
    } catch {
        responseBody = await response.text();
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

// Factory Method Pattern: Encapsulate quiz payload creation
function createQuizPayload() {
    const titleInput = document.getElementById('quizTitle');
    const durationInput = document.getElementById('quizDuration');
    const marksInput = document.getElementById('totalMarks');
    const attemptsInput = document.getElementById('noOfAttempts');
    if (!titleInput || !durationInput || !marksInput || !attemptsInput) {
        alert('Quiz form fields are missing from the page!');
        return null;
    }
    const payload = {
        Title: titleInput.value,
        Duration: parseInt(durationInput.value),
        Total_Marks: parseInt(marksInput.value),
        No_of_Attempts: parseInt(attemptsInput.value),
        Creation_Date: new Date().toISOString(),
        is_published: false
    };
    const currentUser = getCurrentUser(); // Get current user from localStorage
    if (currentUser && currentUser.id) {
        payload.Admin_ID = currentUser.id; // Add Admin_ID to the payload
    }
    return payload;
}

// Track modal mode: 'add' or 'edit'
let quizModalMode = 'add';

// Utility to set modal action button text and class
function setQuizModalAction(isEdit) {
    const btn = document.getElementById('quizModalActionBtn');
    const text = document.getElementById('quizModalActionText');
    if (!btn || !text) return;
    if (isEdit) {
        quizModalMode = 'edit';
        btn.classList.remove('btn-add-questions');
        btn.classList.add('btn-save-quiz');
        text.textContent = 'Save Quiz';
    } else {
        quizModalMode = 'add';
        btn.classList.remove('btn-save-quiz');
        btn.classList.add('btn-add-questions');
        text.textContent = 'Add Questions';
    }
}

// When opening the modal for a new quiz
const addQuizBtn = document.querySelector('[data-bs-target="#addQuizModal"]');
if (addQuizBtn) {
    addQuizBtn.addEventListener('click', function() {
        setQuizModalAction(false); // Set to Add Questions for new quiz
        // Optionally clear form fields here
        document.getElementById('quizId').value = '';
        document.getElementById('quizTitle').value = '';
        document.getElementById('quizDuration').value = '';
        document.getElementById('totalMarks').value = '';
        document.getElementById('noOfAttempts').value = '';
    });
}

// Modal action button handler
const quizModalActionBtn = document.getElementById('quizModalActionBtn');
if (quizModalActionBtn) {
    quizModalActionBtn.onclick = async function() {
        const quizIdInput = document.getElementById('quizId');
        let quizId = quizIdInput && quizIdInput.value ? parseInt(quizIdInput.value) : null;
        let quizPayload = createQuizPayload();
        if (!quizPayload) return;
        try {
            if (quizModalMode === 'edit' && quizId) {
                // Save Quiz: update existing quiz, refresh table, close modal
                quizPayload.Quiz_ID = quizId;
                await fetchWithErrorHandling(`/api/crud/quizzes/${quizId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(quizPayload)
                });
                const modal = bootstrap.Modal.getInstance(document.getElementById('addQuizModal'));
                if (modal) modal.hide();
                loadQuizzes();
            } else {
                // Add Questions: create new quiz, redirect to Questions.html
                const data = await fetchWithErrorHandling('/api/crud/quizzes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(quizPayload)
                });
                quizId = data.quiz_ID || data.Quiz_ID;
                if (quizId) {
                    window.location.href = `Questions.html?quizId=${quizId}`;
                } else {
                    alert('Quiz creation failed!');
                }
            }
        } catch (err) {
            alert('Quiz creation or update failed: ' + err.message);
        }
    };
}

// Fetch and render quizzes from backend
async function loadQuizzes() {
  const tbody = document.getElementById('quizTableBody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="6">Loading...</td></tr>';
  try {
    const currentUser = getCurrentUser();
    const userType = getCurrentUserType();
    let quizzes = [];
    if (userType === 'teacher' && currentUser && currentUser.id) {
      // Admin: fetch all quizzes by this admin
      quizzes = await fetchWithErrorHandling(`/api/crud/quizzes/admin/${currentUser.id}`);
    } else {
      // For students, quizzes are fetched when a teacher is selected (see showTeacherQuizzes)
      quizzes = [];
    }
    tbody.innerHTML = '';
    quizzes.forEach(quiz => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${quiz.title}</td>
        <td>${quiz.creation_Date ? new Date(quiz.creation_Date).toLocaleString() : ''}</td>
        <td>${quiz.no_of_Attempts}</td>
        <td>${quiz.total_Marks}</td>
        <td>${quiz.is_published ? 'Yes' : 'No'}</td>
        <td class="action-cell">
          <button class="btn btn-warning btn-action btn-edit-quiz w-100 mb-2" onclick="editQuiz(${quiz.quiz_ID})">Edit</button>
          <button class="btn btn-danger btn-action btn-delete-quiz w-100" onclick="deleteQuiz(${quiz.quiz_ID})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
    if (quizzes.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6">No quizzes found.</td></tr>';
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="6">Error loading quizzes: ${err.message}</td></tr>`;
  }
}

// Call loadQuizzes on page load if quizTableBody exists
if (document.getElementById('quizTableBody')) {
  loadQuizzes();
}

// Remove old editQuiz logic and replace with redirect
window.editQuiz = function(id) {
    window.location.href = `Questions.html?quizId=${id}`;
};

// Robust fetch for deleteQuiz (handle empty response and show alert)
window.deleteQuiz = async function(id) {
    if (!confirm('Are you sure you want to delete this quiz?')) return;
    try {
        const response = await fetch(`/api/crud/quizzes/${id}`, { method: 'DELETE' });
        if (!response.ok && response.status !== 204) {
            let msg = 'Request failed.';
            try { msg = (await response.json()).message; } catch { msg = await response.text(); }
            throw new Error(msg);
        }
        alert('Quiz deleted successfully!');
        loadQuizzes();
    } catch (err) {
        alert('Error deleting quiz: ' + err.message);
    }
};

// Test Panel Functions (override for testpanel.html to always use quizId=1 for testing)
if (window.location.pathname.includes('testpanel.html')) {
    // Iterator Pattern: for navigating questions
    window.currentQuestionIndex = 0;
    window.answers = {};
    window.activeQuestions = [];
    window.activeQuiz = null;
    let timerInterval;
    let timeLeft = 0;

    // Strategy Pattern: for scoring (simple correct/incorrect)
    function calculateScore() {
        let score = 0;
        window.activeQuestions.forEach((q, idx) => {
            const options = q.Options || q.options || [];
            const correctIndex = (q.Correct_Answer || q.correct_Answer || q.correct_answer || 1) - 1;
            const userIndex = window.answers[idx] ? window.answers[idx] - 1 : -1;
            const correctOption = (correctIndex >= 0 && correctIndex < options.length) ? options[correctIndex] : null;
            const userOption = (userIndex >= 0 && userIndex < options.length) ? options[userIndex] : null;
            if (
                userOption &&
                correctOption &&
                (userOption.Option_Text || userOption.option_Text) === (correctOption.Option_Text || correctOption.option_Text)
            ) {
                score += q.Marks || q.marks || 1;
            }
        });
        return score;
    }

    function startQuiz(duration) {
        // Creational: quiz and questions already created from backend
        if (!window.activeQuestions || window.activeQuestions.length === 0) {
            document.getElementById('mcq-content').innerHTML = '<div class="alert alert-warning">No questions found for this quiz.</div>';
            return;
        }
        document.getElementById('results').style.display = 'none';
        document.getElementById('mcq-content').style.display = 'block';
        timeLeft = duration * 60;
        startTimer();
        loadQuestion();
        window.addEventListener('beforeunload', preventNavigation);
        history.pushState(null, null, location.href);
        window.addEventListener('popstate', () => history.pushState(null, null, location.href));
        // Commented out to prevent error: blockKeyboardShortcuts is not defined
        // document.addEventListener('keydown', blockKeyboardShortcuts);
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

    function preventNavigation(event) {
        event.preventDefault();
        event.returnValue = 'Leaving the page will end your quiz. Are you sure?';
    }

    function loadQuestion() {
        const question = window.activeQuestions[window.currentQuestionIndex];
        document.getElementById('question-counter').textContent = `Question ${window.currentQuestionIndex + 1} of ${window.activeQuestions.length}`;
        document.getElementById('question-text').textContent = question.Statement || question.statement || '';
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        (question.Options || []).forEach((option, index) => {
            const label = option.Option_Text || option.option_Text || option.text || '';
            const div = document.createElement('div');
            div.className = 'form-check';
            div.innerHTML = `
                <input class="form-check-input" type="radio" name="option" id="option${index}" value="${index + 1}" ${window.answers[window.currentQuestionIndex] == index + 1 ? 'checked' : ''}>
                <label class="form-check-label" for="option${index}">${label}</label>
            `;
            optionsDiv.appendChild(div);
        });
        const prevBtn = document.getElementById('prev-btn');
        if (prevBtn) prevBtn.disabled = window.currentQuestionIndex === 0;
        const nextBtn = document.getElementById('next-btn');
        if (nextBtn) nextBtn.disabled = window.currentQuestionIndex === window.activeQuestions.length - 1;
        const skipBtn = document.getElementById('skip-btn');
        if (skipBtn) skipBtn.disabled = window.currentQuestionIndex === window.activeQuestions.length - 1;
        document.querySelectorAll('input[name="option"]').forEach(input => {
            input.addEventListener('change', () => {
                window.answers[window.currentQuestionIndex] = parseInt(input.value);
            });
        });
    }

    function endQuiz() {
        clearInterval(timerInterval);
        document.getElementById('mcq-content').style.display = 'none';
        document.getElementById('results').style.display = 'block';
        const timerCard = document.getElementById('time-remaining-card');
        if (timerCard) {
            timerCard.style.display = 'none';
        }
        let score = calculateScore();
        const resultsContent = document.getElementById('results-content');
        resultsContent.innerHTML = '<h3>Your Results</h3>';
        window.activeQuestions.forEach((q, index) => {
            const userAnswer = window.answers[index];
            const options = q.Options || q.options || [];
            const correctIndex = (q.Correct_Answer || q.correct_Answer || q.correct_answer || 1) - 1;
            const userIndex = userAnswer ? userAnswer - 1 : -1;
            const correctOption = (correctIndex >= 0 && correctIndex < options.length) ? options[correctIndex] : null;
            const userOption = (userIndex >= 0 && userIndex < options.length) ? options[userIndex] : null;
            const correctText = correctOption ? (correctOption.Option_Text || correctOption.option_Text || '') : '';
            const userText = userOption ? (userOption.Option_Text || userOption.option_Text || '') : 'Not answered';
            const isCorrect = userIndex === correctIndex && userOption && correctOption && (userOption.Option_Text || userOption.option_Text) === (correctOption.Option_Text || correctOption.option_Text);
            resultsContent.innerHTML += `
                <p>Question ${index + 1}: ${q.Statement || q.statement || ''}<br>
                Your Answer: ${userText}<br>
                Correct Answer: ${correctText}<br>
                Status: ${isCorrect ? 'Correct' : 'Incorrect'}</p>
            `;
        });
        resultsContent.innerHTML += `<h4>Final Score: ${score}/${window.activeQuestions.reduce((sum, q) => sum + (q.Marks || q.marks || 1), 0)}</h4>`;
        // Submit result to backend
        const quizId = window.activeQuiz.quiz_ID || window.activeQuiz.Quiz_ID;
        const startTime = window.quizStartTime || Date.now();
        const submitTime = Date.now();
        submitQuizResult(score, window.activeQuestions.reduce((sum, q) => sum + (q.Marks || q.marks || 1), 0), quizId, startTime, submitTime);
        window.removeEventListener('beforeunload', preventNavigation);
        // Commented out to prevent error: blockKeyboardShortcuts is not defined
        // document.removeEventListener('keydown', blockKeyboardShortcuts);
    }

    // Button event listeners
    document.addEventListener('DOMContentLoaded', () => {
        const prevBtn = document.getElementById('prev-btn');
        if (prevBtn) prevBtn.onclick = function() {
            if (window.currentQuestionIndex > 0) {
                window.currentQuestionIndex--;
                loadQuestion();
            }
        };
        const nextBtn = document.getElementById('next-btn');
        if (nextBtn) nextBtn.onclick = function() {
            if (window.currentQuestionIndex < window.activeQuestions.length - 1) {
                window.currentQuestionIndex++;
                loadQuestion();
            }
        };
        const skipBtn = document.getElementById('skip-btn');
        if (skipBtn) skipBtn.onclick = function() {
            if (window.currentQuestionIndex < window.activeQuestions.length - 1) {
                window.currentQuestionIndex++;
                loadQuestion();
            }
        };
        const submitBtn = document.getElementById('submit-btn');
        if (submitBtn) {
            submitBtn.onclick = endQuiz;
        }
    });

    // Fetch quiz and questions as before
    document.addEventListener('DOMContentLoaded', async () => {
        const urlParams = new URLSearchParams(window.location.search);
        let quizId = urlParams.get('quizId');
        if (!quizId) {
            quizId = '1'; // Set default quiz ID to 1 for testing
        }
        try {
            const apiBase = getApiBaseUrl();
            // Fetch quiz info
            const quiz = await fetchWithErrorHandling(`${apiBase}/quizzes/${quizId}`);
            // Fetch questions for this quiz
            const questions = await fetchWithErrorHandling(`${apiBase}/questions/quiz/${quizId}`);
            if (!quiz || !questions || questions.length === 0) {
                document.getElementById('mcq-content').innerHTML = '<div class="alert alert-warning">No questions found for this quiz.</div>';
                return;
            }
            window.activeQuiz = quiz;
            window.activeQuestions = questions.map(q => ({
                ...(q.question || q.Question || q),
                Options: q.options || q.Options || []
            }));
            window.currentQuestionIndex = 0;
            window.answers = {};
            window.quizStartTime = Date.now();
            startQuiz(quiz.duration); // duration in minutes
        } catch (err) {
            document.getElementById('mcq-content').innerHTML = `<div class='alert alert-danger'>Error loading quiz: ${err.message}</div>`;
        }
    });
}

// Helper to get API base URL
function getApiBaseUrl() {
    // If running on localhost:5500 or similar, use the backend port (adjust if needed)
    if (window.location.hostname === 'localhost' && window.location.port === '5500') {
        return 'http://localhost:5240/api/crud'; // Adjust to your backend port
    }
    return '/api/crud';
}

async function submitQuizResult(obtainedMarks, totalMarks, quizId, startTime, submitTime) {
    const regNumber = generateDummyRegNumber();
    const result = {
        regNumber: regNumber,
        Quiz_ID: quizId,
        Result_Date: new Date().toISOString(),
        Obtained_Marks: obtainedMarks,
        attempt_number: 1, // For now, always 1
        start_time: new Date(startTime).toISOString(),
        submit_time: new Date(submitTime).toISOString()
    };
    try {
        await fetch('/api/crud/results', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(result)
        });
    } catch (err) {
        console.error('Failed to submit result:', err);
    }
}

function generateDummyRegNumber() {
    // Implement your logic to generate a dummy regNumber here
    return 'DUMMY-' + Date.now();
}

// When a student selects a teacher (e.g., clicks a button)
async function showTeacherQuizzes(teacherId) {
    const tbody = document.getElementById('quizTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="6">Loading...</td></tr>';
    try {
        const quizzes = await fetchWithErrorHandling(`/api/crud/quizzes/published/${teacherId}`);
        tbody.innerHTML = '';
        quizzes.forEach(quiz => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${quiz.title}</td>
                <td>${quiz.creation_Date ? new Date(quiz.creation_Date).toLocaleString() : ''}</td>
                <td>${quiz.no_of_Attempts}</td>
                <td>${quiz.total_Marks}</td>
                <td>${quiz.is_published ? 'Yes' : 'No'}</td>
                <td class="action-cell">
                  <button class="btn btn-primary w-100" onclick="window.location.href='testpanel.html?quizId=' + quiz.quiz_ID">Take Quiz</button>
                </td>
            `;
            tbody.appendChild(row);
        });
        if (quizzes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6">No published quizzes found for this teacher.</td></tr>';
        }
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="6">Error loading quizzes: ${err.message}</td></tr>`;
    }
}
