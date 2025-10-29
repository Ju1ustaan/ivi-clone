import React from 'react'
import SmallCarusel from './SmallCarusel'
import { Link } from 'react-router-dom'


const CategoriesList = ({ lists, genres }) => {
  return (
    <div className='flex max-h-full'>
      <div className='flex w-6/12 px-5 py-5 max-h-full'>
        <div className='w-8/12 max-h-full'>
          <p className='text-white font-bold'>Жанры</p>
          <ul className='flex flex-col flex-wrap max-h-full'>
            {
              genres.map((i) => (
                <li className='text-gray-400 font-medium cursor-pointer hover:text-white capitalize'>
                  <Link to={`/${lists.type}/${i.id}`}>
                    {i.name}
                  </Link>
                </li>
              ))
            }
          </ul>
        </div>
        <div>
          <p className='text-white font-bold'>Страны</p>
          <ul>
            {
              lists.countries.map((i) => (
                <li className='text-gray-400 font-medium cursor-pointer hover:text-white'>
                  <Link to={`/${lists.type}/${i.value}`}>
                    {i.text}
                  </Link>
                </li>
              ))
            }
          </ul>
          <p className='text-white font-bold mt-5'>Годы</p>
          <ul>
            {
              lists.years.map((i) => (
                <li className='text-gray-400 font-medium cursor-pointer hover:text-white'>
                  <Link to={`/${lists.type}/${i}`}>
                    {`Фильмы ${i} года`}
                  </Link>
                </li>
              ))
            }
          </ul>
        </div>
      </div>
      <div className='flex w-6/12 py-5'>
        <div className='border-l border-gray-500 w-11/12'>
          <p className='pl-5 text-white font-bold'>Новинки</p>
          <ul >
            {
              lists.new.map((i) => (
                <li className='text-gray-400 font-medium cursor-pointer hover:text-white hover:border-l pl-5'>
                  {i}
                </li>
              ))
            }
          </ul>
        </div>
        <SmallCarusel />
      </div>
    </div>
  )
}

export default CategoriesList