import React from 'react'
import Form from './container/Form'
import MessageList from './container/MessageList'
import "./App.css"
const App = () => {
  return (
    <div className='app'>
      <div className="container">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <Form />
      </div>
    <MessageList />
    </div>
  )
}

export default App