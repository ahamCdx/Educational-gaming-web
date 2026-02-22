import { useState } from 'react'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import QuizPage from './Pages/QuizPage'
import ResultPage from './Pages/ResultPage'
import LeaderBoardPage from './Pages/LeaderBoardPage'
import DashBoardPage from './Pages/DashBoardPage'


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/quiz' element={<QuizPage/>}/>
        <Route path='/result' element={<ResultPage/>}/>
        <Route path='/leaderboard' element={<LeaderBoardPage/>}/>
        <Route path='/dashboard' element={<DashBoardPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
