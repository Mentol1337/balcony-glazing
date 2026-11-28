// Розділ «Наши работы»: клік по картинці відкриває її на весь екран
// на темній напівпрозорій підкладці (п. 9 ТЗ).
// Окрему верстку робити заборонено, тому зображення створюємо через JS.

const images = () => {
    const worksSection = document.querySelector('.works');
    const overlay = document.querySelector('.overlay'); // є у верстці, за замовчуванням прихована
    const bigImage = document.createElement('img');

    if (!worksSection || !overlay) {
        return;
    }

    // Підкладка як flex-контейнер — картинка рівно по центру екрана
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.cursor = 'pointer';
    bigImage.style.maxWidth = '90%';
    bigImage.style.maxHeight = '90%';
    bigImage.style.boxShadow = '0 0 2rem rgba(0, 0, 0, 0.5)';
    bigImage.classList.add('animated', 'zoomIn');
    overlay.appendChild(bigImage);

    const hideImage = () => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    };

    // Делегування: один обробник на всю секцію замість восьми
    worksSection.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.classList.contains('preview')) {
            e.preventDefault(); // інакше браузер просто перейде за посиланням на картинку
            const path = target.parentNode.getAttribute('href');
            bigImage.setAttribute('src', path);
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    });

    // Клік по підкладці — усе зникає
    overlay.addEventListener('click', hideImage);

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
            hideImage();
        }
    });
};

export default images;
