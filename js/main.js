const buttons = document.querySelectorAll('.user-profile__btn');
const cards = document.querySelectorAll('.tracking-card');

const periodLabels = {
    daily: 'Yesterday',
    weekly: 'Last Week',
    monthly: 'Last Month'
};

let dashboardData = [];

fetch('./data.json')
    .then((response) => {
        if (!response.ok) {
            throw new Error('Не удалось загрузить data.json');
        }
        return response.json();
    })
    .then((data) => {
        dashboardData = data;
    })
    .catch((error) => {
        console.error('Ошибка загрузки данных:', error);
    });

function updateDashboard(timeframe) {
    if (!dashboardData.length) return;

    cards.forEach((card) => {
        const title = card.querySelector('.tracking-card__title').textContent;
        const activityData = dashboardData.find((item) => item.title === title);

        if (activityData) {
            const currentHours = activityData.timeframes[timeframe].current;
            const previousHours = activityData.timeframes[timeframe].previous;
            const currentEl = card.querySelector('.tracking-card__current-time');
            const previousEl = card.querySelector('.tracking-card__previous-time');
            currentEl.textContent = `${currentHours}hrs`;
            previousEl.textContent = `${periodLabels[timeframe]} - ${previousHours}hrs`;
        }
    });
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.classList.contains('is-active')) return;
        buttons.forEach((btn) => {
            btn.classList.remove('is-active');
            btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
        const selectedTimeframe = button.dataset.timeframe;
        updateDashboard(selectedTimeframe);
    });
});
