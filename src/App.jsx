import React from 'react'
import Header from './components/Header'
import Navbar from './components/Navbar'
import data from './data'
import promos from './promos'
import HomeSection from './components/HomeSection'

const App = () => {
  
  return (
    <>
    <Header />
    <Navbar items={data}/>
    <HomeSection promos={promos}/>

    </>
  )
}

export default App
