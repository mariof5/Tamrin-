import React from 'react'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import Headerspace from '../Header/Headerspace'
import ChatWidget from '../Chatbot/Chatwidget'



function LayOut({children}) {
  return (
   <>
        <Header/>
       <Headerspace/>      
        {children}
        <Footer/>
        <ChatWidget/>
  </>
  )
}

export default LayOut