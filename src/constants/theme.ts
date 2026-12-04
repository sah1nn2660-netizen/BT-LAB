export const Colors = {
  // Pembe Tema (Pastel Rose & Pink Palette)
  primary: '#DB2777',          // Gül Pembesi (Pink 600)
  primaryDark: '#BE185D',      // Derin Fuşya (Pink 700)
  primaryLight: '#FCE7F3',     // Açık Pudra Pembe Vurgu (Pink 100)
  primaryGlow: 'rgba(219, 39, 119, 0.15)',
  background: '#FDF2F8',       // Açık Pudra Pembe Arka Plan (Pink 50)
  backgroundSecondary: '#FCE7F3', // İkincil Açık Pembe (Pink 100)
  card: '#FFFFFF',             // Kartlar için Saf Beyaz
  cardSecondary: '#FDF2F8',    // Kart İçi İkincil Alanlar
  border: '#FBCFE8',           // Yumuşak Pembe Sınır Çizgisi (Pink 200)
  borderLight: '#FCE7F3',
  textPrimary: '#831843',      // Derin Mürdüm / Frambuaz Metin (Pink 900)
  textSecondary: '#DB2777',    // Orta Gül Pembesi Metin
  textMuted: '#9D7184',        // Yumuşak Gül Grisi Metin
  textWhite: '#FFFFFF',
  
  // Pomodoro Mod Renkleri
  focus: '#EC4899',            // Odaklan (Canlı Pembe)
  focusLight: '#FCE7F3',
  shortBreak: '#0D9488',       // Kısa Mola (Turkuaz / Nane)
  shortBreakLight: '#CCFBF1',
  longBreak: '#8B5CF6',        // Uzun Mola (İndigo / Mor)
  longBreakLight: '#EEF2FF',

  // Genel Durum Renkleri
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  success: '#10B981',
  successLight: '#D1FAE5',
  checkboxBorder: '#F472B6',   // Checkbox Pembesi (Pink 400)
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const Typography = {
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    timer: 56,
    title: 28,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
};

export const Shadows = {
  card: {
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  modal: {
    shadowColor: '#831843',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  navBar: {
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
};
