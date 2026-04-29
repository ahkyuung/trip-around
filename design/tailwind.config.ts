// =====================================================================
// Trip Around — Tailwind config
// Drop into your Next.js 15 project root.
// Tamagotchi base + Andong (dancheong) overrides.
// =====================================================================
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // ---------- Andong (dancheong) palette — primary brand ----------
        andong: {
          red:        '#C8403C',  // dancheong vermilion (PRIMARY ACCENT)
          'red-soft': '#F2DAD7',
          stamp:      '#B0322D',  // deeper red for seal/stamp motif
          indigo:     '#1B3A57',  // dancheong cheong
          'indigo-soft': '#D7DEE8',
          gold:       '#D9A441',  // festival yellow
          'gold-soft':'#F6E8C7',
          sage:       '#4A6B3A',  // dancheong green
          'sage-soft':'#DAE3CB',
          paper:      '#F4ECDC',  // hanji warm bg (DEFAULT page bg)
          'paper-deep':'#E9DFC8',
          ink:        '#2A2118',  // warm black (DEFAULT fg)
        },

        // ---------- Tamagotchi 12-step Radix scales ----------
        purple: {
          1:'#FEFCFE',2:'#FBF7FE',3:'#F7EDFE',4:'#F2E2FC',5:'#EAD5F9',
          6:'#E0C4F4',7:'#D1AFEC',8:'#BE93E4',9:'#9747FF',10:'#8B3DEF',
          11:'#6E33C2',12:'#402060',
        },
        pink: {
          1:'#FFFCFE',2:'#FFF7FC',3:'#FEEAF6',4:'#FBDCEF',5:'#F6CDE8',
          6:'#EFBADD',7:'#E5A0CC',8:'#D982B7',9:'#E93D82',10:'#DC3478',
          11:'#CD1D74',12:'#651249',
        },
        blue: {
          1:'#FBFDFF',2:'#F4FAFF',3:'#E6F4FE',4:'#D5EFFF',5:'#C2E5FF',
          6:'#ACD8FC',7:'#8EC8F6',8:'#5EB1EF',9:'#0090FF',10:'#0588F0',
          11:'#0D74CE',12:'#113264',
        },
        teal: {
          1:'#FAFEFD',2:'#F1FCFA',3:'#E0F8F3',4:'#CCF3EA',5:'#B8EAE0',
          6:'#A1DED2',7:'#83CDC1',8:'#53B9AB',9:'#12A594',10:'#0D9B8A',
          11:'#008573',12:'#0D3D38',
        },
        green: {
          1:'#FBFEFC',2:'#F2FCF5',3:'#E9F9EE',4:'#DDF3E4',5:'#CCEBD7',
          6:'#B4DFC4',7:'#92CEAC',8:'#5BB98C',9:'#30A46C',10:'#2B9A66',
          11:'#218358',12:'#193B2D',
        },
        red: {
          1:'#FFFCFC',2:'#FFF7F7',3:'#FEEBEC',4:'#FFDBDC',5:'#FFCDCE',
          6:'#FDBDBE',7:'#F4A9AA',8:'#EB8E90',9:'#E5484D',10:'#DC3E42',
          11:'#CE2C31',12:'#641723',
        },
        yellow: {
          1:'#FDFDF9',2:'#FFFCE8',3:'#FFFAB8',4:'#FFF394',5:'#FFE770',
          6:'#F3D768',7:'#E4C767',8:'#D5AE39',9:'#FFE629',10:'#F5D90A',
          11:'#946800',12:'#35290F',
        },
        orange: {
          1:'#FEFCFB',2:'#FFF7ED',3:'#FFEFD6',4:'#FFE0BB',5:'#FFD3A4',
          6:'#FFC182',7:'#F5AE73',8:'#EC9455',9:'#F76808',10:'#ED5F00',
          11:'#BD4B00',12:'#451E11',
        },
        gray: {
          1:'#FCFCFC',2:'#F9F9F9',3:'#F0F0F0',4:'#E8E8E8',5:'#E0E0E0',
          6:'#D9D9D9',7:'#CECECE',8:'#BBBBBB',9:'#8D8D8D',10:'#838383',
          11:'#646464',12:'#202020',
        },
        mauve: {
          1:'#FDFCFD',2:'#FAF9FB',3:'#F2EFF3',4:'#EAE7EC',5:'#E3DFE6',
          6:'#DBD8E0',7:'#D0CDD7',8:'#BCBAC7',9:'#8E8C99',10:'#84828E',
          11:'#65636D',12:'#211F26',
        },

        // ---------- Semantic roles (use these in components by default) ----------
        bg: {
          DEFAULT: '#F4ECDC',     // andong paper
          elevated: '#FFFCF5',     // soft warm white for cards
          subtle: '#EFE6D2',
          muted: '#E9DFC8',
        },
        fg: {
          DEFAULT: '#2A2118',
          muted: '#6B5B47',
          subtle: '#94816A',
          'on-accent': '#FFFFFF',
        },
        border: {
          DEFAULT: '#D9CDB3',
          strong: '#B8A98A',
          focus: '#BE93E4',
        },
        accent: {
          DEFAULT: '#C8403C',
          hover: '#B0322D',
          soft: '#F2DAD7',
          fg: '#FFFFFF',
        },
      },

      fontFamily: {
        // Latin
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Silkscreen', 'Inter', 'monospace'],
        mono: ['ui-monospace', 'SF Mono', 'JetBrains Mono', 'Menlo', 'monospace'],
        // Korean — applied to .kr utility OR via lang="ko" selector
        serif: ['"Noto Serif KR"', 'serif'],
        kr: ['"Noto Sans KR"', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        '3xs': '10px',
        '2xs': '12px',
        xs:    '13px',
        sm:    '14px',
        base:  '16px',
        lg:    '18px',
        xl:    '20px',
        '2xl': '24px',
        '3xl': '30px',
        '4xl': '36px',
        '5xl': '48px',
        '6xl': '60px',
        '7xl': '72px',
      },

      letterSpacing: {
        tightest: '-0.05em',
        tighter:  '-0.03em',
        tight:    '-0.01em',
        normal:   '0',
        wide:     '0.04em',
        wider:    '0.06em',
        widest:   '0.1em',
      },

      spacing: {
        // Tamagui ramp: $1 = 4px
        0.5:  '2px',  1: '4px',  1.5: '6px', 2: '8px', 2.5: '10px',
        3:    '12px', 3.5: '14px', 4: '16px', 5: '20px', 6: '24px',
        7:    '28px', 8: '32px', 9: '36px', 10: '40px', 12: '48px',
        14:   '56px', 16: '64px', 20: '80px', 24: '96px', 32: '128px',
      },

      borderRadius: {
        xs: '4px',  sm: '8px',  md: '10px', lg: '12px',
        xl: '16px', '2xl': '20px', '3xl': '28px', full: '9999px',
      },

      boxShadow: {
        // Color-tinted, never pure gray. Trip Around uses dancheong red tint
        // for warmth (purple-tinted variants below if you want Tamagotchi feel).
        xs:  '0 1px 2px rgba(200,64,60,0.06)',
        sm:  '0 2px 8px -2px rgba(200,64,60,0.10), 0 1px 2px rgba(42,33,24,0.04)',
        md:  '0 4px 20px -8px rgba(200,64,60,0.18), 0 2px 6px -2px rgba(42,33,24,0.06)',
        lg:  '0 12px 40px -12px rgba(200,64,60,0.28), 0 4px 10px -4px rgba(42,33,24,0.08)',
        xl:  '0 24px 60px -16px rgba(200,64,60,0.30), 0 8px 16px -8px rgba(42,33,24,0.10)',
        gold:'0 8px 24px -8px rgba(217,164,65,0.30)',
        // Tamagotchi purple tint (use on non-Andong-themed surfaces)
        'purple-md': '0 4px 20px -8px rgba(151,71,255,0.18)',
        'purple-lg': '0 12px 40px -12px rgba(151,71,255,0.28)',
      },

      transitionTimingFunction: {
        spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
        out:    'cubic-bezier(0.22, 0.61, 0.36, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      transitionDuration: {
        fast: '120ms',
        base: '180ms',
        slow: '280ms',
      },

      backgroundImage: {
        'grad-purple-pink': 'linear-gradient(135deg, #9747FF 0%, #E93D82 100%)',
        'grad-warm':        'linear-gradient(135deg, #F76808 0%, #E93D82 100%)',
        'dancheong-stripe': 'linear-gradient(to right, #C8403C 0 25%, #D9A441 25% 50%, #4A6B3A 50% 75%, #1B3A57 75% 100%)',
      },

      animation: {
        'pulse-gold':  'pulseGold 2s ease-in-out infinite',
        'slide-up':    'slideUp 280ms cubic-bezier(0.16,1,0.3,1)',
        'fade-in':     'fadeIn 180ms ease-out',
      },

      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(217,164,65,0.6)' },
          '50%':      { boxShadow: '0 0 0 12px rgba(217,164,65,0)' },
        },
        slideUp: {
          from: { transform: 'translateY(100%)' },
          to:   { transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
