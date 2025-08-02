import React, { useState } from 'react'
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Grid,
  Box,
  Divider,
  Paper
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import { btnarr } from './button'
import './community.css'
import Eyes from '../Category/Eyes/Eyes'

export default function Community () {
  const [comment, setComment] = useState('')
  const [activePage, setActive] = useState('Communication')
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [btnPosition, setBtnPosition] = useState({ x: 0, y: 0 })

  const mouseMove = e => {
    setPosition({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
    setBtnPosition({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
  }
  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Алексей',
      avatar: 'A',
      text: 'Замечательное сообщество! Рад быть его частью.',
      date: '15 минут назад',
      likes: 5
    },
    {
      id: 2,
      author: 'Елена',
      avatar: 'Е',
      text: 'Кто-нибудь может порекомендовать хорошие ресурсы для начинающих?',
      date: '2 часа назад',
      likes: 3
    }
  ])
  const activeButton = btnarr.find(filter => filter.name === activePage)
  //   console.log(activeButton);
  //   console.log(activeButton.name);

  const handleCommentChange = e => {
    setComment(e.target.value)
  }

  const handleSubmitComment = () => {
    if (comment.trim() !== '') {
      const newComment = {
        id: comments.length + 1,
        author: 'Вы',
        avatar: 'В',
        text: comment,
        date: 'Только что',
        likes: 0
      }
      setComments([newComment, ...comments])
      setComment('')
    }
  }

  const handleLike = id => {
    setComments(
      comments.map(comment =>
        comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment
      )
    )
  }

  return (
    <Container maxWidth='md' sx={{ py: 4 }}>
      <Typography
        variant='h3'
        component='h1'
        align='center'
        gutterBottom
        className='main_title'
        color='white'
        style={{ fontWeight: 'bold' }}
      >
        Our Society
      </Typography>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
        {btnarr.map(button => (
          <Box
            key={button.id}
            onMouseMove={mouseMove}
            sx={{
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: `${btnPosition.y}px`,
                left: `${btnPosition.x}px`
              }
            }}
            className={`mb-6
              ${
                activePage === button.name
                  ? 'filter_button active'
                  : 'filter_button'
              }`}
          >
            <Button
              onClick={() => setActive(button.name)}
              style={{
                width: '100%',
                height: '100%',
                color: '#FFF7D1',
                borderRadius: '20px',
                fontSize: '1.6vmin',
                fontWeight: '600'
              }}
            >
              {button.name}
            </Button>
          </Box>
        ))}
      </div>

      <Typography
        variant='h6'
        component='h2'
        align='center'
        color='info'
        sx={{ mt: 2, mb: 4 }}
      >
        {activeButton.clue}
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: 2,
          mb: 4
        }}
      >
        <Typography variant='h6' component='h3' gutterBottom>
          Написать комментарий
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder='Поделитесь своими мыслями с сообществом...'
          value={comment}
          onChange={handleCommentChange}
          sx={{ mb: 2 }}
        />
        <Box display='flex' justifyContent='flex-end'>
          <Button
            variant='contained'
            color='primary'
            endIcon={<SendIcon />}
            onClick={handleSubmitComment}
            disabled={comment.trim() === ''}
          >
            Опубликовать
          </Button>
        </Box>
      </Paper>

      <Typography variant='h5' component='h2' gutterBottom>
        Обсуждения
      </Typography>

      <Grid container spacing={3}>
        {comments.map(comment => (
          <Grid item xs={12} key={comment.id}>
            <Card>
              <CardHeader
                avatar={
                  <Avatar sx={{ bgcolor: 'primary.main' }}>
                    {comment.avatar}
                  </Avatar>
                }
                title={comment.author}
                subheader={comment.date}
              />
              <CardContent>
                <Typography variant='body1' paragraph>
                  {comment.text}
                </Typography>
                <Box display='flex' alignItems='center'>
                  <Button
                    size='small'
                    startIcon={<ThumbUpIcon />}
                    onClick={() => handleLike(comment.id)}
                  >
                    {comment.likes}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <div></div>
      <Box
        mt={5}
        textAlign='center'
        className='comment_form'
        onMouseMove={mouseMove}
        sx={{
          color: '#FFF7D1',
          p: 2,
          mb: 4,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: `${position.y}px`,
            left: `${position.x}px`
          }
        }}
      >
        <Divider sx={{ mb: 3 }} />
        <Typography
          variant='h6'
          sx={{ color: '#FFF7D1' }}
          component='h3'
          gutterBottom
        >
          Присоединяйтесь к нашему сообществу!
        </Typography>
        <Typography
          variant='body1'
          sx={{ color: '#FFF7D1' }}
          color='textSecondary'
        >
          Здесь вы можете найти новых друзей, задать вопросы и поделиться своим
          опытом.
        </Typography>
      </Box>
    </Container>
  )
}
