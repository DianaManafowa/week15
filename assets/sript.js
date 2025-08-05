
// Массив городов
const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'];
const temperatures = [];

// Функция для получения температур
const getTemperatures = () => {
    cities.forEach(city => {
        const temp = Number(prompt(`Введите температуру для города ${city}`));
        temperatures.push(temp);
    });
};

// Функция для отображения данных
const displayWeatherData = () => {
    const weatherContainer = document.getElementById('weather-data');
    const statsContainer = document.getElementById('stats');

    // Очищаем контейнеры
    weatherContainer.innerHTML = '';
    statsContainer.innerHTML = '';

    // Отображаем данные по городам
    cities.forEach((city, index) => {
        const temp = temperatures[index];
        const cityCard = document.createElement('div');
        cityCard.className = 'city-card';
        cityCard.innerHTML = `
            <span>${city}</span>
            <span class="${temp > 25 ? 'hot' : temp < 5 ? 'cold' : ''}">${temp}°C</span>
        `;
        weatherContainer.appendChild(cityCard);
    });

    // Рассчитываем статистику
    const maxTemp = Math.max(...temperatures);
    const minTemp = Math.min(...temperatures);
    const maxTempCity = cities[temperatures.indexOf(maxTemp)];
    const minTempCity = cities[temperatures.indexOf(minTemp)];

    // Отображаем статистику
    statsContainer.innerHTML = `
        <div class="stats-item">Максимальная температура: <span class="hot">${maxTemp}°C</span> (${maxTempCity})</div>
        <div class="stats-item">Минимальная температура: <span class="cold">${minTemp}°C</span> (${minTempCity})</div>
    `;
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    getTemperatures();
    displayWeatherData();
});