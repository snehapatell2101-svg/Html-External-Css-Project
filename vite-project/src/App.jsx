import React from 'react'
import Header from './component/Header'
import Section from './component/Section'
import Footer from './component/Footer'
import './App.css';

const App = () => {
  return (
    <div>
      <div>
        <div>
          <Header />
        </div>
        <div>
          <Section />
        </div>
        <div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
