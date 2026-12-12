// RU locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'Лоувор JA',
    nameLouvor: 'Лоувор',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Скоро',
    cancel: 'Отмена',
    apply: 'Применить',
    on: 'Вкл.',
    off: 'Выкл.'
  },
  community: {
    edits: {
      title: 'Мои правки',
      empty: 'Вы ещё не редактировали ни одного произведения из каталога.',
      musicLabel: 'Произведение #{id}',
      publish: 'Опубликовать исправление',
      delete: 'Удалить',
      published: 'Исправление опубликовано — ожидает рассмотрения советом.',
      publishFailed: 'Не удалось опубликовать: {error}',
      statusPublished: 'Опубликовано',
      statusDraft: 'Черновик'
    }
  },
  nav: {
    main: 'Основная навигация',
    home: 'Главная',
    albums: 'Медиацентр',
    liturgy: 'Порядок богослужения',
    bible: 'Библия',
    community: 'Сообщество',
    utilities: 'Утилиты',
    settings: 'Настройки'
  },
  popupCount: {
    label: 'Экраны',
    tooltip: 'Выбрать экраны проекции'
  },
  monitors: {
    selectScreens: 'Выбрать экраны',
    hint: 'Отметьте экраны, на которых нужно проецировать функцию. Доступное количество задаётся в Настройки → Проекция и экраны.',
    screenLabel: 'Экран {index}',
    selectedCount: 'Выбрано: {count}'
  },
  popupControls: {
    closeAll: 'Закрыть все экраны',
    openScreens: 'Открыть экраны проекции',
    clearScreen: 'Очистить экран проекции'
  },
  eula: {
    title: 'Лицензионное соглашение на ПО',
    intro:
      'Прежде чем продолжить, прочитайте и примите условия лицензионного соглашения (EULA) LouvorJA - PIANO.',
    accept: 'Я принимаю условия',
    decline: 'Не принимаю',
    scrollHint: 'Прокрутите вниз, чтобы прочитать весь текст',
    version: 'Версия',
    fullTextA11y: 'Полный текст лицензии',
    confirmTitle: 'Вы уверены?',
    confirmMessage:
      'Если вы не примете условия, вы не сможете использовать приложение. Действительно отказаться?',
    confirmYes: 'Да, отказаться',
    confirmNo: 'Назад',
    exitMessage:
      'Вы не приняли условия EULA. Приложение не может использоваться. Вы можете закрыть эту страницу.'
  },
  mobile: {
    desktopOnly: {
      title: 'Доступно только на компьютере',
      description: 'Эта функция доступна только в версии для компьютера Louvor JA.',
      actionLabel: 'Вернуться на главную',
      dismiss: 'Отклонить',
      hint: 'Используйте приложение для компьютера, чтобы открыть эту функцию.'
    },
    projection: {
      desktopOnly: {
        title: 'Доступно только на компьютере',
        description: 'Проекция доступна только в версии для компьютера Louvor JA.',
        actionLabel: 'Вернуться на главную',
        dismiss: 'Отклонить',
        hint: 'Используйте приложение для компьютера, чтобы проецировать.'
      }
    }
  },
  uiZoom: {
    label: 'Масштаб интерфейса',
    zoomIn: 'Увеличить масштаб',
    zoomOut: 'Уменьшить масштаб'
  },
  countdown: {
    title: 'Отсчёт',
    backToUtilities: 'Вернуться к Утилитам',
    mode: 'Режим',
    modeHint: 'Переключение между стандартным режимом и Субботней школой',
    modeSabbath: 'Субботняя школа',
    config: 'Настройки отсчёта',
    personalize: 'Настроить',
    projecting: 'Идёт проекция',
    start: 'Запустить',
    pause: 'Пауза',
    reset: 'Сбросить',
    save: 'Сохранить',
    addMinute: '+1 мин',
    subMinute: '-1 мин',
    addFiveMinutes: '+5 мин',
    subFiveMinutes: '-5 мин',
    sabbathSchedule: 'Расписание Субботней школы',
    sabbathScheduleHint: 'Задайте время окончания (обязательно) и при необходимости время начала',
    scheduleEndOnly: 'Только окончание',
    scheduleStartEnd: 'Начало и окончание'
  },
  sync: {
    downloadQueue: {
      title: 'Загрузки',
      clearFinished: 'Очистить завершённые',
      retry: 'Повторить попытку',
      cancel: 'Отмена'
    }
  },
  palcoCloud: {
    idle: 'Ожидание контента…',
    onlineHint:
      'Онлайн-видео: откройте во всплывающем окне оператора (ТВ не воспроизводит ссылки страниц).',
    audioLocal: 'Локальное аудио',
    videoLocal: 'Локальное видео',
    openPopupSuffix: 'откройте во всплывающем окне оператора',
    notProjectable: 'Контент не выводится на этот экран',

    audioUnavailable: 'недоступно для ТВ через браузер (файл только на компьютере оператора).'
  },
  fallbacks: {
    noTitle: 'Без названия',
    confirmDeleteCollection: 'Удалить сборник « {name} » и ВСЕ его песни?',
    confirmDeleteMusic: 'Удалить песню « {name} »?',

    slidesLjaMissing: "'slides.lja' не найден в файле .slja"
  },
  operator: {
    escapeTitle: 'Завершить проекцию?',
    escapeMessage: 'Проекция активна. Завершить сейчас?',
    escapeConfirm: 'Завершить'
  },
  languages: {
    ptBR: 'Португальский',
    en: 'Английский',
    es: 'Испанский',
    ru: 'Русский',
    uk: 'Украинский',
    fr: 'Французский',
    ja: 'Японский',
    ko: 'Корейский',
    zh: 'Китайский',
    tr: 'Турецкий',
    ar: 'Арабский',
    hi: 'Хинди',
    it: 'Итальянский',
    nl: 'Нидерландский',
    pl: 'Польский',
  },
}
