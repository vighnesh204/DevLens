import { useRef } from 'react'
import MonacoEditor, { loader } from '@monaco-editor/react'
import { MONACO_OPTIONS, MONACO_THEME } from '../../utils/languages'

// Configure Monaco loader to use CDN
loader.config({
  paths: {
    vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.0/min/vs',
  },
})

const DEFAULT_CODE = {
  javascript: `// Paste your code here or start typing...
async function fetchUserData(userId) {
  const response = await fetch('/api/users/' + userId)
  const data = response.json()
  
  if (data.admin == true) {
    eval(data.script)
  }
  
  for (var i = 0; i < data.items.length; i++) {
    for (var j = 0; j < data.items.length; j++) {
      console.log(data.items[i], data.items[j])
    }
  }
  
  return data
}`,
  python: `# Paste your code here or start typing...
import subprocess

def run_command(user_input):
    cmd = "ls " + user_input
    result = subprocess.call(cmd, shell=True)
    return result

def find_duplicates(items):
    duplicates = []
    for i in range(len(items)):
        for j in range(len(items)):
            if i != j and items[i] == items[j]:
                if items[i] not in duplicates:
                    duplicates.append(items[i])
    return duplicates`,
  typescript: `// Paste your code here or start typing...
interface User {
  id: any;
  name: string;
  password: string;
}

async function getUser(id: any): Promise<any> {
  const user = await db.query(\`SELECT * FROM users WHERE id = \${id}\`)
  return user
}`,
}

export default function CodeEditor({ value, onChange, language, className }) {
  const editorRef = useRef(null)

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor

    // Define custom DevLens dark theme
    monaco.editor.defineTheme('devlens-dark', MONACO_THEME)
    monaco.editor.setTheme('devlens-dark')

    // Set initial placeholder if empty
    if (!value) {
      const defaultCode = DEFAULT_CODE[language] ?? DEFAULT_CODE.javascript
      onChange(defaultCode)
    }
  }

  function handleEditorWillMount(monaco) {
    // Register TypeScript compiler options for better IntelliSense
    if (monaco.languages.typescript) {
      monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
        target: monaco.languages.typescript.ScriptTarget.ES2020,
        allowNonTsExtensions: true,
        moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
        module: monaco.languages.typescript.ModuleKind.CommonJS,
        noEmit: true,
        strict: false,
      })
      monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
        noSemanticValidation: true,
        noSyntaxValidation: false,
      })
    }
  }

  const monacoLang = language === 'cpp' ? 'cpp'
    : language === 'csharp' ? 'csharp'
    : language === 'bash' ? 'shell'
    : language

  return (
    <div className={className} data-lenis-prevent="true">
      <MonacoEditor
        height="100%"
        language={monacoLang}
        value={value}
        onChange={(v) => onChange(v ?? '')}
        options={MONACO_OPTIONS}
        onMount={handleEditorDidMount}
        beforeMount={handleEditorWillMount}
        loading={
          <div className="h-full flex items-center justify-center bg-surface-900">
            <div className="flex flex-col items-center gap-3">
              <div className="w-6 h-6 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
              <p className="text-xs text-zinc-600">Loading editor...</p>
            </div>
          </div>
        }
      />
    </div>
  )
}
