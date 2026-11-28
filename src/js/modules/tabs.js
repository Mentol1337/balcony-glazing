// Універсальні таби (п. 5 і 7 ТЗ).
// Одна функція для обох блоків — без дублювання коду (п. 12 ТЗ).
//
// Як працює: у кожного пункту меню є елемент з класом виду "tree_link",
// "internal_link" тощо. Частина до "_link" — це клас блоку з контентом
// ("tree", "internal"). Так таби не залежать від порядку елементів,
// а це важливо, бо слайдер slick створює копії пунктів меню.

const getTabName = (link) => {
    const linkClass = Array.from(link.classList).find(cls => /_link$/.test(cls));
    return linkClass ? linkClass.replace('_link', '') : null;
};

const tabs = ({ headerSelector, itemSelector, contentSelector, activeClass, display = 'block' }) => {
    const header = document.querySelector(headerSelector);
    const contents = document.querySelectorAll(contentSelector);

    if (!header || !contents.length) {
        return;
    }

    const showTab = (name) => {
        // Ховаємо весь контент і показуємо потрібний
        contents.forEach(content => {
            content.style.display = content.classList.contains(name) ? display : 'none';
            if (content.classList.contains(name)) {
                content.classList.add('animated', 'fadeIn');
            }
        });

        // Перемикаємо активний стиль (у тому числі на копіях слайдера)
        header.querySelectorAll('[class*="_link"]').forEach(link => {
            link.classList.toggle(activeClass, getTabName(link) === name);
        });
    };

    // Делегування подій: один обробник на весь блок замість обробника на кожен пункт.
    // Клік і по картинці, і по надпису — closest знаходить батьківський пункт
    header.addEventListener('click', (e) => {
        const item = e.target.closest(itemSelector);
        if (!item) {
            return;
        }
        const link = item.querySelector('[class*="_link"]');
        const name = link && getTabName(link);
        if (name) {
            showTab(name);
        }
    });

    // Стартовий стан: перший таб
    const firstLink = header.querySelector('[class*="_link"]');
    if (firstLink) {
        showTab(getTabName(firstLink));
    }
};

export default tabs;
