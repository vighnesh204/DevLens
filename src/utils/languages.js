/**
 * Language configuration for Monaco Editor and prompt context.
 * Each entry maps a display label → Monaco language id and metadata.
 */
export const LANGUAGES = [
  { id: 'javascript',  label: 'JavaScript',  monaco: 'javascript',  icon: '⚡', ext: '.js'   },
  { id: 'typescript',  label: 'TypeScript',  monaco: 'typescript',  icon: '🔷', ext: '.ts'   },
  { id: 'python',      label: 'Python',      monaco: 'python',      icon: '🐍', ext: '.py'   },
  { id: 'java',        label: 'Java',        monaco: 'java',        icon: '☕', ext: '.java' },
  { id: 'cpp',         label: 'C++',         monaco: 'cpp',         icon: '⚙️',  ext: '.cpp'  },
  { id: 'c',           label: 'C',           monaco: 'c',           icon: '🔩', ext: '.c'    },
  { id: 'csharp',      label: 'C#',          monaco: 'csharp',      icon: '💠', ext: '.cs'   },
  { id: 'go',          label: 'Go',          monaco: 'go',          icon: '🐹', ext: '.go'   },
  { id: 'rust',        label: 'Rust',        monaco: 'rust',        icon: '🦀', ext: '.rs'   },
  { id: 'ruby',        label: 'Ruby',        monaco: 'ruby',        icon: '💎', ext: '.rb'   },
  { id: 'php',         label: 'PHP',         monaco: 'php',         icon: '🐘', ext: '.php'  },
  { id: 'swift',       label: 'Swift',       monaco: 'swift',       icon: '🍎', ext: '.swift'},
  { id: 'kotlin',      label: 'Kotlin',      monaco: 'kotlin',      icon: '🎯', ext: '.kt'   },
  { id: 'sql',         label: 'SQL',         monaco: 'sql',         icon: '🗄️',  ext: '.sql'  },
  { id: 'bash',        label: 'Bash/Shell',  monaco: 'shell',       icon: '🖥️',  ext: '.sh'   },
]

export const DEFAULT_LANGUAGE = LANGUAGES[0]

export function getLanguageById(id) {
  return LANGUAGES.find((l) => l.id === id) ?? DEFAULT_LANGUAGE
}

// ─── Monaco Editor Options ────────────────────────────────────
export const MONACO_OPTIONS = {
  fontSize: 13.5,
  fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
  fontLigatures: true,
  lineHeight: 22,
  letterSpacing: 0.3,
  minimap: { enabled: false },
  scrollbar: {
    vertical: 'auto',
    horizontal: 'auto',
    useShadows: false,
    verticalScrollbarSize: 6,
    horizontalScrollbarSize: 6,
  },
  lineNumbers: 'on',
  glyphMargin: false,
  folding: true,
  lineDecorationsWidth: 8,
  lineNumbersMinChars: 3,
  renderLineHighlight: 'gutter',
  cursorBlinking: 'smooth',
  cursorSmoothCaretAnimation: 'on',
  smoothScrolling: true,
  padding: { top: 16, bottom: 16 },
  roundedSelection: true,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: 'off',
  contextmenu: false,
  overviewRulerLanes: 0,
  hideCursorInOverviewRuler: true,
  scrollBeyondLastLine: false,
  renderWhitespace: 'selection',
}

// ─── Custom DevLens Dark Theme ───────────────────────────────
export const MONACO_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: '',              foreground: 'E2E8F0', background: '09090B' },
    { token: 'comment',       foreground: '52525B', fontStyle: 'italic'  },
    { token: 'keyword',       foreground: 'C4B5FD'                       },
    { token: 'string',        foreground: '6EE7B7'                       },
    { token: 'number',        foreground: 'FCA5A5'                       },
    { token: 'type',          foreground: '67E8F9'                       },
    { token: 'class',         foreground: 'FDE68A'                       },
    { token: 'function',      foreground: '93C5FD'                       },
    { token: 'variable',      foreground: 'E2E8F0'                       },
    { token: 'operator',      foreground: 'A1A1AA'                       },
    { token: 'delimiter',     foreground: '71717A'                       },
    { token: 'tag',           foreground: 'C4B5FD'                       },
    { token: 'attribute',     foreground: '93C5FD'                       },
    { token: 'regexp',        foreground: 'FCA5A5'                       },
    { token: 'constant',      foreground: 'FDE68A'                       },
  ],
  colors: {
    'editor.background':                   '#09090B',
    'editor.foreground':                   '#E2E8F0',
    'editor.lineHighlightBackground':      '#18181B',
    'editor.selectionBackground':          '#4C1D9540',
    'editor.inactiveSelectionBackground':  '#3F3F4620',
    'editorCursor.foreground':             '#8B5CF6',
    'editorLineNumber.foreground':         '#3F3F46',
    'editorLineNumber.activeForeground':   '#71717A',
    'editorIndentGuide.background':        '#1E1E24',
    'editorIndentGuide.activeBackground':  '#3F3F46',
    'editor.findMatchBackground':          '#8B5CF630',
    'editor.findMatchHighlightBackground': '#8B5CF618',
    'editorWidget.background':             '#0F0F12',
    'editorWidget.border':                 '#27272A',
    'input.background':                    '#18181B',
    'input.border':                        '#3F3F46',
    'focusBorder':                         '#8B5CF6',
    'scrollbarSlider.background':          '#27272A80',
    'scrollbarSlider.hoverBackground':     '#3F3F4680',
    'scrollbarSlider.activeBackground':    '#52525B80',
    'editorGutter.background':             '#09090B',
  },
}
