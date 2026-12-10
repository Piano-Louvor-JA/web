// Traduz valores de locale ainda idênticos ao inglês (audit /tmp/untranslated.tsv).
// Seguro: substitui apenas o literal exato do termo no arquivo do idioma-alvo.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const ROOTS = ['src/locales', ...readdirSync('src/modules')
  .filter((m) => existsSync(`src/modules/${m}/locales/pt-BR.ts`))
  .map((m) => `src/modules/${m}/locales`)]

// Termos universais mantidos: — # URL TV NT OT MP3 ±min Louvor(JA) Monitor PDFs Aa
const T = {
  es: {
    Actions: 'Acciones', ACTIONS: 'ACCIONES', 'Albums & Collections': 'Álbumes y colecciones',
    Analog: 'Analógico', Annotations: 'Anotaciones', 'Back to utilities': 'Volver a utilidades',
    Bible: 'Biblia', 'Ch.': 'Cap.', 'Ch...': 'Cap...', Collection: 'Colección',
    Community: 'Comunidad', Default: 'Predeterminado', Description: 'Descripción',
    'Desktop offline': 'Escritorio sin conexión', District: 'Distrito', Downloads: 'Descargas',
    File: 'Archivo', 'File {index}': 'Archivo {index}', Home: 'Inicio', Images: 'Imágenes',
    Interactions: 'Interacciones', Legacy: 'Heredado', 'Max.': 'Máx.', Minutes: 'Minutos',
    Mode: 'Modo', Notifications: 'Notificaciones', 'Opening (start)': 'Apertura (inicio)',
    'Open {name}': 'Abrir {name}', Password: 'Contraseña', Pause: 'Pausa',
    Playback: 'Reproducción', Playlists: 'Listas de reproducción', Privacy: 'Privacidad',
    Ranking: 'Clasificación', Semi: 'Semifinal', Start: 'Iniciar', Stopwatch: 'Cronómetro',
    Timer: 'Temporizador', Version: 'Versión', Videos: 'Vídeos', Week: 'Semana',
    No: 'No', Normal: 'Normal',
  },
  fr: {
    'Albums & Collections': 'Albums et collections', Analog: 'Analogique',
    'Back to utilities': 'Retour aux utilitaires', Community: 'Communauté',
    Default: 'Par défaut', 'Desktop offline': 'Bureau hors ligne',
    Downloads: 'Téléchargements', File: 'Fichier', 'File {index}': 'Fichier {index}',
    Home: 'Accueil', Interactions: 'Interactions', Legacy: 'Hérité',
    'Opening (start)': 'Ouverture (début)', 'Open {name}': 'Ouvrir {name}',
    Password: 'Mot de passe', Playback: 'Lecture', Playlists: 'Listes de lecture',
    Privacy: 'Confidentialité', Ranking: 'Classement', Semi: 'Demi-finale',
    Start: 'Démarrer', Stopwatch: 'Chronomètre', Timer: 'Minuteur',
    Videos: 'Vidéos', Week: 'Semaine', No: 'Non',
  },
  it: {
    'Albums & Collections': 'Album e collezioni', Analog: 'Analogico',
    'Back to utilities': 'Torna alle utility', Bible: 'Biblia', 'Ch.': 'Cap.',
    Community: 'Comunità', Default: 'Predefinito',
    'Desktop offline': 'Desktop senza connessione', Downloads: 'Download',
    Interactions: 'Interazioni', 'Max.': 'Max.', Pause: 'Pausa',
    Playback: 'Riproduzione', Playlists: 'Playlist', Ranking: 'Classifica',
    Semi: 'Semifinale', Start: 'Avvia', Stopwatch: 'Cronometro',
    Videos: 'Video', Week: 'Settimana',
  },
  nl: {
    'Albums & Collections': 'Albums en collecties', Analog: 'Analoog',
    'Back to utilities': 'Terug naar hulpmiddelen', Bible: 'Bijbel',
    Community: 'Gemeenschap', Default: 'Standaard',
    'Desktop offline': 'Desktop zonder internet', File: 'Bestand',
    'File {index}': 'Bestand {index}', Images: 'Afbeeldingen',
    Interactions: 'Interacties', No: 'Nee', Notifications: 'Meldingen',
    Password: 'Wachtwoord', Pause: 'Pauze', Playback: 'Afspelen',
    Playlists: 'Afspeellijsten', Ranking: 'Ranglijst', Semi: 'Halve finale',
    Stopwatch: 'Stopwatch', Version: 'Versie', Videos: "Video's", Week: 'Week',
  },
  pl: {
    'Albums & Collections': 'Albumy i kolekcje', Analog: 'Analogowy',
    'Back to utilities': 'Powrót do narzędzi', Bible: 'Biblia',
    Community: 'Społeczność', Default: 'Domyślne',
    'Desktop offline': 'Pulpit offline', Downloads: 'Pobrane', File: 'Plik',
    'File {index}': 'Plik {index}', Home: 'Strona główna', Images: 'Obrazy',
    Interactions: 'Interakcje', 'Max.': 'Maks.', No: 'Nie', Password: 'Hasło',
    Pause: 'Pauza', Playback: 'Odtwarzanie', Playlists: 'Playlisty',
    Privacy: 'Prywatność', Semi: 'Półfinał', Stopwatch: 'Stoper',
    Version: 'Wersja', Videos: 'Wideo', Week: 'Tydzień',
  },
  tr: {
    'Albums & Collections': 'Albümler ve Koleksiyonlar',
    'Back to utilities': 'Araçlara dön', Bible: 'Kutsal Kitap', 'Ch.': 'Böl.',
    Community: 'Topluluk', Default: 'Varsayılan',
    'Desktop offline': 'Masaüstü çevrimdışı', Downloads: 'İndirilenler',
    File: 'Dosya', 'File {index}': 'Dosya {index}', Home: 'Ana Sayfa',
    Images: 'Görseller', Interactions: 'Etkileşimler', 'Max.': 'Maks.',
    No: 'Hayır', Password: 'Şifre', Pause: 'Duraklat', Playback: 'Oynatma',
    Playlists: 'Çalma listeleri', Privacy: 'Gizlilik', Ranking: 'Sıralama',
    Semi: 'Yarı final', Start: 'Başlat', Stopwatch: 'Kronometre',
    Timer: 'Zamanlayıcı', Version: 'Sürüm', Videos: 'Videolar', Week: 'Hafta',
  },
  hi: {
    'Albums & Collections': 'एल्बम और संग्रह', Analog: 'एनालॉग',
    'Back to utilities': 'उपयोगिताओं पर वापस', Bible: 'बाइबल',
    Community: 'समुदाय', Default: 'डिफ़ॉल्ट',
    'Desktop offline': 'डेस्कटॉप ऑफ़लाइन', Downloads: 'डाउनलोड',
    File: 'फ़ाइल', 'File {index}': 'फ़ाइल {index}', Home: 'होम',
    Images: 'चित्र', Interactions: 'इंटरैक्शन', Password: 'पासवर्ड',
    Pause: 'रोकें', Playback: 'प्लेबैक', Playlists: 'प्लेलिस्ट',
    Privacy: 'गोपनीयता', Ranking: 'रैंकिंग', Semi: 'सेमीफ़ाइनल',
    Start: 'शुरू करें', Stopwatch: 'स्टॉपवॉच', Timer: 'टाइमर',
    Version: 'संस्करण', Videos: 'वीडियो', Week: 'सप्ताह',
  },
  ja: {
    'Albums & Collections': 'アルバムとコレクション',
    'Back to utilities': 'ユーティリティに戻る', Bible: '聖書', 'Ch.': '章',
    Community: 'コミュニティ', Default: 'デフォルト',
    'Desktop offline': 'デスクトップ（オフライン）', Downloads: 'ダウンロード',
    File: 'ファイル', 'File {index}': 'ファイル {index}', Home: 'ホーム',
    Images: '画像', Interactions: '操作', Password: 'パスワード',
    Pause: '一時停止', Playback: '再生', Playlists: 'プレイリスト',
    Privacy: 'プライバシー', Ranking: 'ランキング', Semi: '準決勝',
    Start: '開始', Stopwatch: 'ストップウォッチ', Timer: 'タイマー',
    Version: 'バージョン', Videos: '動画', Week: '週',
  },
  ko: {
    'Albums & Collections': '앨범 및 컬렉션',
    'Back to utilities': '유틸리티로 돌아가기', Bible: '성경', 'Ch.': '장',
    Community: '커뮤니티', Default: '기본값',
    'Desktop offline': '데스크톱 오프라인', Downloads: '다운로드',
    File: '파일', 'File {index}': '파일 {index}', Home: '홈',
    Images: '이미지', Interactions: '인터랙션', Password: '비밀번호',
    Pause: '일시정지', Playback: '재생', Playlists: '재생목록',
    Privacy: '개인정보', Ranking: '순위', Semi: '준결승', Start: '시작',
    Stopwatch: '스톱워치', Timer: '타이머', Version: '버전',
    Videos: '동영상', Week: '주',
  },
  ar: {
    'Albums & Collections': 'الألبومات والمجموعات',
    'Back to utilities': 'العودة إلى الأدوات', Bible: 'الكتاب المقدس',
    'Ch.': 'فصل', Community: 'المجتمع', Default: 'افتراضي',
    'Desktop offline': 'سطح المكتب دون اتصال', Downloads: 'التنزيلات',
    File: 'ملف', 'File {index}': 'ملف {index}', Home: 'الرئيسية',
    Images: 'الصور', Interactions: 'تفاعلات', Password: 'كلمة المرور',
    Pause: 'إيقاف مؤقت', Playback: 'تشغيل', Playlists: 'قوائم التشغيل',
    Privacy: 'الخصوصية', Ranking: 'الترتيب', Semi: 'نصف النهائي',
    Start: 'ابدأ', Stopwatch: 'ساعة توقيت', Timer: 'مؤقت',
    Version: 'الإصدار', Videos: 'الفيديوهات', Week: 'الأسبوع',
  },
  ru: {
    'Albums & Collections': 'Альбомы и подборки',
    'Back to utilities': 'Назад к утилитам', Bible: 'Библия', 'Ch.': 'Гл.',
    Community: 'Сообщество', Default: 'По умолчанию',
    'Desktop offline': 'Десктоп (офлайн)', Downloads: 'Загрузки',
    File: 'Файл', 'File {index}': 'Файл {index}', Home: 'Главная',
    Images: 'Изображения', Interactions: 'Взаимодействия', Password: 'Пароль',
    Pause: 'Пауза', Playback: 'Воспроизведение', Playlists: 'Плейлисты',
    Privacy: 'Конфиденциальность', Ranking: 'Рейтинг', Semi: 'Полуфинал',
    Start: 'Старт', Stopwatch: 'Секундомер', Timer: 'Таймер',
    Version: 'Версия', Videos: 'Видео', Week: 'Неделя',
  },
  uk: {
    'Albums & Collections': 'Альбоми та добірки',
    'Back to utilities': 'Назад до утиліт', Bible: 'Біблія', 'Ch.': 'Гл.',
    Community: 'Спільнота', Default: 'Типово',
    'Desktop offline': 'Десктоп (офлайн)', Downloads: 'Завантаження',
    File: 'Файл', 'File {index}': 'Файл {index}', Home: 'Головна',
    Images: 'Зображення', Interactions: 'Взаємодії', Password: 'Пароль',
    Pause: 'Пауза', Playback: 'Відтворення', Playlists: 'Плейлисти',
    Privacy: 'Конфіденційність', Ranking: 'Рейтинг', Semi: 'Півфінал',
    Start: 'Старт', Stopwatch: 'Секундомір', Timer: 'Таймер',
    Version: 'Версія', Videos: 'Відео', Week: 'Тиждень',
  },
  zh: {
    'Albums & Collections': '专辑与合集', 'Back to utilities': '返回实用工具',
    Bible: '圣经', 'Ch.': '章', Community: '社区', Default: '默认',
    'Desktop offline': '桌面版（离线）', Downloads: '下载', File: '文件',
    'File {index}': '文件 {index}', Home: '主页', Images: '图片',
    Interactions: '互动', Password: '密码', Pause: '暂停', Playback: '播放',
    Playlists: '播放列表', Privacy: '隐私', Ranking: '排名', Semi: '半决赛',
    Start: '开始', Stopwatch: '秒表', Timer: '计时器', Version: '版本',
    Videos: '视频', Week: '周',
  },
}

const q = (s) => [
  [`'${s}'`, `'${s.replaceAll("'", "\\'")}'`],
  [`"${s}"`, `"${s.replaceAll('"', '\\"')}"`],
]

let total = 0
for (const [lang, terms] of Object.entries(T)) {
  let changed = 0
  for (const root of ROOTS) {
    const file = `${root}/${lang}.ts`
    if (!existsSync(file)) continue
    let text = readFileSync(file, 'utf8')
    let fileChanged = false
    for (const [en, tr] of Object.entries(terms)) {
      if (en === tr) continue
      for (const [from, to] of q(en)) {
        const toQ = q(tr)[from[0] === "'" ? 0 : 1][1]
        if (text.includes(from)) {
          text = text.replaceAll(from, toQ)
          fileChanged = true
        }
      }
    }
    if (fileChanged) {
      writeFileSync(file, text)
      changed++
    }
  }
  total += changed
  console.log(lang, `${changed} arquivos`)
}
console.log('total', total)
