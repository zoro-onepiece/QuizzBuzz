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
        // Only show the current teacher's card with Manage Quizzes button
        RoleStrategy.teacher(teacherId);
    } else if (role === 'student') {
        // Show all teachers for students
        RoleStrategy.student();
    } else {
        // Unknown role, show error or redirect
        alert('Unknown user role. Please log in again.');
        window.location.href = 'login.html';
    }
}); 