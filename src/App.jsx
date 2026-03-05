import './App.css'
import { useState } from 'react'
import UserCard from './Componets/userCard'
function App() {
  const [count, setCount] = useState(0);


  const user = {
    names: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    address: "123 Main St, Anytown, USA"
  };

  return (
    <>
      <div className='mb-10'>
        <h1 className='font-bold text-2xl'>User Information</h1>
        <UserCard props={user} />
      </div>
      
      <div
        className="bg-blue-400 rounded-2xl w-55 h-55 m-auto  text-center flex flex-col items-center justify-center">
        <h1 className="text-5xl text-red-500 font-extrabold">{count}</h1>
        <div className="flex gap-5 justify-center items-center align-middle">
          <button className="bg-green-500 text-5xl w-15 h-15 rounded-full"
           onClick={()=>(setCount(prev=>prev + 1))}>
            +
          </button>
          <button className="bg-purple-500 text-5xl w-15 h-15 rounded-full"
           onClick={()=>(setCount(prev=>prev-1))}>
            -
          </button>
        </div>
      </div>

      
      
    </>
  )
}

export default App
