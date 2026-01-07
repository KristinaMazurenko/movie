import { initSwiper } from "../components/swiper.js";

/**
 * Генерирует HTML карточки для фильма
 * @param {Object} movie - Объект фильма
 * @param {boolean} isSlider - Для слайдера или нет
 * @returns {string} HTML строка карточки
 */
export const generateMovieCard = (movie, isSlider = false) => {
  const {
    id,
    title,
    poster_path,
    vote_average,
    release_date,
    overview,
    backdrop_path,
    name // Для TV shows
  } = movie;

  // Определяем название (для фильмов или сериалов)
  const contentTitle = title || name || 'Untitled';
  
  // Форматируем дату
  const releaseYear = release_date ? release_date.substring(0, 4) : 'N/A';
  
  // URL постера
  const posterUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : 'src/img/no-poster.jpg';
  
  // URL для бэкдропа (используется в слайдере)
  const backdropUrl = backdrop_path 
    ? `https://image.tmdb.org/t/p/original${backdrop_path}`
    : posterUrl;

  // Определяем цвет рейтинга
  const getRatingColor = (rating) => {
    if (rating >= 7.5) return 'rating-high';
    if (rating >= 5.0) return 'rating-medium';
    return 'rating-low';
  };

  // Для слайдера используем бэкдроп, для обычных карточек - постер
  const imageUrl = isSlider ? backdropUrl : posterUrl;
  const imageAlt = poster_path ? `Poster for ${contentTitle}` : 'No poster available';
  
  const ratingColorClass = getRatingColor(vote_average);
  const roundedRating = vote_average ? vote_average.toFixed(1) : 'N/A';

  // Обрезаем описание если нужно
  const shortOverview = overview 
    ? (overview.length > 150 ? `${overview.substring(0, 150)}...` : overview)
    : 'No description available.';

  return `
    <div class="${isSlider ? 'swiper-slide' : 'movie-card'}" data-movie-id="${id}">
      <img 
        src="${imageUrl}" 
        alt="${imageAlt}" 
        class="${isSlider ? 'slider-image' : 'movie-card-poster'} ${!poster_path ? 'no-poster' : ''}"
        onerror="this.src='src/img/no-poster.jpg'; this.classList.add('no-poster')"
      >
      <div class="${isSlider ? 'slider-content' : 'movie-card-content'}">
        <h3 class="${isSlider ? 'slider-title' : 'movie-card-title'}">${contentTitle}</h3>
        <div class="${isSlider ? 'slider-info' : 'movie-card-info'}">
          <span class="${isSlider ? 'slider-year' : 'movie-card-year'}">${releaseYear}</span>
          <span class="${isSlider ? 'slider-rating' : 'movie-card-rating'} ${ratingColorClass}">
            ⭐ ${roundedRating}
          </span>
        </div>
        ${!isSlider ? `<p class="movie-card-overview">${shortOverview}</p>` : ''}
      </div>
    </div>
  `;
};

/**
 * Генерирует HTML для нескольких карточек фильмов
 * @param {Array} movies - Массив объектов фильмов
 * @param {boolean} isSlider - Для слайдера или нет
 * @returns {string} HTML строка с карточками
 */
export const generateMovieCards = (movies, isSlider = false) => {
  if (!movies || !Array.isArray(movies)) {
    return '<div class="error-message">No movies to display</div>';
  }

  return movies
    .map(movie => generateMovieCard(movie, isSlider))
    .join('');
};

/**
 * Отображает список контента (фильмы или сериалы) в зависимости от указанного endpoint.
 * Получает данные о популярных фильмах или сериалах с помощью функции getData.
 * @param {Array} results - Массив результатов
 * @param {string} containerSelector - Селектор контейнера, в который будут добавлены элементы.
 * @param {string} idParam - Название параметра, используемое для создания ссылок на страницы с деталями контента.
 * @returns {Promise} Объект Promise.
 */
export const cardsTemplate = async (results, containerSelector, idParam) => {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = generateMovieCards(results);
};

/**
 * Асинхронная функция для получения и отображения контента в слайдере.
 * @param {Array} results - Массив результатов
 * @param {string} contentType - Тип контента (например, "movie" или "tv").
 */
export const cardsTemplateWithSlider = async (results, contentType) => {
  const sliderWrapper = document.querySelector(".swiper-wrapper");
  if (!sliderWrapper) return;

  sliderWrapper.innerHTML = generateMovieCards(results, true);
  
  initSwiper();
};

/**
 * Генерирует HTML для карточки в старом формате (как было в оригинале)
 * @param {Object} content - Объект контента
 * @param {string} idParam - Параметр для ссылки
 * @returns {string} HTML строка
 */
export const generateLegacyCard = (content, idParam) => {
  const {
    id,
    title,
    name,
    poster_path,
    vote_average,
    release_date
  } = content;

  const contentTitle = title || name;
  const releaseDate = release_date || 'N/A';

  return `
    <div class="card">
      <a class="list-item-link" href="${idParam}-details.html?id=${id}">
        ${poster_path
          ? `<img src="https://image.tmdb.org/t/p/w300${poster_path}" alt="${contentTitle}" />`
          : `<div class="no-img"></div>`
        }
        <h3 class="list-item-rating">
          <svg class="rating" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.15336 2.33977L10.3267 4.68643C10.4867 5.0131 10.9134 5.32643 11.2734 5.38643L13.4 5.73977C14.76 5.96643 15.08 6.9531 14.1 7.92643L12.4467 9.57977C12.1667 9.85977 12.0134 10.3998 12.1 10.7864L12.5734 12.8331C12.9467 14.4531 12.0867 15.0798 10.6534 14.2331L8.66003 13.0531C8.30003 12.8398 7.7067 12.8398 7.34003 13.0531L5.3467 14.2331C3.92003 15.0798 3.05336 14.4464 3.4267 12.8331L3.90003 10.7864C3.9867 10.3998 3.83336 9.85977 3.55336 9.57977L1.90003 7.92643C0.926698 6.9531 1.24003 5.96643 2.60003 5.73977L4.7267 5.38643C5.08003 5.32643 5.5067 5.0131 5.6667 4.68643L6.84003 2.33977C7.48003 1.06643 8.52003 1.06643 9.15336 2.33977Z" stroke="#FFAD49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ${vote_average ? vote_average.toFixed(1) : 'N/A'} / 10
        </h3>
        <div class="list-item-descr">
          <h3 class="list-item-title">${contentTitle}</h3>
          <p class="list-item-subtitle">Release: <small class="list-item-muted">${releaseDate}</small></p>
        </div>
      </a>
    </div>
  `;
};