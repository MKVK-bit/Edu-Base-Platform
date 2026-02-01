let selectedRole = 'student';

// 1. Toggle between Student and Mentor on Login Page
function toggleRole(role) {
    selectedRole = role;
    const sBtn = document.getElementById('btn-student');
    const mBtn = document.getElementById('btn-mentor');

    if (role === 'student') {
        sBtn.className = "flex-1 py-2 text-sm font-bold rounded-lg bg-white shadow-sm transition-all";
        mBtn.className = "flex-1 py-2 text-sm font-medium text-slate-500 rounded-lg transition-all";
    } else {
        mBtn.className = "flex-1 py-2 text-sm font-bold rounded-lg bg-white shadow-sm transition-all";
        sBtn.className = "flex-1 py-2 text-sm font-medium text-slate-500 rounded-lg transition-all";
    }
}

// 2. Handle Login Form
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('userEmail').value;
    
    // UI Transitions
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('app-page').classList.remove('hidden');

    // Update Navbar Data
    document.getElementById('nav-name').innerText = email.split('@')[0];
    document.getElementById('nav-role').innerText = selectedRole;

    // Show correct dashboard
    if (selectedRole === 'student') {
        document.getElementById('student-view').classList.remove('hidden');
        document.getElementById('mentor-view').classList.add('hidden');
    } else {
        document.getElementById('mentor-view').classList.remove('hidden');
        document.getElementById('student-view').classList.add('hidden');
    }
});