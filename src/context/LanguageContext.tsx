'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Locale = 'en' | 'id' | 'ja' | 'es';

export const LOCALE_OPTIONS: { code: Locale; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'id', label: 'Bahasa Indonesia', short: 'ID' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'es', label: 'Español', short: 'ES' },
];

const DICTIONARY = {
  en: {
    navHome: 'Home',
    navGuide: 'Watch Guide',
    navTimeline: 'Sacred Timeline',
    navCatalog: 'Catalog',
    navSearch: 'Search',
    searchPlaceholder: 'Search multiverse...',
    heroBadge: 'THE MARVEL SCREEN ENCYCLOPEDIA',
    heroTitle1: 'EVERY UNIVERSE.',
    heroTitle2: 'ONE ARCHIVE.',
    heroCtaTimeline: 'Explore Sacred Timeline',
    heroCtaCatalog: 'Browse Full Catalog',
    statFilms: 'Films & Series',
    statUniverses: 'Universes',
    statVariants: 'Characters & Variants',
    countdownBadge: 'NEXT IN CINEMAS • ASIA RELEASE (DEC 16, 2026)',
    inspectDossier: 'Inspect Dossier',
    readinessLabel: 'MARVEL OFFICIAL WATCHLIST PROGRESS',
    openWatchGuide: 'Open Watch Guide',
    universePortals: 'UNIVERSE PORTALS',
    enterPortal: 'Enter Portal',
    allTitles: 'All Titles',
    crossoverHeading: 'KEY CROSSOVER ARCHIVES',
    featuredCharacters: 'FEATURED CHARACTERS',
    timelineBadge: 'TVA BRANCH MONITOR • CHRONOLOGICAL CONVERGENCE',
    timelineTitle: 'THE SACRED TIMELINE',
    timelineAllBranches: 'All Branches',
    timelineHint: 'Hover any node to inspect • Scroll vertically to pan across branches',
    timelineLane616: 'SACRED TIMELINE → DOOMSDAY & SECRET WARS',
    timelineLane10005: 'FOX X-MEN → CONVERGES AT DOOMSDAY',
    timelineLaneSony: 'SPIDER-VERSE → BEYOND THE SPIDER-VERSE',
    timelineLaneDefenders: 'STREET-LEVEL / STANDALONE BRANCH',
    catalogTitle: 'MULTIVERSE CATALOG',
    filterAll: 'All Titles',
    filterReleased: 'Released',
    filterUpcoming: 'Upcoming',
    filterBtn: 'Filters',
    filterSearchPlaceholder: 'Filter catalog by title or synopsis...',
    watchGuideTitle: 'MULTIVERSE WATCH GUIDE',
    watchGuidePaths: 'Curated Watch Paths',
    watchGuideWatchlist: 'My Watchlist',
    markWatched: 'Mark as Watched',
    watched: 'Watched',
    addWatchlist: 'Add to Watchlist',
    inWatchlist: 'In Watchlist',
    whyItMatters: 'WHY THIS MATTERS FOR THE MULTIVERSE',
    synopsis: 'SYNOPSIS',
    connectedTitles: 'CONNECTED TITLES & CROSSOVERS',
    featuredCast: 'FEATURED CHARACTERS',
    backCatalog: 'Back to Multiverse Catalog',
    backArchive: 'Back to Archive',
    powerGrid: 'OFFICIAL MARVEL POWER GRID',
    filmography: 'MULTIVERSE FILMOGRAPHY',
  },
  id: {
    navHome: 'Beranda',
    navGuide: 'Panduan Nonton',
    navTimeline: 'Sacred Timeline',
    navCatalog: 'Katalog',
    navSearch: 'Cari',
    searchPlaceholder: 'Cari film, karakter, semesta...',
    heroBadge: 'MULTIVERSE SAGA • ARSIP LAYAR MARVEL',
    heroTitle1: 'SEMUA SEMESTA.',
    heroTitle2: 'SATU KONVERGENSI.',
    heroCtaTimeline: 'Jelajahi Sacred Timeline',
    heroCtaCatalog: 'Lihat Semua Katalog',
    statFilms: 'Film & Serial',
    statUniverses: 'Semesta',
    statVariants: 'Karakter Kunci',
    countdownBadge: 'MENUJU DOOMSDAY • HITUNG MUNDUR INCURSION',
    inspectDossier: 'Buka Dossier',
    readinessLabel: 'KESIAPAN TONTONAN MENUJU DOOMSDAY',
    openWatchGuide: 'Buka Panduan Nonton',
    universePortals: 'PORTAL SEMESTA',
    enterPortal: 'Masuk Portal',
    allTitles: 'Semua Judul',
    crossoverHeading: 'ARSIP CROSSOVER UTAMA',
    featuredCharacters: 'KARAKTER PILIHAN',
    timelineBadge: 'MONITOR TVA • ALUR KRONOLOGIS MULTIVERSE',
    timelineTitle: 'THE SACRED TIMELINE',
    timelineAllBranches: 'Semua Cabang',
    timelineHint: 'Arahkan kursor ke titik film untuk detail • Scroll untuk menggeser lini masa',
    timelineLane616: 'SACRED TIMELINE → DOOMSDAY & SECRET WARS',
    timelineLane10005: 'FOX X-MEN → MENYATU DI DOOMSDAY',
    timelineLaneSony: 'SPIDER-VERSE → BEYOND THE SPIDER-VERSE',
    timelineLaneDefenders: 'JALUR STREET-LEVEL / MANDIRI',
    catalogTitle: 'KATALOG MULTIVERSE',
    filterAll: 'Semua',
    filterReleased: 'Sudah Rilis',
    filterUpcoming: 'Akan Datang',
    filterBtn: 'Filter',
    filterSearchPlaceholder: 'Cari judul film atau sinopsis...',
    watchGuideTitle: 'PANDUAN NONTON MULTIVERSE',
    watchGuidePaths: 'Jalur Tontonan Kurasi',
    watchGuideWatchlist: 'Watchlist Saya',
    markWatched: 'Tandai Sudah Ditonton',
    watched: 'Sudah Ditonton',
    addWatchlist: 'Simpan ke Watchlist',
    inWatchlist: 'Di Watchlist',
    whyItMatters: 'KENAPA FILM INI PENTING DI MULTIVERSE',
    synopsis: 'SINOPSIS',
    connectedTitles: 'FILM & CROSSOVER TERKAIT',
    featuredCast: 'KARAKTER UTAMA',
    backCatalog: 'Kembali ke Katalog Multiverse',
    backArchive: 'Kembali ke Arsip',
    powerGrid: 'POWER GRID RESMI MARVEL',
    filmography: 'FILMOGRAFI MULTIVERSE',
  },
  ja: {
    navHome: 'ホーム',
    navGuide: '視聴ガイド',
    navTimeline: '神聖時間軸',
    navCatalog: 'カタログ',
    navSearch: '検索',
    searchPlaceholder: 'マルチバースを検索...',
    heroBadge: 'マルチバース・サーガ • アーカイブ',
    heroTitle1: 'すべてのユニバース。',
    heroTitle2: 'ひとつの収束。',
    heroCtaTimeline: 'タイムラインを見る',
    heroCtaCatalog: '全作品カタログ',
    statFilms: '映画・ドラマ',
    statUniverses: 'ユニバース',
    statVariants: '主要キャラクター',
    countdownBadge: 'ドゥームズデイへの道 • カウントダウン',
    inspectDossier: '詳細を見る',
    readinessLabel: 'ドゥームズデイ準備進捗',
    openWatchGuide: '視聴ガイドを開く',
    universePortals: 'ユニバース・ポータル',
    enterPortal: 'ポータルへ',
    allTitles: '全作品',
    crossoverHeading: '主要クロスオーバー作品',
    featuredCharacters: '注目キャラクター',
    timelineBadge: 'TVA分岐モニター • 時系列マップ',
    timelineTitle: '神聖時間軸',
    timelineAllBranches: 'すべての分岐',
    timelineHint: 'ノードにカーソルを合わせて確認 • スクロールで移動',
    timelineLane616: '神聖時間軸 → ドゥームズデイ & シークレット・ウォーズ',
    timelineLane10005: 'FOX X-MEN → ドゥームズデイへ収束',
    timelineLaneSony: 'スパイダーバース → ビヨンドへ',
    timelineLaneDefenders: 'ストリートレベル / 独立分岐',
    catalogTitle: 'マルチバース・カタログ',
    filterAll: 'すべて',
    filterReleased: '公開済み',
    filterUpcoming: '公開予定',
    filterBtn: 'フィルター',
    filterSearchPlaceholder: 'タイトルやあらすじで検索...',
    watchGuideTitle: 'マルチバース視聴ガイド',
    watchGuidePaths: 'おすすめ視聴ルート',
    watchGuideWatchlist: 'マイ・ウォッチリスト',
    markWatched: '視聴済みにする',
    watched: '視聴済み',
    addWatchlist: 'ウォッチリストに追加',
    inWatchlist: '登録済み',
    whyItMatters: 'マルチバースにおける重要ポイント',
    synopsis: 'あらすじ',
    connectedTitles: '関連作品・クロスオーバー',
    featuredCast: '登場キャラクター',
    backCatalog: 'カタログに戻る',
    backArchive: 'アーカイブに戻る',
    powerGrid: 'マーベル公式パワーグリッド',
    filmography: '出演作品',
  },
  es: {
    navHome: 'Inicio',
    navGuide: 'Guía de Visionado',
    navTimeline: 'Línea Sagrada',
    navCatalog: 'Catálogo',
    navSearch: 'Buscar',
    searchPlaceholder: 'Buscar en el multiverso...',
    heroBadge: 'SAGA DEL MULTIVERSO • ARCHIVO',
    heroTitle1: 'CADA UNIVERSO.',
    heroTitle2: 'UNA CONVERGENCIA.',
    heroCtaTimeline: 'Explorar Línea Sagrada',
    heroCtaCatalog: 'Ver Catálogo Completo',
    statFilms: 'Películas y Series',
    statUniverses: 'Universos',
    statVariants: 'Variantes Clave',
    countdownBadge: 'CAMINO A DOOMSDAY • CUENTA REGRESIVA',
    inspectDossier: 'Ver Expediente',
    readinessLabel: 'TU PROGRESO HACIA DOOMSDAY',
    openWatchGuide: 'Abrir Guía de Visionado',
    universePortals: 'PORTALES DEL UNIVERSO',
    enterPortal: 'Entrar al Portal',
    allTitles: 'Todos los Títulos',
    crossoverHeading: 'ARCHIVOS DE CROSSOVER',
    featuredCharacters: 'PERSONAJES DESTACADOS',
    timelineBadge: 'MONITOR TVA • CONVERGENCIA CRONOLÓGICA',
    timelineTitle: 'LA LÍNEA SAGRADA',
    timelineAllBranches: 'Todas las Ramas',
    timelineHint: 'Pasa el cursor por cualquier nodo • Desplázate para recorrer las ramas',
    timelineLane616: 'LÍNEA SAGRADA → DOOMSDAY Y SECRET WARS',
    timelineLane10005: 'FOX X-MEN → CONVERGE EN DOOMSDAY',
    timelineLaneSony: 'SPIDER-VERSE → BEYOND THE SPIDER-VERSE',
    timelineLaneDefenders: 'RAMA CALLEJERA / INDEPENDIENTE',
    catalogTitle: 'CATÁLOGO DEL MULTIVERSO',
    filterAll: 'Todos',
    filterReleased: 'Estrenados',
    filterUpcoming: 'Próximos',
    filterBtn: 'Filtros',
    filterSearchPlaceholder: 'Filtrar por título o sinopsis...',
    watchGuideTitle: 'GUÍA DEL MULTIVERSO',
    watchGuidePaths: 'Rutas Recomendadas',
    watchGuideWatchlist: 'Mi Lista',
    markWatched: 'Marcar como Visto',
    watched: 'Visto',
    addWatchlist: 'Añadir a Mi Lista',
    inWatchlist: 'En Mi Lista',
    whyItMatters: 'POR QUÉ IMPORTA EN EL MULTIVERSO',
    synopsis: 'SINOPSIS',
    connectedTitles: 'TÍTULOS Y CROSSOVERS CONECTADOS',
    featuredCast: 'PERSONAJES PRINCIPALES',
    backCatalog: 'Volver al Catálogo',
    backArchive: 'Volver al Archivo',
    powerGrid: 'ESCALA DE PODER MARVEL',
    filmography: 'FILMOGRAFÍA MULTIVERSAL',
  },
} as const;

export type TranslationKey = keyof typeof DICTIONARY.en;

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'marvel-multiverse-locale-v1';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && saved in DICTIONARY) {
        setLocaleState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey) => DICTIONARY[locale][key] ?? DICTIONARY.en[key],
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
