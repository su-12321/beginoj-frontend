'use client'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { cpp } from '@codemirror/lang-cpp'
import { java } from '@codemirror/lang-java'

const langMap = {
  python: python(),
  cpp: cpp(),
  java: java(),
  c: cpp()
}

export default function CodeEditor({ value, onChange, language = 'python', height = 400 }) {
  return (
    <CodeMirror
      value={value}
      height={`${height}px`}
      extensions={[langMap[language] || python()]}
      onChange={onChange}
      theme="light"
      basicSetup={{
        lineNumbers: true,
        highlightActiveLineGutter: true,
        foldGutter: true,
      }}
    />
  )
}
