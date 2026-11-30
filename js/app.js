document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
       КОМПОНЕНТ 2: Переключатель темы (с сохранением в LocalStorage)
       ======================================================== */
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeStatus = document.getElementById('theme-status');
    const savedTheme = localStorage.getItem('app-theme') || 'theme-light';

    document.body.className = savedTheme;
    updateThemeLabel(savedTheme);

    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('theme-dark');
        const newTheme = isDark ? 'theme-light' : 'theme-dark';
        document.body.className = newTheme;
        localStorage.setItem('app-theme', newTheme);
        updateThemeLabel(newTheme);
    });

    function updateThemeLabel(theme) {
        themeStatus.textContent = theme === 'theme-dark' ? 'Тёмная' : 'Светлая';
    }


    /* ========================================================
       КОМПОНЕНТ 1: Счётчик кликов
       ======================================================== */
    let count = 0;
    const counterDisplay = document.getElementById('counter-value');
    document.getElementById('counter-inc').addEventListener('click', () => {
        count++;
        counterDisplay.textContent = count;
    });
    document.getElementById('counter-dec').addEventListener('click', () => {
        count--;
        counterDisplay.textContent = count;
    });
    document.getElementById('counter-reset').addEventListener('click', () => {
        count = 0;
        counterDisplay.textContent = count;
    });


    /* ========================================================
       КОМПОНЕНТ 15: Показать/Скрыть пароль
       ======================================================== */
    const passField = document.getElementById('password-field');
    const passToggleBtn = document.getElementById('toggle-password-btn');

    passToggleBtn.addEventListener('click', () => {
        const isPassword = passField.type === 'password';
        passField.type = isPassword ? 'text' : 'password';
        passToggleBtn.textContent = isPassword ? '🙈' : '👁️';
    });


    /* ========================================================
       КОМПОНЕНТ 13: Прогресс-бар
       ======================================================== */
    let progress = 25;
    const progressFill = document.getElementById('progress-fill');
    let autoInterval = null;

    function setProgress(val) {
        progress = Math.min(100, Math.max(0, val));
        progressFill.style.width = `${progress}%`;
        progressFill.textContent = `${progress}%`;
    }

    document.getElementById('prog-inc').addEventListener('click', () => setProgress(progress + 10));
    document.getElementById('prog-dec').addEventListener('click', () => setProgress(progress - 10));

    document.getElementById('prog-auto').addEventListener('click', (e) => {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
            e.target.textContent = 'Автозапуск';
        } else {
            e.target.textContent = 'Остановить';
            autoInterval = setInterval(() => {
                if (progress >= 100) {
                    setProgress(0);
                } else {
                    setProgress(progress + 5);
                }
            }, 300);
        }
    });


    /* ========================================================
       КОМПОНЕНТ 4: Калькулятор
       ======================================================== */
    const calcScreen = document.getElementById('calc-screen');
    let currentInput = '0';
    let previousInput = null;
    let currentOp = null;
    let resetScreen = false;

    document.querySelector('.calc-keys').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        const act = btn.dataset.act;
        const val = btn.dataset.val;

        if (act === 'num') {
            if (currentInput === '0' || resetScreen) {
                currentInput = val === '.' ? '0.' : val;
                resetScreen = false;
            } else {
                if (val === '.' && currentInput.includes('.')) return;
                currentInput += val;
            }
            calcScreen.value = currentInput;
        }

        if (act === 'op') {
            previousInput = parseFloat(currentInput);
            currentOp = val;
            resetScreen = true;
        }

        if (act === 'eq') {
            if (currentOp && previousInput !== null) {
                const second = parseFloat(currentInput);
                let result = 0;
                switch (currentOp) {
                    case '+': result = previousInput + second; break;
                    case '-': result = previousInput - second; break;
                    case '*': result = previousInput * second; break;
                    case '/': result = second !== 0 ? previousInput / second : 'Ошибка'; break;
                }
                currentInput = String(result);
                calcScreen.value = currentInput;
                currentOp = null;
                previousInput = null;
                resetScreen = true;
            }
        }

        if (act === 'clear') {
            currentInput = '0';
            previousInput = null;
            currentOp = null;
            calcScreen.value = currentInput;
        }

        if (act === 'del') {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            calcScreen.value = currentInput;
        }
    });


    /* ========================================================
       КОМПОНЕНТ 9: Форма с валидацией (проверка отправки)
       ======================================================== */
    const feedbackForm = document.getElementById('feedback-form');
    const formSuccessAlert = document.getElementById('form-success');

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Используем встроенную HTML5 валидацию браузера
        if (feedbackForm.checkValidity()) {
            formSuccessAlert.hidden = false;
            setTimeout(() => { formSuccessAlert.hidden = true; }, 4000);
            feedbackForm.reset();
        } else {
            // Вызываем стандартные подсказки при некорректном вводе
            feedbackForm.reportValidity();
        }
    });


    /* ========================================================
       КОМПОНЕНТ 6: Модальное окно (Drag & Resize - Усложненное 2)
       ======================================================== */
    const modalOverlay = document.getElementById('modal-overlay');
    const modalWindow = document.getElementById('draggable-modal');
    const dragHandle = document.getElementById('modal-drag-handle');
    const openModalBtn = document.getElementById('open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOkBtn = document.getElementById('modal-ok-btn');

    function openModal() {
        modalOverlay.hidden = false;
        // Центрируем окно при первом открытии
        modalWindow.style.top = '50%';
        modalWindow.style.left = '50%';
        modalWindow.style.transform = 'translate(-50%, -50%)';
    }

    function closeModal() {
        modalOverlay.hidden = true;
    }

    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    modalOkBtn.addEventListener('click', closeModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.hidden) closeModal();
    });

    // Логика Drag & Drop
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    dragHandle.addEventListener('mousedown', (e) => {
        // Исключаем закрытие при клике на крестик в шапке
        if (e.target === closeModalBtn) return;

        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;

        const rect = modalWindow.getBoundingClientRect();
        // Сбрасываем transform и фиксируем точные координаты в пикселях
        modalWindow.style.transform = 'none';
        modalWindow.style.left = `${rect.left}px`;
        modalWindow.style.top = `${rect.top}px`;

        initialLeft = rect.left;
        initialTop = rect.top;

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });

    function onMouseMove(e) {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        modalWindow.style.left = `${initialLeft + dx}px`;
        modalWindow.style.top = `${initialTop + dy}px`;
    }

    function onMouseUp() {
        isDragging = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }
});