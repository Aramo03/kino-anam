import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import App from './App'
import './index.css'
import Loading from './components/pages/Loading/Loading'
import CursorContextProvider from './context/cursorContext'

export default function LoadingComponent ({ children }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 0)
    return () => clearTimeout(timer)
  }, [])

  return <div id='LOADING'>{loading ? <Loading /> : children}</div>
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <Provider store={store}>
    <CursorContextProvider>
      <BrowserRouter>
        <LoadingComponent>
          <App />
        </LoadingComponent>
      </BrowserRouter>
    </CursorContextProvider>
  </Provider>
)
