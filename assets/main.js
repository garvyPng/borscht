// Reveal sections on scroll using IntersectionObserver

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('section');

    const observerOptions = {
        threshold: 0.15,
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach((section) => {
        revealObserver.observe(section);
    });
});

// =========================
// Servings Adjustment Logic
// =========================

document.addEventListener('DOMContentLoaded', () => {
    let servings = 6;

    const servingsCount = document.getElementById('servings-count');
    const ingredientsTitle = document.querySelector('#ingredients h2');
    const ingredients = document.querySelectorAll('.ingredient');

    const baseServings = 6;

    const ingredientData = [500, 1, 2, 200, 1, 1, 1, 2, 1, 1, 3, 2, 1.5, 4, 2];

    function updateIngredients() {
        servingsCount.textContent = servings;
        ingredientsTitle.textContent = `Ingredients (${servings} servings)`;

        ingredients.forEach((item, index) => {
            const lines = item.innerHTML.split('<br>');
            const name = lines[0];
            const baseValue = ingredientData[index];
            const scaledValue = (baseValue / baseServings) * servings;

            let unit = lines[1].replace(/[0-9.]/g, '').trim();
            let value =
                typeof baseValue === 'number'
                    ? Number.isInteger(scaledValue)
                        ? scaledValue
                        : scaledValue.toFixed(1)
                    : baseValue;

            item.innerHTML = `${name}<br />${value} ${unit}`;
        });
    }

    document
        .getElementById('increase-servings')
        .addEventListener('click', () => {
            servings++;
            updateIngredients();
        });

    document
        .getElementById('decrease-servings')
        .addEventListener('click', () => {
            if (servings > 1) {
                servings--;
                updateIngredients();
            }
        });

    updateIngredients();
});

// =========================
// Timer Logic with Popup
// =========================

document.addEventListener('DOMContentLoaded', () => {
    let totalSeconds = 0;
    let remainingSeconds = 0;
    let timerInterval = null;

    const display = document.getElementById('timer-display');
    const presets = document.querySelectorAll('.preset');
    const customInput = document.getElementById('custom-minutes');
    const popup = document.getElementById('timer-popup');
    const closePopup = document.getElementById('close-popup');

    function formatTime(seconds) {
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    function updateDisplay() {
        display.textContent = formatTime(remainingSeconds);
    }

    presets.forEach((btn) => {
        btn.addEventListener('click', () => {
            presets.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            customInput.value = '';
            totalSeconds = Number(btn.dataset.minutes) * 60;
            remainingSeconds = totalSeconds;
            updateDisplay();
        });
    });

    customInput.addEventListener('input', () => {
        presets.forEach((b) => b.classList.remove('active'));
        totalSeconds = Number(customInput.value) * 60;
        remainingSeconds = totalSeconds;
        updateDisplay();
    });

    document.getElementById('start-timer').addEventListener('click', () => {
        if (timerInterval || remainingSeconds <= 0) return;

        timerInterval = setInterval(() => {
            remainingSeconds--;
            updateDisplay();

            if (remainingSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                popup.classList.add('active');
            }
        }, 1000);
    });

    document.getElementById('pause-timer').addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
    });

    document.getElementById('reset-timer').addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        remainingSeconds = totalSeconds;
        updateDisplay();
    });

    closePopup.addEventListener('click', () => {
        popup.classList.remove('active');
    });

    updateDisplay();
});

// =========================
// Cooking Steps Logic
// =========================

document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step');
    const progressBar = document.getElementById('steps-progress-bar');
    const popup = document.getElementById('steps-popup');
    const closePopup = document.getElementById('close-steps-popup');

    function updateProgress() {
        const completed = document.querySelectorAll('.step.completed').length;
        const total = steps.length;
        const percent = (completed / total) * 100;

        progressBar.style.width = `${percent}%`;

        if (completed === total) {
            popup.classList.add('active');
        }
    }

    steps.forEach((step) => {
        step.addEventListener('click', () => {
            step.classList.toggle('completed');
            updateProgress();
        });
    });

    closePopup.addEventListener('click', () => {
        popup.classList.remove('active');
    });
});
