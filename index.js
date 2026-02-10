document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. HERO SLIDER ---
    const track = document.querySelector('.hero-slider-track');
    const slides = document.querySelectorAll('.hero-slider-track img');
    const nextBtn = document.querySelector('.hero-next');
    const prevBtn = document.querySelector('.hero-prev');
    let index = 0;

    function updateSlider() {
        if (!track || slides.length === 0) return;
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn?.addEventListener('click', () => {
        index = (index === slides.length - 1) ? 0 : index + 1;
        updateSlider();
    });

    prevBtn?.addEventListener('click', () => {
        index = (index === 0) ? slides.length - 1 : index - 1;
        updateSlider();
    });

    if (slides.length > 0) {
        setInterval(() => {
            index = (index === slides.length - 1) ? 0 : index + 1;
            updateSlider();
        }, 5000);
    }

    // --- 2. PROJE MODAL (GÖRÜNTÜLE) ---
    const modal = document.getElementById('projectModal');
    const modalContent = document.querySelector('.modal-content');

    document.querySelectorAll('.view-project').forEach(btn => {
        btn.addEventListener('click', () => {
            const imagesStr = btn.getAttribute('data-images');
            const title = btn.getAttribute('data-title');
            if (!imagesStr || !modalContent) return;

            const images = imagesStr.split(',');
            
            modalContent.innerHTML = `
                <span class="close-modal">&times;</span>
                <h3 style="color:#ff9800; margin-bottom:20px; font-size:24px;">${title}</h3>
                <div class="project-collage">
                    ${images.map(img => `<img src="${img.trim()}" alt="Proje" onerror="this.src='https://via.placeholder.com/400x300?text=Resim+Yok'">`).join('')}
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';

            modalContent.querySelector('.close-modal').addEventListener('click', closeModal);
        });
    });

    function closeModal() {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // --- 3. FORMSPREE AJAX GÖNDERİMİ ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const button = contactForm.querySelector('button[type="submit"]');
            const formData = new FormData(this);
            button.innerText = "Gönderiliyor...";
            button.disabled = true;

            try {
                const response = await fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    showToast("Mesajınız başarıyla iletildi!");
                    contactForm.reset();
                } else {
                    showToast("Bir sorun oluştu.");
                }
            } catch (error) {
                showToast("Bağlantı hatası.");
            } finally {
                button.innerText = "Gönder";
                button.disabled = false;
            }
        });
    }

    function showToast(message) {
        let container = document.querySelector('.toast-container') || (() => {
            const c = document.createElement('div');
            c.className = 'toast-container';
            document.body.appendChild(c);
            return c;
        })();
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    // --- 4. MOBİL MENÜ ---
    const menuToggle = document.getElementById('mobile-menu');
    const nav = document.querySelector('.nav');
    menuToggle?.addEventListener('click', () => {
        menuToggle.classList.toggle('is-active');
        nav.classList.toggle('active');
    });

    // --- 5. HİZMETLER GÖRSEL ANİMASYONU (DÜZELTİLDİ) ---
    // HTML'deki sınıf ismin .service-slider olduğu için burayı güncelledim
    const serviceSliders = document.querySelectorAll('.service-slider');

    serviceSliders.forEach(slider => {
        const images = slider.querySelectorAll('img');
        if (images.length <= 1) return;

        let currentImgIndex = 0;
        
        // İlk resmi görünür yap
        images.forEach((img, i) => {
            img.style.opacity = (i === 0) ? "1" : "0";
            img.classList.toggle('active', i === 0);
        });

        setInterval(() => {
            images[currentImgIndex].style.opacity = "0";
            images[currentImgIndex].classList.remove('active');
            
            currentImgIndex = (currentImgIndex + 1) % images.length;
            
            images[currentImgIndex].style.opacity = "1";
            images[currentImgIndex].classList.add('active');
        }, 3000);
    });
});