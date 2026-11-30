// Inicializar iconos de Lucide
        lucide.createIcons();

        // Lógica del botón desplegable de Curiosidades
        document.addEventListener('DOMContentLoaded', () => {
            const btnCuriosidades = document.getElementById('btn-curiosidades');
            const listaCuriosidades = document.getElementById('lista-curiosidades');
            const btnTexto = document.getElementById('btn-curiosidades-texto');
            const btnIcono = document.getElementById('btn-curiosidades-icono');

            if (btnCuriosidades && listaCuriosidades) {
                btnCuriosidades.addEventListener('click', () => {
                    const estaOculto = listaCuriosidades.classList.contains('hidden');

                    if (estaOculto) {
                        // Mostrar lista
                        listaCuriosidades.classList.remove('hidden');
                        btnCuriosidades.setAttribute('aria-expanded', 'true');
                        btnTexto.textContent = 'OCULTAR CURIOSIDADES';
                        btnIcono.style.transform = 'rotate(180deg)';
                    } else {
                        // Ocultar lista
                        listaCuriosidades.classList.add('hidden');
                        btnCuriosidades.setAttribute('aria-expanded', 'false');
                        btnTexto.textContent = 'CURIOSIDADES DE SANTA CRUZ';
                        btnIcono.style.transform = 'rotate(0deg)';
                    }
                });
            }

            // Lógica del menú móvil
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');

            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });

                // Cerrar menú móvil al hacer clic en un enlace
                const mobileLinks = mobileMenu.querySelectorAll('a');
                mobileLinks.forEach(link => {
                    link.addEventListener('click', () => {
                        mobileMenu.classList.add('hidden');
                    });
                });
            }
        });
