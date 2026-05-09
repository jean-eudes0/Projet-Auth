   // ── Au chargement : pré-remplit l'email si "Se souvenir de moi" avait été coché ──
        window.addEventListener('DOMContentLoaded', () => {
            const savedEmail = localStorage.getItem('rememberedEmail');
            if (savedEmail) {
                document.getElementById('email').value    = savedEmail;
                document.getElementById('remember').checked = true;
            }
        });
 
        function login() {
            const email    = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
 
            const errorMsg   = document.getElementById('error-msg');
            const successMsg = document.getElementById('success-msg');
 
            // Réinitialise les messages
            errorMsg.style.display   = 'none';
            successMsg.style.display = 'none';
 
            // ── Validations ──
            if (!email || !password) {
                return showError('Veuillez remplir tous les champs.');
            }
 
            // ── Recherche l'utilisateur dans localStorage ──
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user  = users.find(u => u.email === email && u.password === password);
 
            if (!user) {
                return showError('Email ou mot de passe incorrect.');
            }
 
            // ── Gère "Se souvenir de moi" ──
            if (remember) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
 
            // ── Crée la session ──
            const now = new Date();
            const loginTime = now.toLocaleDateString('fr-FR') + ' à ' + now.toLocaleTimeString('fr-FR');
 
            sessionStorage.setItem('currentUser', JSON.stringify({
                firstname: user.firstname,
                lastname:  user.lastname,
                email:     user.email,
                loginTime: loginTime
            }));
 
            // ── Succès → redirige vers le dashboard ──
            successMsg.textContent   = 'Connexion réussie ! Redirection...';
            successMsg.style.display = 'block';
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
 
        function showError(message) {
            const errorMsg         = document.getElementById('error-msg');
            errorMsg.textContent   = message;
            errorMsg.style.display = 'block';
        }