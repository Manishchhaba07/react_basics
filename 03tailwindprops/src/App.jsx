import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  
  // let myObj = {
  //   username: "hitesh",
  //   age: 21
  // }

  // let newArr = [1, 2, 3]

  return (
    <>
    <div id='center'>
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>TailWind Test</h1>
      </div>
      {/* <h1>{myObj.username}</h1> */}
      {/* <Card username="chaiaurcode" someObject = {newArr} /> */}
      <Card username="chaiaurcode" btnText ="Click me"/>
      <Card username="hitesh" btnText ="Visit me"/>
      {/* <Card username="hitesh" />
      <Card /> */}
    </>
  )
}

export default App
