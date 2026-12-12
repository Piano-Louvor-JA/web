// JA locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: 'ルヴォル・ジャ',
    nameLouvor: 'ルヴォル',
    nameJa: 'JA'
  },
  common: {
    comingSoon: '近日公開',
    cancel: 'キャンセル',
    apply: '適用',
    on: 'オン',
    off: 'オフ'
  },
  community: {
    edits: {
      title: 'マイ編集',
      empty: 'カタログの楽曲はまだ編集していません。',
      musicLabel: '楽曲 #{id}',
      publish: '修正を公開',
      delete: '削除',
      published: '修正を公開しました — 審議待ちです。',
      publishFailed: '公開できませんでした：{error}',
      statusPublished: '公開済み',
      statusDraft: '下書き'
    }
  },
  nav: {
    main: 'メインナビゲーション',
    home: 'ホーム',
    albums: 'メディアセンター',
    liturgy: '礼拝式',
    bible: '聖書',
    community: 'コミュニティ',
    utilities: 'ユーティリティ',
    settings: '設定'
  },
  popupCount: {
    label: '画面',
    tooltip: '投影画面を選択'
  },
  monitors: {
    selectScreens: '画面を選択',
    hint: '機能を投影する画面にチェックを入れてください。利用可能な数は「設定 → 投影と画面」で設定します。',
    screenLabel: '画面 {index}',
    selectedCount: '{count} 件選択中'
  },
  popupControls: {
    closeAll: 'すべての画面を閉じる',
    openScreens: '投影画面を開く',
    clearScreen: '投影画面をクリア'
  },
  eula: {
    title: 'ソフトウェア使用許諾契約',
    intro: '続行する前に、LouvorJA - PIANO の使用許諾契約（EULA）の全文を読み、同意してください。',
    accept: '規約に同意します',
    decline: '同意しない',
    scrollHint: '下にスクロールして全文を読んでください',
    version: 'バージョン',
    fullTextA11y: 'ライセンス全文',
    confirmTitle: 'よろしいですか？',
    confirmMessage: '規約に同意しないとアプリを利用できません。本当に拒否しますか？',
    confirmYes: 'はい、拒否します',
    confirmNo: '戻る',
    exitMessage:
      'EULA の規約に同意しませんでした。アプリを利用できません。このページを閉じても構いません。'
  },
  mobile: {
    desktopOnly: {
      title: 'デスクトップ専用',
      description: 'この機能は Louvor JA のデスクトップ版でのみ利用できます。',
      actionLabel: 'ホームに戻る',
      dismiss: '閉じる',
      hint: 'この機能にはデスクトップアプリをご利用ください。'
    },
    projection: {
      desktopOnly: {
        title: 'デスクトップ専用',
        description: '投影は Louvor JA のデスクトップ版でのみ利用できます。',
        actionLabel: 'ホームに戻る',
        dismiss: '閉じる',
        hint: '投影にはデスクトップアプリをご利用ください。'
      }
    }
  },
  uiZoom: {
    label: 'インターフェースのズーム',
    zoomIn: 'ズームイン',
    zoomOut: 'ズームアウト'
  },
  countdown: {
    title: 'カウンター',
    backToUtilities: 'ユーティリティに戻る',
    mode: 'モード',
    modeHint: '標準モードと安息日学校を切り替え',
    modeSabbath: '安息日学校',
    config: 'カウンターの設定',
    personalize: 'カスタマイズ',
    projecting: '投影中',
    start: '開始',
    pause: '一時停止',
    reset: 'リセット',
    save: '保存',
    addMinute: '+1 分',
    subMinute: '-1 分',
    addFiveMinutes: '+5 分',
    subFiveMinutes: '-5 分',
    sabbathSchedule: '安息日学校のスケジュール',
    sabbathScheduleHint: '終了時刻（必須）と開始時刻（任意）を設定',
    scheduleEndOnly: '終了時刻のみ',
    scheduleStartEnd: '開始と終了'
  },
  sync: {
    downloadQueue: {
      title: 'ダウンロード',
      clearFinished: '完了をクリア',
      retry: '再試行',
      cancel: 'キャンセル'
    }
  },
  palcoCloud: {
    idle: 'コンテンツを待機中…',
    onlineHint:
      'オンライン動画: オペレーターのポップアップで開いてください (TV はページリンクを再生しません)。',
    audioLocal: 'ローカル音声',
    videoLocal: 'ローカル動画',
    openPopupSuffix: 'オペレーターのポップアップで開いてください',
    notProjectable: 'この画面では投影できません',

    audioUnavailable: 'ブラウザ経由のTVでは利用できません (ファイルは運用者 PC のみ)。'
  },
  fallbacks: {
    noTitle: '無題',
    confirmDeleteCollection: 'コレクション「{name}」とすべての楽曲を削除しますか?',
    confirmDeleteMusic: '楽曲「{name}」を削除しますか?',

    slidesLjaMissing: ".slja ファイル内に 'slides.lja' が見つかりません"
  },
  operator: {
    escapeTitle: '投影を終了しますか?',
    escapeMessage: 'アクティブな投影があります。今すぐ終了しますか?',
    escapeConfirm: '終了する'
  },
  languages: {
    ptBR: 'ポルトガル語',
    en: '英語',
    es: 'スペイン語',
    ru: 'ロシア語',
    uk: 'ウクライナ語',
    fr: 'フランス語',
    ja: '日本語',
    ko: '韓国語',
    zh: '中国語',
    tr: 'トルコ語',
    ar: 'アラビア語',
    hi: 'ヒンディー語',
    it: 'イタリア語',
    nl: 'オランダ語',
    pl: 'ポーランド語',
  },
}
