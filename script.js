
        
        const slides = [
            {
                title: "СОВРЕМЕННЫЙ СТИЛЬ",
                description: "Откройте для себя коллекцию, где каждая деталь продумана до мелочей"
            },
            {
                title: "УНИКАЛЬНОСТЬ",
                description: "Создайте свой неповторимый образ вместе с нами"
            },
            {
                title: "БЕЗУПРЕЧНОЕ КАЧЕСТВО",
                description: "Только лучшие материалы и проверенные решения"
            },
            {
                title: "БУДУЩЕЕ МОДЫ",
                description: "Будьте на шаг впереди с нашими инновационными решениями"
            }
        ];

        let currentSlide = 0;
        const slideElements = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const heroTitle = document.getElementById('heroTitle');
        const heroDesc = document.getElementById('heroDesc');

        function showSlide(index) {
            slideElements.forEach((slide, i) => {
                if (i === index) {
                    slide.classList.remove('inactive');
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                    slide.classList.add('inactive');
                }
            });

            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            heroTitle.textContent = slides[index].title;
            heroDesc.textContent = slides[index].description;
            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            showSlide(next);
        }

        function prevSlide() {
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prev);
        }

        document.getElementById('nextBtn').addEventListener('click', nextSlide);
        document.getElementById('prevBtn').addEventListener('click', prevSlide);

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => showSlide(index));
        });

        
        setInterval(nextSlide, 5000);

        
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            this.reset();
        });

