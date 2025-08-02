import React, { useState } from 'react'
import './eye.css'

export default function Eyes () {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const body = document.querySelector('body')
  body.addEventListener('mousemove', e => {
    setPosition({ x: e.clientX, y: e.clientY })
  })

  return (
    <div className='marduk'>
      <h1 className='title '>
        ABSOLUTE <span>CINEMA</span>{' '}
      </h1>
      <header className='head'>
        <div className='hat'></div>
        <div className='eyes'>
          <div className='eye_container e1'>
            <div
              className='eye eye1'
              style={{
                transform: `translate(${Math.min(
                  Math.max(position.x - 75, 0),
                  85
                )}px, ${Math.min(Math.max(position.y + 150, 20), 235)}px)`
              }}
            ></div>
          </div>
          <div className='eye_container e2'>
            <div
              className='eye eye2'
              style={{
                transform: `translate(${Math.min(
                  Math.max(position.x - 75, 0),
                  85
                )}px, ${Math.min(Math.max(position.y + 150, 20), 235)}px)`
              }}
            ></div>
          </div>
        </div>
        <div className='mouth'> </div>
      </header>
      <main>
        <section className='sweater'>
          <div className='button'></div>
          <div className='button'></div>
          <div className='button'></div>
        </section>
        <div className='hand1'></div>
        <div className='hand2'></div>
        <div className='foot'>foot</div>
        <div className='foot'>foot</div>
      </main>
    </div>
  )
}
