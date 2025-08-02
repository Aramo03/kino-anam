import React, { useContext, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Home from './components/pages/Home/Home'
import Community from './components/pages/Сommunity/Community'
import Login from './components/pages/Login/Login'
import { useDispatch } from 'react-redux'
import { setCredentials } from './redux/slices/authSlice'
import Category from './components/pages/Category/Category'
import Register from './components/pages/Register/Register'
import { CursorContext } from './context/cursorContext'
import Eyes from './components/pages/Category/Eyes/Eyes'
function App () {
  const dispatch = useDispatch()
  const [mask, setMask] = useState('')
  const location = useLocation()
  const { cursorType } = useContext(CursorContext)
  // console.log(cursorType);

  useEffect(() => {
    setMask(`/assets/inkGif.gif?${new Date().getTime()}`)
  }, [location])

  useEffect(() => {
    // Проверка наличия сохраненного токена при загрузке приложения
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')

    if (token && user) {
      // Восстановление сессии из localStorage
      dispatch(
        setCredentials({
          token,
          user: JSON.parse(user)
        })
      )
    }
  }, [dispatch])

  return (
    <>
      <div
        className='relative App'
        style={{
          '--mask-image': `url(${mask})`,
          cursor:
            (cursorType == 'dark' &&
              'url(/public/assets/cursor/cursorDark.png), auto') ||
            (cursorType == 'purple' &&
              'url(/public/assets/cursor/cursorPurple.png), auto') ||
            (cursorType == 'default' && 'default') ||
            (cursorType == 'blue' &&
              'url(/public/assets/cursor/cursorBlue.png), auto')
        }}
      >
        <header className='App_header'>
          <Header />
        </header>
        <main className='main'>
          <div className='main_container'>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/category' element={<Category />} />
              <Route path='/community' element={<Community />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/cinema' element={<Eyes />} />
            </Routes>
          </div>
        </main>
      </div>
    </>
  )
}

export default App
