
        function register() {
            // Récupération des valeurs
            const firstname        = document.getElementById('firstname').value.trim();
            const lastname         = document.getElementById('lastname').value.trim();
            const email            = document.getElementById('email').value.trim();
            const password         = document.getElementById('password').value;
            const confirmPassword  = document.getElementById('confirm-password').value;
            const terms            = document.getElementById('terms').checked;
 
            const errorMsg   = document.getElementById('error-msg');
            const successMsg = document.getElementById('success-msg');
 
            // Réinitialise les messages
            errorMsg.style.display   = 'none';
            successMsg.style.display = 'none';
 
            // ── Validations ──
            if (!firstname || !lastname) {
                return showError('Veuillez renseigner votre nom et prénom.');
            }
            if (!email) {
                return showError('Veuillez renseigner votre adresse email.');
            }
            if (password.length < 6) {
                return showError('Le mot de passe doit contenir au moins 6 caractères.');
            }
            if (password !== confirmPassword) {
                return showError('Les mots de passe ne correspondent pas.');
            }
            if (!terms) {
                return showError('Veuillez accepter les termes et conditions.');
            }
 
            // ── Vérifie si l'email est déjà utilisé ──
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const emailExiste = users.find(u => u.email === email);
            if (emailExiste) {
                return showError('Un compte avec cet email existe déjà.');
            }
 
            // ── Sauvegarde le nouvel utilisateur ──
            users.push({ firstname, lastname, email, password });
            localStorage.setItem('users', JSON.stringify(users));
 
            // ── Succès → redirige vers le login ──
            successMsg.textContent     = 'Compte créé avec succès ! Redirection...';
            successMsg.style.display   = 'block';
            setTimeout(() => {
                window.location.href = 'Login.html';
            }, 1500);
        }
 
        function showError(message) {
            const errorMsg         = document.getElementById('error-msg');
            errorMsg.textContent   = message;
            errorMsg.style.display = 'block';
        }
