import FetchWrapper from "./fetchWrapper.js";
import { toggleSpinner } from "../components/spinner.js";
import { global } from "../global.js";

/**
 * Основная функция получения данных по фильмам в прокате
 * @param {number} page - Номер страницы для пагинации (по умолчанию 1)
 * @returns {Promise<Object>} Данные о фильмах в прокате
 */
export const getMoviesNowPlaying = async (page = 1) => {
  try {
    // Используем базовую функцию getData для выполнения запроса
    const data = await getData(`/movie/now_playing?page=${page}`);
    return data;
  } catch (error) {
    console.error("Ошибка при получении фильмов в прокате:", error);
    throw error;
  }
};

/**
 * Универсальная функция выполнения запроса к API
 * @param {string} endpoint - Конечная точка API
 * @param {Object} params - Дополнительные параметры запроса
 * @returns {Promise<Object>} Результат запроса
 */
export const getData = async (endpoint, params = {}) => {
  const API_KEY = global.api.apiKey;
  const API_URL = global.api.apiUrl;

  const fetchWrapper = new FetchWrapper(API_URL);

  toggleSpinner(true);

  try {
    // Формируем строку запроса с параметрами
    const queryParams = new URLSearchParams({
      api_key: API_KEY,
      language: 'en-US',
      ...params // Добавляем дополнительные параметры
    });

    // Проверяем, содержит ли endpoint уже параметры
    const separator = endpoint.includes('?') ? '&' : '?';
    const fullEndpoint = `${endpoint}${separator}${queryParams.toString()}`;

    const data = await fetchWrapper.get(fullEndpoint);
    return data;
  } catch (error) {
    console.error(`Ошибка при запросе к ${endpoint}:`, error);
    throw error;
  } finally {
    toggleSpinner(false);
  }
};

/**
 * Функция для получения детальной информации о фильме
 * @param {number} movieId - ID фильма
 * @returns {Promise<Object>} Детальная информация о фильме
 */
export const getMovieDetails = async (movieId) => {
  try {
    const data = await getData(`/movie/${movieId}`);
    return data;
  } catch (error) {
    console.error(`Ошибка при получении информации о фильме ${movieId}:`, error);
    throw error;
  }
};

/**
 * Функция для поиска фильмов
 * @param {string} query - Поисковый запрос
 * @param {number} page - Номер страницы
 * @returns {Promise<Object>} Результаты поиска
 */
export const searchMovies = async (query, page = 1) => {
  try {
    const data = await getData('/search/movie', {
      query: query,
      page: page
    });
    return data;
  } catch (error) {
    console.error("Ошибка при поиске фильмов:", error);
    throw error;
  }
};

/**
 * Функция для получения популярных фильмов
 * @param {number} page - Номер страницы
 * @returns {Promise<Object>} Популярные фильмы
 */
export const getPopularMovies = async (page = 1) => {
  try {
    const data = await getData('/movie/popular', { page: page });
    return data;
  } catch (error) {
    console.error("Ошибка при получении популярных фильмов:", error);
    throw error;
  }
};

/**
 * Функция для получения трейлеров фильма
 * @param {number} movieId - ID фильма
 * @returns {Promise<Object>} Видео и трейлеры фильма
 */
export const getMovieVideos = async (movieId) => {
  try {
    const data = await getData(`/movie/${movieId}/videos`);
    return data;
  } catch (error) {
    console.error(`Ошибка при получении трейлеров фильма ${movieId}:`, error);
    throw error;
  }
};