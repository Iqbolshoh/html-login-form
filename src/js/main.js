// Client-side validation for the login form template.
// There is no backend: replace the success branch with a real request.
(function () {
    var form = document.getElementById('login-form');
    var message = document.getElementById('form-message');
    var fields = [
        { input: document.getElementById('username'), name: 'Username', min: 3 },
        { input: document.getElementById('password'), name: 'Password', min: 6 }
    ];

    function show(text, type) {
        message.textContent = text;
        message.className = 'form-message ' + type;
    }

    fields.forEach(function (field) {
        field.input.addEventListener('input', function () {
            field.input.classList.remove('invalid');
            field.input.removeAttribute('aria-invalid');
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        for (var i = 0; i < fields.length; i++) {
            var field = fields[i];
            var value = field.input.value.trim();
            var error = '';

            if (value === '') {
                error = field.name + ' is required.';
            } else if (value.length < field.min) {
                error = field.name + ' must be at least ' + field.min + ' characters.';
            }

            if (error) {
                field.input.classList.add('invalid');
                field.input.setAttribute('aria-invalid', 'true');
                field.input.focus();
                show(error, 'error');
                return;
            }
        }

        show('Welcome, ' + fields[0].input.value.trim() + '! (demo: no data was sent)', 'success');
        form.reset();
    });

    document.querySelectorAll('.social button').forEach(function (button) {
        button.addEventListener('click', function () {
            show(button.textContent + ' sign-in is not connected in this template.', 'error');
        });
    });
})();
