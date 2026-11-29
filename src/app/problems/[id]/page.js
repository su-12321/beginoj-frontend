'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import request from '@/utils/request'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import CodeEditor from '@/components/CodeEditor'

export default function ProblemDetailPage() {
  const { id } = useParams()
  const [problem, setProblem] = useState(null)
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('python')
  const [submitting, setSubmitting] = useState(false)

  const fetchProblem = async () => {
    const res = await request.get(`/api/problems/${id}/`)
    setProblem(res)
  }

  const handleSubmit = async () => {
    if (!code.trim()) return
    setSubmitting(true)
    try {
      await request.post('/api/submissions/', {
        problem: id,
        code,
        language
      })
      alert('提交成功，正在评测')
    } catch (err) {
      alert('提交失败：' + (err.response?.data?.detail || err.message))
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    fetchProblem()
  }, [id])

  if (!problem) return <div style={{ padding: 40 }}>加载中...</div>

  return (
    <div style={{ maxWidth: 1200, margin: '40px auto', padding: '0 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
      {/* 左侧：题目描述 */}
      <div>
        <h2>{problem.title}</h2>
        <div style={{ marginBottom: 12, color: '#666' }}>
          时间限制：{problem.time_limit}ms | 内存限制：{problem.memory_limit}MB
        </div>
        <MarkdownRenderer content={problem.description} />
        
        <h3 style={{ marginTop: 24 }}>输入格式</h3>
        <MarkdownRenderer content={problem.input_desc} />

        <h3 style={{ marginTop: 24 }}>输出格式</h3>
        <MarkdownRenderer content={problem.output_desc} />
      </div>

      {/* 右侧：代码提交 */}
      <div>
        <div style={{ marginBottom: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
          <span>语言：</span>
          <select value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="python">Python 3</option>
            <option value="cpp">C++</option>
            <option value="c">C</option>
            <option value="java">Java</option>
          </select>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{ marginLeft: 'auto', padding: '6px 16px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: 4, cursor: submitting ? 'not-allowed' : 'pointer' }}
          >
            {submitting ? '提交中...' : '提交代码'}
          </button>
        </div>
        <CodeEditor value={code} onChange={setCode} language={language} height={500} />
      </div>
    </div>
  )
}
