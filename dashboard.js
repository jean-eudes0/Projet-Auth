       // ── Protection : vérifie la session dès le chargement ──
        window.addEventListener('DOMContentLoaded', () => {
            const session = JSON.parse(sessionStorage.getItem('currentUser'));
            console.log(session.firstname); 
            

            if (!session) {
                document.getElementById('error-msg').style.display = 'block';
                document.body.classList.add('ready');
                setTimeout(() => {
                    window.location.href = 'Login.html';
                }, 1500);
                return;
            }

            // Session trouvée → affiche les infos
            document.getElementById('display-name').textContent = session.firstname || 'Utilisateur';
            document.getElementById('display-fullname').textContent = `${session.firstname} ${session.lastname}`;
            document.getElementById('display-email').textContent = session.email;
            document.getElementById('display-time').textContent = session.loginTime || '--';

            
        });

        // ── Déconnexion ──
        function logout() {
            sessionStorage.removeItem('currentUser');
            window.location.href = 'Login.html';
        }