// Функция для регистрации
function registerUser(username, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Пользователь с такой почтой уже существует!');
        return false;
    }

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Автоматический вход после регистрации
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
}

// Функция для входа
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

// Проверка авторизации
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user && (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html'))) {
        window.location.href = 'superiority.html';
    }
    return user ? JSON.parse(user) : null;
}

// Выход
function logout() {
    localStorage.removeItem('currentUser');
    window.location.reload();
}
