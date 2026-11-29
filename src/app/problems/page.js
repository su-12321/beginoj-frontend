'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import request from '@/utils/request'

export default function ProblemsPage() {
  const [problems, setProblems] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchProblems = async (pageNum = 1) => {
    const res = await request.get('/api/problems/', { params: { page: pageNum } })
    setProblems(res.results)
    setTotalPages(Math.ceil(res.count / 20))
  }

  useEffect(() => {
    fetchProblems(page)
  }, [page])

  const difficultyMap = {
    easy: { text: '简单', color: 'green' },
    medium: { text: '中等', color: 'orange' },
    hard: { text: '困难', color: 'red' }
  }

  return (
    <div style={{ maxWidth: 1000, margin: '40px auto', padding: '0 20px' }}>
      <h2>题目列表</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #eee' }}>
            <th style={{ textAlign: 'left', padding: 12 }}>ID</th>
            <th style={{ textAlign: 'left', padding: 12 }}>标题</th>
            <th style={{ textAlign: 'left', padding: 12 }}>难度</th>
          </tr>
        </thead>
        <tbody>
          {problems.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
              <td style={{ padding: 12 }}>{item.id}</td>
              <td style={{ padding: 12 }}>
                <Link href={`/problems/${item.id}`} style={{ color: '#0070f3', textDecoration: 'none' }}>
                  {item.title}
                </Link>
              </td>
              <td style={{ padding: 12, color: difficultyMap[item.difficulty]?.color }}>
                {difficultyMap[item.difficulty]?.text}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button
          disabled={page <= 1}
          onClick={() => setPage(p => p - 1)}
          style={{ padding: '6px 12px', cursor: page <= 1 ? 'not-allowed' : 'pointer' }}
        >
          上一页
        </button>
        <span style={{ padding: '6px 12px' }}>第 {page} / {totalPages} 页</span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(p => p + 1)}
          style={{ padding: '6px 12px', cursor: page >= totalPages ? 'not-allowed' : 'pointer' }}
        >
          下一页
        </button>
      </div>
    </div>
  )
}
