import React, { useState } from 'react'
import { categoriesArray } from './categories'
import { filmsArray } from './../Home/films'
import './categories.css'
import { IconButton } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import Kolba from './Kolba/Kolba'
import Eyes from './Eyes/Eyes'

export default function Category () {
  const [categoryFilter, setCategory] = useState(null)
  const [likedFilms, setLikedFilms] = useState({})

  const categoryChange = e => {
    setCategory(e)
  }

  const filteredFilms = categoryFilter
    ? filmsArray.filter(film => film.category.includes(categoryFilter))
    : []

  if (categoryFilter && filteredFilms.length === 0) {
    return (
      <div className='soon'>
        <div className='coming_soon'>
          <div
            className='category_back_button'
            onClick={() => setCategory(null)}
          >
            <p>Back to Categories</p>
          </div>
          <p>{categoryFilter}: Coming soon😎</p>
        </div>
        <Kolba />
      </div>
    )
  }

  if (filteredFilms.length > 0) {
    return (
      <div className='filtered_films'>
        <div className='category_back_button' onClick={() => setCategory(null)}>
          <p>
            <ArrowBackIosIcon
              style={{
                marginRight: '5px',
                marginTop: '-4px',
                color: '#FFF7D1',
                fontSize: '4vmin',
                fontWeight: '600'
              }}
            />
            Back to Categories
          </p>
        </div>

        <div className='filtered_films_container'>
          {filteredFilms.map(film => (
            <div key={film.id} className='Filtered_film'>
              <img src={film.preview} loading='lazy' alt={film.title} />
              <div>
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div>
                    <p>Name: {film.title}</p>
                    <p>
                      Category: {film.category.map(category => `${category}, `)}
                    </p>
                    <p>Created: {film.created}</p>
                    <p>Duration: 1:30:00</p>
                    <div style={{ display: 'flex', gap: '35px' }}>
                      <p>Rating:📈 8.9</p>
                      <p>Favorites:❤️ 22</p>
                    </div>
                  </div>
                  <IconButton
                    onClick={() =>
                      setLikedFilms(prev => ({
                        ...prev,
                        [film.id]: !prev[film.id]
                      }))
                    }
                  >
                    <FavoriteIcon
                      style={{ color: likedFilms[film.id] ? 'red' : 'white' }}
                      fontSize='xl'
                      className='favorite_icon'
                      id={likedFilms[film.id] ? 'like' : 'likeOut'}
                    />
                  </IconButton>
                </div>
                <p className='description'>{film.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className='category_container'>
      {categoriesArray.map(category => (
        <div
          onClick={() => categoryChange(category.title)}
          key={category.id}
          className='category'
        >
          <p>{category.title}</p>
        </div>
      ))}
    </div>
  )
}
