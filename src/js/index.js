import { global } from "./global.js";
import { getMoviesNowPlaying } from "./api/getData.js";
import { generateMovieCards } from "./utils/generateTemplate.js";
import { initSwiper } from "./components/swiper.js";
import { initTabs } from "./components/tabs.js";
import { toggleSpinner } from "./components/spinner.js";

/**
 * Отображает фильмы в прокате в слайдере
 */
async function displayNowPlayingMovies() {
  try {
    toggleSpinner(true);
    
    const nowPlayingData = await getMoviesNowPlaying(1);
    
    // Извлекаем первые 10 фильмов для слайдера
    const nowPlayingMovies = nowPlayingData.results.slice(0, 10);
    
    // Генерируем карточки фильмов
    const movieCards = generateMovieCards(nowPlayingMovies);
    
    // Находим контейнер для слайдера
    const sliderContainer = document.getElementById('now-playing-slider');
    if (sliderContainer) {
      sliderContainer.innerHTML = movieCards;
      
      // Инициализируем свайпер после добавления карточек
      initSwiper('#now-playing-slider .swiper');
    }
    
    // Также отображаем все фильмы в основной секции
    const mainContainer = document.getElementById('now-playing-movies');
    if (mainContainer) {
      mainContainer.innerHTML = generateMovieCards(nowPlayingData.results);
    }
    
    console.log(`Загружено ${nowPlayingMovies.length} фильмов в прокате`);
    
  } catch (error) {
    console.error("Ошибка при загрузке фильмов в прокате:", error);
    
    // Показываем сообщение об ошибке
    const errorContainer = document.getElementById('now-playing-movies');
    if (errorContainer) {
      errorContainer.innerHTML = `
        <div class="error-message">
          <h3>Не удалось загрузить фильмы</h3>
          <p>Попробуйте обновить страницу</p>
        </div>
      `;
    }
  } finally {
    toggleSpinner(false);
  }
}

/**
 * Инициализирует вкладки на главной странице
 */
function setupTabs() {
  initTabs();
  
  // Назначаем обработчики событий для вкладок
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const tabType = button.dataset.tab;
      
      if (tabType === 'now-playing') {
        // Фильмы в прокате уже загружены
        return;
      }
      
      // Здесь можно добавить логику для загрузки других типов фильмов
      // Например: популярные фильмы, топ рейтинга и т.д.
      console.log(`Переключение на вкладку: ${tabType}`);
    });
  });
}

/**
 * Инициализирует главную страницу
 */
async function initHomePage() {
  console.log("Инициализация главной страницы...");
  
  // 1. Загружаем и отображаем фильмы в прокате
  await displayNowPlayingMovies();
  
  // 2. Инициализируем вкладки
  setupTabs();
  
  // 3. Можно добавить загрузку других секций (популярные, топ рейтинга и т.д.)
  
  console.log("Главная страница инициализирована");
}

/**
 * Инициализирует страницу поиска
 */
function initSearchPage() {
  console.log("Инициализация страницы поиска...");
  
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      
      if (query) {
        // Здесь будет логика поиска
        console.log(`Поиск: ${query}`);
        
        // Временная заглушка
        const resultsContainer = document.getElementById('search-results');
        if (resultsContainer) {
          resultsContainer.innerHTML = `<p>Результаты поиска для: "${query}"</p>`;
        }
      }
    });
  }
}

/**
 * Инициализирует функции в зависимости от страницы
 */
function init() {
  const currentPage = global.currentPage || window.location.pathname;
  
  console.log(`Текущая страница: ${currentPage}`);
  
  switch (currentPage) {
    case "/":
    case "/index.html":
      initHomePage();
      break;
      
    case "/movie-details.html":
      console.log("Инициализация страницы деталей фильма...");
      // Здесь будет логика загрузки деталей фильма
      break;
      
    case "/tv-details.html":
      console.log("Инициализация страницы деталей сериала...");
      // Здесь будет логика загрузки деталей сериала
      break;
      
    case "/search.html":
      initSearchPage();
      break;
      
    default:
      console.log("Страница не распознана, инициализация главной страницы");
      if (document.getElementById('now-playing-movies')) {
        initHomePage();
      }
  }
}

// Инициализация при полной загрузке DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // Если DOM уже загружен, выполняем сразу
  init();
}

// Экспортируем функции для использования в других модулях
export { 
  init, 
  initHomePage, 
  displayNowPlayingMovies,
  initSearchPage 
};