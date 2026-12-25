// import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// function MyApp(){
//   return (
//     <div>
//       <h1>Custom React !</h1>
//     </div>
//   )
// }

// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit Google'
// }

// const anotherElement = (
//   <a href='https://google.com' target='_blank'>Visit Google</a>
// )

// const anotherUser = "chai aur react"

// const reactElement = React.createElement(
//   'a',
//   {href: 'https://google.com', target: '_blank'},
//   'click here to visit google',<br>
//   </br>,
//   anotherUser
// )

createRoot(document.getElementById('root')).render(
  // MyApp (Reference will not work)

  // Either function call (MyApp()) or (<MyApp />) 

  // MyApp()
  // <MyApp />

  // ReactElement

  // anotherElement

  // reactElement

  <App />
)
