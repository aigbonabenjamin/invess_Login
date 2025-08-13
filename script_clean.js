function handleGoogleLogin() {
    alert('Google login clicked! In a real app, this would integrate with Google OAuth.');
}

function handleAppleLogin() {
    alert('Apple login clicked! In a real app, this would integrate with Apple Sign In.');
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    alert(`Login attempted with:\nEmail: ${email}\nPassword: ${password.replace(/./g, '*')}`);
}

function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.password-toggle');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁';
    }
}

function handleForgotPassword() {
    alert('Forgot password clicked! In a real app, this would open a password reset flow.');
}

function handleSignup() {
    alert('Sign up clicked! In a real app, this would navigate to the registration page.');
}

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    const loginForm = document.querySelector('.login-form');
    loginForm.style.opacity = '0';
    loginForm.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        loginForm.style.transition = 'all 0.6s ease-out';
        loginForm.style.opacity = '1';
        loginForm.style.transform = 'translateY(0)';
    }, 100);
    
    const promoContent = document.querySelector('.promo-content');
    if (promoContent) {
        promoContent.style.opacity = '0';
        promoContent.style.transform = 'translateX(30px)';
        
        setTimeout(() => {
            promoContent.style.transition = 'all 0.8s ease-out';
            promoContent.style.opacity = '1';
            promoContent.style.transform = 'translateX(0)';
        }, 300);
    }
});

function validateForm() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return false;
    }
    
    return true;
}

function handleLogin(event) {
    event.preventDefault();
    
    if (validateForm()) {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        const loginBtn = document.querySelector('.login-btn');
        const originalText = loginBtn.textContent;
        loginBtn.textContent = 'Logging in...';
        loginBtn.disabled = true;
        
        setTimeout(() => {
            loginBtn.textContent = originalText;
            loginBtn.disabled = false;
            alert(`Login attempted with:\nEmail: ${email}\nPassword: ${password.replace(/./g, '*')}`);
        }, 1500);
    }
}
