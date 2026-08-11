import { useRef } from 'react';
import Editor from '@monaco-editor/react';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java',
  'cpp', 'c', 'csharp', 'go', 'rust', 'php', 'ruby'
];

const EXTENSION_TO_LANGUAGE = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  py: 'python',
  java: 'java',
  cpp: 'cpp',
  cc: 'cpp',
  c: 'c',
  cs: 'csharp',
  go: 'go',
  rs: 'rust',
  php: 'php',
  rb: 'ruby'
};

export default function CodeEditor({ value, onChange, language, onLanguageChange, height = '320px' }) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target.result);
      const ext = file.name.split('.').pop().toLowerCase();
      const detectedLang = EXTENSION_TO_LANGUAGE[ext];
      if (detectedLang) onLanguageChange(detectedLang);
    };
    reader.readAsText(file);

    e.target.value = '';
  };

  return (
    <div className="code-editor-wrapper">
      <div className="code-editor-toolbar">
        <button
          type="button"
          className="code-editor-upload-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          Upload file
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.cc,.c,.cs,.go,.rs,.php,.rb"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        <select
          className="code-editor-lang-select"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
      </div>
      <Editor
        height={height}
        language={language}
        value={value}
        onChange={(val) => onChange(val || '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          fontFamily: 'JetBrains Mono, monospace',
          scrollBeyondLastLine: false,
          padding: { top: 12, bottom: 12 },
          automaticLayout: true,
          renderLineHighlight: 'none',
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 }
        }}
      />
    </div>
  );
}