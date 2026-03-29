 const modeToggle = document.getElementById('modeToggle');
        const body = document.body;

        const updateMode = () => {
            if (body.classList.contains('light-mode')) {
                body.classList.remove('light-mode');
                modeToggle.textContent = '🌙';
                modeToggle.setAttribute('aria-label', 'Alternar para modo claro');
            } else {
                body.classList.add('light-mode');
                modeToggle.textContent = '☀️';
                modeToggle.setAttribute('aria-label', 'Alternar para modo escuro');
            }
        };

        modeToggle.addEventListener('click', updateMode);
        modeToggle.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                updateMode();
            }
        });