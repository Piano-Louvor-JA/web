// KO locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: '루보르 JA',
    nameLouvor: '루보르',
    nameJa: 'JA'
  },
  common: {
    comingSoon: '준비 중',
    cancel: '취소',
    apply: '적용',
    on: '켜짐',
    off: '꺼짐'
  },
  community: {
    edits: {
      title: '내 편집',
      empty: '아직 카탈로그에서 편집한 곡이 없습니다.',
      musicLabel: '곡 #{id}',
      publish: '수정본 게시',
      delete: '삭제',
      published: '수정본이 게시되었습니다 — 심의 대기 중입니다.',
      publishFailed: '게시할 수 없습니다: {error}',
      statusPublished: '게시됨',
      statusDraft: '초안'
    }
  },
  nav: {
    main: '주 탐색',
    home: '홈',
    albums: '미디어 센터',
    liturgy: '예배 순서',
    bible: '성경',
    community: '공동체',
    utilities: '유틸리티',
    settings: '설정'
  },
  popupCount: {
    label: '화면',
    tooltip: '투영 화면 선택'
  },
  monitors: {
    selectScreens: '화면 선택',
    hint: '기능을 투영할 화면을 선택하세요. 사용 가능한 수는 설정 → 투영 및 화면에서 지정합니다.',
    screenLabel: '화면 {index}',
    selectedCount: '{count}개 선택됨'
  },
  popupControls: {
    closeAll: '모든 화면 닫기',
    openScreens: '투영 화면 열기',
    clearScreen: '투영 화면 지우기'
  },
  eula: {
    title: '소프트웨어 사용 허가권 계약',
    intro: '계속하려면 LouvorJA - PIANO의 사용 허가권 계약(EULA) 약관을 읽고 동의하세요.',
    accept: '약관에 동의합니다',
    decline: '동의하지 않습니다',
    scrollHint: '아래로 스크롤하여 전문을 읽어주세요',
    version: '버전',
    fullTextA11y: '전체 라이선스 텍스트',
    confirmTitle: '확실합니까?',
    confirmMessage: '약관에 동의하지 않으면 앱을 사용할 수 없습니다. 정말 거절하시겠습니까?',
    confirmYes: '예, 거절합니다',
    confirmNo: '뒤로',
    exitMessage:
      'EULA 약관에 동의하지 않았습니다. 앱을 사용할 수 없습니다. 이 페이지를 닫아도 됩니다.'
  },
  mobile: {
    desktopOnly: {
      title: '데스크톱 전용',
      description: '이 기능은 Louvor JA 데스크톱 버전에서만 제공됩니다.',
      actionLabel: '홈으로 돌아가기',
      dismiss: '닫기',
      hint: '이 기능에는 데스크톱 앱을 사용하세요.'
    },
    projection: {
      desktopOnly: {
        title: '데스크톱 전용',
        description: '투영은 Louvor JA 데스크톱 버전에서만 제공됩니다.',
        actionLabel: '홈으로 돌아가기',
        dismiss: '닫기',
        hint: '투영에는 데스크톱 앱을 사용하세요.'
      }
    }
  },
  uiZoom: {
    label: '인터페이스 확대/축소',
    zoomIn: '확대',
    zoomOut: '축소'
  },
  countdown: {
    title: '카운터',
    backToUtilities: '유틸리티로 돌아가기',
    mode: '모드',
    modeHint: '기본 모드와 안식일학교 전환',
    modeSabbath: '안식일학교',
    config: '카운터 설정',
    personalize: '사용자 지정',
    projecting: '투영 중',
    start: '시작',
    pause: '일시정지',
    reset: '재설정',
    save: '저장',
    addMinute: '+1 분',
    subMinute: '-1 분',
    addFiveMinutes: '+5 분',
    subFiveMinutes: '-5 분',
    sabbathSchedule: '안식일학교 일정',
    sabbathScheduleHint: '종료 시간(필수)과 시작 시간(선택)을 설정하세요',
    scheduleEndOnly: '종료 시간만',
    scheduleStartEnd: '시작 및 종료'
  },
  sync: {
    downloadQueue: {
      title: '다운로드',
      clearFinished: '완료 항목 지우기',
      retry: '다시 시도',
      cancel: '취소'
    }
  },
  palcoCloud: {
    idle: '콘텐츠 대기 중…',
    onlineHint: '온라인 동영상: 운영자 팝업에서 여세요 (TV는 페이지 링크를 재생하지 않습니다).',
    audioLocal: '로컬 오디오',
    videoLocal: '로컬 동영상',
    openPopupSuffix: '운영자 팝업에서 여세요',
    notProjectable: '이 화면에는 투영할 수 없는 콘텐츠입니다',

    audioUnavailable: '브라우저를 통한 TV에는 사용 불가 (파일은 운영자 컴퓨터에만 있음).'
  },
  fallbacks: {
    noTitle: '제목 없음',
    confirmDeleteCollection: '컬렉션 "{name}"과 모든 곡을 삭제할까요?',
    confirmDeleteMusic: '곡 "{name}"을(를) 삭제할까요?',

    slidesLjaMissing: ".slja 파일에서 'slides.lja'를 찾을 수 없습니다"
  },
  operator: {
    escapeTitle: '투영을 종료할까요?',
    escapeMessage: '활성 투영이 있습니다. 지금 종료할까요?',
    escapeConfirm: '종료'
  },
  languages: {
    ptBR: '포르투갈어',
    en: '영어',
    es: '스페인어',
    ru: '러시아어',
    uk: '우크라이나어',
    fr: '프랑스어',
    ja: '일본어',
    ko: '한국어',
    zh: '중국어',
    tr: '터키어',
    ar: '아랍어',
    hi: '힌디어',
    it: '이탈리아어',
    nl: '네덜란드어',
    pl: '폴란드어',
  },
}
