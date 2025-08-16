document.addEventListener('DOMContentLoaded', function () {
    const checkbox = document.getElementById('chk');

    checkbox.addEventListener('change', function () {
        const loginForm = document.querySelector('.login');
        const signupLabel = document.querySelector('.signup label');

        if (checkbox.checked) {
            loginForm.style.transform = 'translateY(-500px)';
            signupLabel.style.transform = 'scale(1)';
        } else {
            loginForm.style.transform = 'translateY(-180px)';
            signupLabel.style.transform = 'scale(0.6)';
        }
    });
});
