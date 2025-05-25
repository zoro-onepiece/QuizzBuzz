// Factory for creating UI components
const UIFactory = {
    createTeacherBox: (teacher, isCurrentUser = false) => {
        return `
            <div class="col-md-4 mb-4">
                <div class="card shadow-effect">
                    <div class="card-body">
                        <h5 class="card-title">${teacher.name}</h5>
                        <p class="card-text">${teacher.courseName}</p>
                        ${isCurrentUser ? 
                            `<button class="btn btn-brand w-100" onclick="window.location.href='adminPanel.html'">
                                <i class="fas fa-cog me-2"></i>Manage Quizzes
                            </button>` :
                            `<button class="btn btn-brand w-100" onclick="viewQuizzes(${teacher.id})">
                                <i class="fas fa-book-open me-2"></i>View Available Quizzes
                            </button>`
                        }
                    </div>
                </div>
            </div>
        `;
    },
    createQuizBox: (quiz) => {
        return `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${quiz.title}</h5>
                        <p class="card-text">${quiz.description}</p>
                        <button class="btn btn-warning" onclick="manageQuiz(${quiz.id})">Manage Quiz</button>
                    </div>
                </div>
            </div>
        `;
    },
    createStudentQuizBox: (quiz) => {
        return `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${quiz.title}</h5>
                        <p class="card-text">${quiz.description}</p>
                        <button class="btn btn-success" onclick="takeQuiz(${quiz.id})">Take Quiz</button>
                    </div>
                </div>
            </div>
        `;
    }
};

// Strategy for role-based rendering
const RoleStrategy = {
    teacher: async (teacherId) => {
        // Set heading
        document.getElementById('mainHeading').innerText = 'Welcome Teacher';
        // Fetch teacher info (for box)
        const teacherRes = await fetch(`/api/crud/teachers/${teacherId}`);
        const teacher = await teacherRes.json();
        const teacherContainer = document.getElementById('teacherContainer');
        // Only show the current teacher's card
        teacherContainer.innerHTML = UIFactory.createTeacherBox(teacher, true);
    },
    student: async () => {
        // Set heading
        document.getElementById('mainHeading').innerText = 'Meet Our Teachers';
        // Fetch all teachers
        const response = await fetch('/api/crud/teachers');
        const teachers = await response.json();
        const teacherContainer = document.getElementById('teacherContainer');
        // Show all teacher cards
        teacherContainer.innerHTML = teachers.map(teacher => UIFactory.createTeacherBox(teacher, false)).join('');
    }
};

// Function to render UI based on role
const renderUI = async (role, teacherId = null) => {
    if (role === 'teacher') {
        await RoleStrategy.teacher(teacherId);
    } else {
        await RoleStrategy.student();
    }
};

// Function to handle quiz submission and redirect
const submitQuiz = async (quizId, answers) => {
    const response = await fetch(`/api/quizzes/${quizId}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(answers)
    });
    if (response.ok) {
        window.location.href = '/home.html'; // Redirect to home page after submission
    }
};

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('role');
    const teacherId = localStorage.getItem('teacherId');
    if (!role) {
        // No role found, redirect to login
        window.location.href = 'login.html';
        return;
    }
    if (role === 'teacher' && !teacherId) {
        // Teacher role but no teacherId, redirect to login
        window.location.href = 'login.html';
        return;
    }
    if (role === 'teacher') {
        renderUI('teacher', teacherId);
    } else if (role === 'student') {
        renderUI('student');
    } else {
        // Unknown role, show error or redirect
        alert('Unknown user role. Please log in again.');
        window.location.href = 'login.html';
    }
}); 