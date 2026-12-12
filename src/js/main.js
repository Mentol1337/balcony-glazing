// Точка входу проєкту. Webpack збирає всі модулі в один файл dist/script.js
import './slider'; // готовий слайдер з архіву (його за ТЗ не чіпаємо)

import modals from './modules/modals';
import tabs from './modules/tabs';
import forms from './modules/forms';
import changeModalState from './modules/changeModalState';
import timer from './modules/timer';
import images from './modules/images';

window.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Спільний об'єкт, куди калькулятор збирає вибір користувача.
    // Його ж forms.js відправляє разом з останньою формою калькулятора.
    const modalState = {};
    const deadline = '2026-12-27T23:59:59';

    changeModalState(modalState);
    modals(modalState);

    // Таби «Скління балконів і лоджій» (п. 5 ТЗ) — клас active на посиланні
    tabs({
        headerSelector: '.glazing_slider',
        itemSelector: '.glazing_block',
        contentSelector: '.glazing_content',
        activeClass: 'active'
    });

    // Таби «Оздоблення» (п. 7 ТЗ) — клас after_click
    tabs({
        headerSelector: '.decoration_slider',
        itemSelector: '.decoration_item',
        contentSelector: '.decoration_content .internal, .decoration_content .external, .decoration_content .rising, .decoration_content .roof',
        activeClass: 'after_click'
    });

    forms(modalState);
    timer('#timer', deadline);
    images();
});
