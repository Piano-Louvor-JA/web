// UK locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'Лоувор JA',
    nameLouvor: 'Лоувор',
    nameJa: 'JA'
  },
  common: {
    comingSoon: 'Незабаром',
    cancel: 'Скасувати',
    apply: 'Застосувати',
    on: 'Увімк.',
    off: 'Вимк.'
  },
  community: {
    edits: {
      title: 'Мої правки',
      empty: 'Ви ще не редагували жодної пісні з каталогу.',
      musicLabel: 'Пісня #{id}',
      publish: 'Опублікувати виправлення',
      delete: 'Видалити',
      published: 'Виправлення опубліковано — очікує на розгляд ради.',
      publishFailed: 'Не вдалося опублікувати: {error}',
      statusPublished: 'Опубліковано',
      statusDraft: 'Чернетка'
    }
  },
  nav: {
    main: 'Основна навігація',
    home: 'Головна',
    albums: 'Медіа-центр',
    liturgy: 'Літургія',
    bible: 'Біблія',
    community: 'Спільнота',
    utilities: 'Утиліти',
    settings: 'Налаштування'
  },
  popupCount: {
    label: 'Екрани',
    tooltip: 'Вибрати екрани проєкції'
  },
  monitors: {
    selectScreens: 'Вибрати екрани',
    hint: 'Позначте екрани, на яких потрібно проєктувати функцію. Доступна кількість задається в Налаштування → Проєкція та екрани.',
    screenLabel: 'Екран {index}',
    selectedCount: 'Вибрано: {count}'
  },
  popupControls: {
    closeAll: 'Закрити всі екрани',
    openScreens: 'Відкрити екрани проєкції',
    clearScreen: 'Очистити екран проєкції'
  },
  eula: {
    title: 'Ліцензійна угода на ПЗ',
    intro:
      'Перш ніж продовжити, прочитайте та прийміть умови ліцензійної угоди (EULA) LouvorJA - PIANO.',
    accept: 'Я приймаю умови',
    decline: 'Не приймаю',
    scrollHint: 'Прокрутіть вниз, щоб прочитати весь текст',
    version: 'Версія',
    fullTextA11y: 'Повний текст ліцензії',
    confirmTitle: 'Ви впевнені?',
    confirmMessage:
      'Якщо ви не приймете умови, ви не зможете користуватися застосунком. Справді відмовитися?',
    confirmYes: 'Так, відмовитися',
    confirmNo: 'Назад',
    exitMessage:
      'Ви не прийняли умови EULA. Застосунок не може використовуватися. Ви можете закрити цю сторінку.'
  },
  mobile: {
    desktopOnly: {
      title: "Доступно лише на комп'ютері",
      description: "Ця функція доступна лише в версії для комп'ютера Louvor JA.",
      actionLabel: 'Повернутися на головну',
      dismiss: 'Відхилити',
      hint: "Скористайтеся застосунком для комп'ютера, щоб відкрити цю функцію."
    },
    projection: {
      desktopOnly: {
        title: "Доступно лише на комп'ютері",
        description: "Проєкція доступна лише в версії для комп'ютера Louvor JA.",
        actionLabel: 'Повернутися на головну',
        dismiss: 'Відхилити',
        hint: "Скористайтеся застосунком для комп'ютера, щоб проєктувати."
      }
    }
  },
  uiZoom: {
    label: 'Масштаб інтерфейсу',
    zoomIn: 'Збільшити масштаб',
    zoomOut: 'Зменшити масштаб'
  },
  countdown: {
    title: 'Лічильник',
    backToUtilities: 'Повернутися до Утиліт',
    mode: 'Режим',
    modeHint: 'Перемикання між стандартним режимом і Суботньою школою',
    modeSabbath: 'Суботня школа',
    config: 'Налаштування лічильника',
    personalize: 'Налаштувати',
    projecting: 'Триває проєкція',
    start: 'Запустити',
    pause: 'Пауза',
    reset: 'Скинути',
    save: 'Зберегти',
    addMinute: '+1 хв',
    subMinute: '-1 хв',
    addFiveMinutes: '+5 хв',
    subFiveMinutes: '-5 хв',
    sabbathSchedule: 'Розклад Суботньої школи',
    sabbathScheduleHint: "Задайте час закінчення (обов'язково) і за потреби час початку",
    scheduleEndOnly: 'Лише закінчення',
    scheduleStartEnd: 'Початок і закінчення'
  },
  sync: {
    downloadQueue: {
      title: 'Завантаження',
      clearFinished: 'Очистити завершені',
      retry: 'Спробувати ще раз',
      cancel: 'Скасувати'
    }
  },
  palcoCloud: {
    idle: 'Очікування вмісту…',
    onlineHint: 'Онлайн-відео: відкрийте у вікні оператора (ТВ не відтворює посилання сторінок).',
    audioLocal: 'Локальне аудіо',
    videoLocal: 'Локальне відео',
    openPopupSuffix: 'відкрийте у вікні оператора',
    notProjectable: 'Вміст не виводиться на цей екран',

    audioUnavailable: "недоступно для ТВ через браузер (файл лише на комп'ютері оператора)."
  },
  fallbacks: {
    noTitle: 'Без назви',
    confirmDeleteCollection: 'Видалити збірку « {name} » і ВСІ її пісні?',
    confirmDeleteMusic: 'Видалити пісню « {name} »?',

    slidesLjaMissing: "'slides.lja' не знайдено у файлі .slja"
  },
  operator: {
    escapeTitle: 'Завершити проєкцію?',
    escapeMessage: 'Проєкція активна. Завершити зараз?',
    escapeConfirm: 'Завершити'
  },
  languages: {
    ptBR: 'Португальська',
    en: 'Англійська',
    es: 'Іспанська',
    ru: 'Російська',
    uk: 'Українська',
    fr: 'Французька',
    ja: 'Японська',
    ko: 'Корейська',
    zh: 'Китайська',
    tr: 'Турецька',
    ar: 'Арабська',
    hi: 'Хінді',
    it: 'Італійська',
    nl: 'Нідерландська',
    pl: 'Польська',
  },
}
