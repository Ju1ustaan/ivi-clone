import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Main from '../pages/Main/Main'
import New from '../pages/New'
import Movie from '../pages/Movie'
import Series from '../pages/Series'
import Animation from '../pages/Animation'
import Layout from '../Layout/Layout'
import View from '../components/View/View'
import DetailFilm from '../components/DetailFilm'


const RoutesViews = () => {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Main  />} />
          <Route path='/new' element={<New />} />
          <Route path='/movie' element={<Movie />} />
          <Route path='/movie/:id' element={<View/>}/>
          <Route path='/series' element={<Series />} />
          <Route path='/series/:id' element={<View/>}/>
          <Route path='/animation' element={<Animation />} />
          <Route path='/animation/:id' element={<View/>}/>
          <Route path='/watch/:id' element={<DetailFilm/>}/>
        </Route>
      </Routes>
    </Router>
  )
}

export default RoutesViews