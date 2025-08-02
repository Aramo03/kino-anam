import React, { useContext, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Navigation, Mousewheel } from 'swiper/modules'
import { filmsArray } from './films'
import './home.css'
import { Box, Button, Slider } from '@mui/material'
import { buttonArray } from './button'
// import { useLocation } from "react-router-dom";
import Slider3d from './Slider3d/Slider3d'
import Loading from '../Loading/Loading'
import { CursorContext } from '../../../context/cursorContext'

export default function Home () {
  // const [mask, setMask] = useState("");
  const [active, setActive] = useState('New')
  // const location = useLocation();
  const { setCursorType } = useContext(CursorContext)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const mouseMove = e => {
    setPosition({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
    // console.log(position)
  }
  // useEffect(() => {
  //   setMask(`/assets/inkGif.gif?${new Date().getTime()}`);
  // }, [location]);

  return (
    <div
      className='home_container'
      // style={{
      // "--mask-image": `url(${mask})`,
      // }}
    >
      <section>
        <div className='slider_header'>
          <div className='slider_title'>
            <span></span>
            <h1 className='main_title'>Films</h1>
            <div className='cursors'>
              <img
                onClick={() => setCursorType('dark')}
                src='/public/assets/cursor/cursorDark.png '
                alt=''
              />
              <img
                onClick={() => setCursorType('purple')}
                src='/public/assets/cursor/cursorPurple.png'
                alt=''
              />
              <img
                onClick={() => setCursorType('blue')}
                src='/public/assets/cursor/cursorBlue.png'
                alt=''
              />
              <img
                onClick={() => setCursorType('default')}
                src='/public/assets/cursor/cursorWhite.png'
                alt=''
              />
            </div>
          </div>
          <div className='slider_filter'>
            {buttonArray.map(button => (
              <Box
                key={button.id}
                className={
                  active === button.title
                    ? 'filter_button active'
                    : 'filter_button'
                }
                sx={{
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: `${position.y}px`,
                    left: `${position.x}px`
                  }
                }}
                onMouseMove={mouseMove}
                onClick={() => setActive(button.title)}
              >
                <Button
                  style={{
                    width: '100%',
                    height: '100%',
                    color: '#FFF7D1',
                    borderRadius: '20px',
                    fontSize: '1.6vmin',
                    fontWeight: '600'
                  }}
                >
                  {button.title}
                </Button>
              </Box>
            ))}
          </div>
        </div>
        <Swiper
          className='film_container'
          modules={[Navigation, Mousewheel]}
          navigation={true}
          spaceBetween={1}
          slidesPerView={5}
          loop={true}
          freeMode={true}
          mousewheel={{ forceToAxis: false }}
        >
          {filmsArray.map(film => (
            <SwiperSlide key={film.id} className='film'>
              <img src={film.preview} loading='lazy' alt={film.title} />
              <div>
                <p>{film.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      <Slider3d />
      {/* <Loading /> */}
    </div>
  )
}
