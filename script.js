function toggleMenu() {
            const menubar = document.getElementById('mobileMenu');
            const hamburger = document.querySelector('.hamburger');
            menubar.classList.toggle('active');
            hamburger.classList.toggle('hamburger-active');
        }

        const dropdownLinks = document.querySelectorAll('.menubar ul li.dropdown > a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const dropdownMenu = this.nextElementSibling;
                dropdownMenu.classList.toggle('show');
            });
        });