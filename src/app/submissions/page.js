'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import request from '@/utils/request'

const statusMap = {
  AC: { label: 'Accepted', color: 'green' },
  WA: { label: 'Wrong Answer', color: 'red' },
  TLE: { label: 'Time Limit Exceeded', color: 'orange' },
  MLE: { label: 'Memory Limit Exceeded', color: '#fffa76' },
  CE: { label: 'Compile Error', color: '#fffb00' },
  RE: { label: 'Runtime Error', color: '#9a009f' },
  PENDING: { label: 'Pending', color: '#0070f3' },
  JUDGING: { label: 'Judging', color: '#0099cc' }
}

export default function SubmissionListPage() {
  const [list, setList] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchData = async (p = 1) => {
    const res = await request.get('/api/submissions/', { params: { page: p } })
    setList(res.results)
    setTotalPages(Math.ceil(res.count / 20))
  }

  useEffect(() => {
    fetchData(page)
  }, [page])

  return (
    <div style={{ maxWidth: 1100, margin: '40px auto', padding: '0 20px' }}>
      <h2>我的提交记录</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop:16 }}>
        <thead>
          <tr style={{borderBottom:'1px solid #eee'}}>
            <th style={{textAlign:'left',padding:10}}>提交ID</th>
            <th style={{textAlign:'left',padding:10}}>题目</th>
            <th style={{textAlign:'left',padding:10}}>语言</th>
            <th style={{textAlign:'left',padding:10}}>状态</th>
            <th style={{textAlign:'left',padding:10}}>耗时(ms)</th>
            <th style={{textAlign:'left',padding:10}}>内存(MB)</th>
          </tr>
        </thead>
        <tbody>
          {list.map(item=>(
            <tr key={item.id} style={{borderBottom:'1px solid #f5f5f5'}}>
              <td style={{padding:10}}>{item.id}</td>
              <td style={{padding:10}}>
                <Link href={`/problems/${item.problem.id}`} style={{color:'#0070f3'}}>
                  {item.problem.title}
                </Link>
              </td>
              <td style={{padding:10}}>{item.language}</td>
              <td style={{padding:10,color: statusMap[item.status]?.color}}>
                {statusMap[item.status]?.label ?? item.status}
              </td>
              <td style={{padding:10}}>{item.time_used ?? '-'}</td>
              <td style={{padding:10}}>{item.memory_used ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:24,display:'flex',gap:8,justifyContent:'center'}}>
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} style={{padding:'6px 12px'}}>上一页</button>
        <span>第 {page} / {totalPages} 页</span>
        <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} style={{padding:'6px 12px'}}>下一页</button>
      </div>
    </div>
  )
}
