/**
 * Компонент для переключения вкладок (табы).
 */
export const initTabs = () => {
  // Получаем доступ ко всем кнопкам вкладок и к содержимому вкладок
  const tabsBtn = document.querySelectorAll(".tabs__btn");
  const tabsContent = document.querySelectorAll(".tabs__content");
  
  // Если нет элементов для вкладок, выходим
  if (tabsBtn.length === 0 || tabsContent.length === 0) {
    console.warn('Tabs elements not found');
    return;
  }

  // Функция для обработки вкладок
  const tabsHandler = (path) => {
    // Скрываем все содержимое вкладок
    tabsContent.forEach((el) => {
      el.classList.remove("tabs__content--active");
    });

    // Деактивируем все кнопки вкладок
    tabsBtn.forEach((el) => {
      el.classList.remove("tabs__btn--active");
    });

    // Показываем содержимое вкладки с переданным значением data-tabs-target
    const activeContent = document.querySelector(`[data-tabs-target="${path}"]`);
    if (activeContent) {
      activeContent.classList.add("tabs__content--active");
    }

    // Активируем кнопку вкладки
    const activeButton = document.querySelector(`[data-tabs-path="${path}"]`);
    if (activeButton) {
      activeButton.classList.add("tabs__btn--active");
    }
  };

  // Добавляем обработчики клика на каждую кнопку вкладки
  tabsBtn.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const tabsPath = button.dataset.tabsPath;
      tabsHandler(tabsPath);
    });
  });

  // Активируем первую вкладку по умолчанию
  const firstTab = tabsBtn[0];
  if (firstTab && firstTab.dataset.tabsPath) {
    const defaultTab = firstTab.dataset.tabsPath;
    
    // Проверяем, есть ли активная вкладка в HTML
    const hasActiveTab = Array.from(tabsBtn).some(btn => 
      btn.classList.contains('tabs__btn--active')
    );
    
    // Если нет активной вкладки, активируем первую
    if (!hasActiveTab) {
      tabsHandler(defaultTab);
    }
  }

  // Возвращаем функцию для ручного переключения вкладок
  return {
    switchTab: (tabPath) => {
      tabsHandler(tabPath);
    },
    getActiveTab: () => {
      const activeButton = document.querySelector('.tabs__btn--active');
      return activeButton ? activeButton.dataset.tabsPath : null;
    }
  };
};

/**
 * Альтернативное имя для обратной совместимости
 */
export const tabsComponent = initTabs;

/**
 * Функция для программного переключения вкладок
 * @param {string} tabPath - Путь вкладки для активации
 */
export const switchTab = (tabPath) => {
  const tabsBtn = document.querySelectorAll(".tabs__btn");
  const tabsContent = document.querySelectorAll(".tabs__content");

  if (tabsBtn.length === 0 || tabsContent.length === 0) return;

  // Скрываем все содержимое вкладок
  tabsContent.forEach((el) => {
    el.classList.remove("tabs__content--active");
  });

  // Деактивируем все кнопки вкладок
  tabsBtn.forEach((el) => {
    el.classList.remove("tabs__btn--active");
  });

  // Показываем содержимое вкладки
  const activeContent = document.querySelector(`[data-tabs-target="${tabPath}"]`);
  if (activeContent) {
    activeContent.classList.add("tabs__content--active");
  }

  // Активируем кнопку вкладки
  const activeButton = document.querySelector(`[data-tabs-path="${tabPath}"]`);
  if (activeButton) {
    activeButton.classList.add("tabs__btn--active");
  }
};