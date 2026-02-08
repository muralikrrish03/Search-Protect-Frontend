import React, { useState } from 'react'

const App = () => {
    const data = ["apple", "mango", "applework", "mangoess"];
    const [user, setuser] = useState("");
        const filtered =data.filter(item=>item.includes(user))
  return (
    <div className='p-10'>
      <input onChange={(e)=>setuser(e.target.value)} type="text" className='bg-gray-300'/>

          {filtered.map(r => {
              return <li>{r}</li>
      })}
      </div>
  )
}

export default App