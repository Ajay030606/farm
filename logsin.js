// Replace demo logic with real API
document.getElementById('loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const formData = {
        loginId: document.getElementById('loginId').value,
        password: document.getElementById('password').value,
        role: document.getElementById('role').value
    };
    
    const res = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(formData)
    });
    
    const result = await res.json();
    if (result.success) {
        localStorage.setItem('user', JSON.stringify(result.user));
        window.location.href = result.user.role === 'owner' ? '/owner' : '/';
    }
});
