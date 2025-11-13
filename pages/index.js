import Link from 'next/link'
import data from '../public/seed.json'
export default function Home(){
  return (
    <div className="container">
      <div className="card">
        <h1>Gia phả họ Vương</h1>
        <p>Website demo: cây phả hệ hiển thị các thế hệ trong họ Vương.</p>
        <p><strong>Thống kê:</strong> {data.persons.length} thành viên demo</p>
        <p><Link href="/tree">Xem cây phả hệ</Link></p>
        <hr />
        <h3>Danh sách demo</h3>
        <ul>
          {data.persons.map(p=>(
            <li key={p.id}>{p.display_name} — {p.birth_year}</li>
          ))}
        </ul>
        <p style={{marginTop:12}}>Muốn mình deploy cho mày lên Vercel: tạo tài khoản Vercel, upload repo, ấn Deploy. Hướng dẫn trong README.</p>
      </div>
    </div>
  )
}
