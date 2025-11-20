// كلمة المرور الصحيحة
const CORRECT_PASSWORD = "1212";

// العناصر
const passwordScreen = document.getElementById('passwordScreen');
const card = document.querySelector('.card');
const passwordInput = document.getElementById('passwordInput');
const passwordBtn = document.getElementById('passwordBtn');
const errorMessage = document.getElementById('errorMessage');

// التحقق من كلمة المرور
function checkPassword() {
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === CORRECT_PASSWORD) {
        // كلمة المرور صحيحة
        passwordScreen.style.opacity = '0';
        setTimeout(() => {
            passwordScreen.style.display = 'none';
            card.style.display = 'block';
        }, 500);
    } else {
        // كلمة المرور خاطئة
        errorMessage.textContent = 'كلمة المرور غير صحيحة! حاولي مرة أخرى.';
        passwordInput.value = '';
        passwordInput.focus();
        
        // تأثير اهتزاز
        passwordInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            passwordInput.style.animation = '';
        }, 500);
    }
}

// أحداث
passwordBtn.addEventListener('click', checkPassword);

passwordInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

// الأحداث الأصلية للبطاقة (تبقى كما هي)
document.getElementById('surprise-btn').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('message').style.display = 'block';
});

document.getElementById('close-btn').addEventListener('click', function() {
    document.getElementById('message').style.display = 'none';
});