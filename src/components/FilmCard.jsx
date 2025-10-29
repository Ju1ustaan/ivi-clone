import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FilmCard = ({ item, genre }) => {
    ;
    const ratingFirst = item.vote_average ? item.vote_average.toString().split('.')[0] : null
    const ratingSecond = item.vote_average ? (!item.vote_average.toString().split('.')[1] ? '0' : item?.vote_average.toString().split('.')[1]) : null
    const filteredGenres = genre ? genre.filter(genreItem => item.genre_ids.includes(genreItem.id)) : null
    const navigate = useNavigate()
    const replace = () => {
        if (item.title) {
            navigate(`/watch/${item.id}`)
            window.location.reload()
            window.scrollTo(0, 0)
        }
    }
    return (
        <div
            onClick={() => replace()}
            // to={`/watch/${item.id}`} 
            style={{ minWidth: '13%', maxWidth: '13%' }}
            className='group cursor-pointer'>

            <div
                style={{ height: '230px' }}
                className='relative group-hover:scale-105 duration-300 rounded-2xl overflow-hidden'>
                <img
                    className='w-full h-full object-cover transition-transform transform-gpu'
                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                    alt={item.title} />
                <div
                    className='absolute w-full h-full bg-black bg-opacity-80 opacity-0 group-hover:opacity-100 duration-300 left-0 top-0 p-4 flex flex-col justify-end'>
                    <p
                        className='text-white font-bold text-xl mb-3 z-10'>
                        <span className='text-2xl'>{ratingFirst}</span>,{ratingSecond}
                    </p>
                    <p
                        className='text-sm text-gray-300 z-10'>
                        {item.release_date},
                        {item.original_language},
                    </p>
                    {
                        filteredGenres && filteredGenres.map((i) => (
                            <p className='text-sm text-gray-300 z-10'>{i.name}</p>
                        ))
                    }

                    {/* <p className='text-sm text-gray-300 z-10'>{item.duration}</p> */}
                </div>
            </div>
            <p className='truncate text-white font-medium mt-1'>
                {item.title || item.name}
            </p>
            <p className='text-red-500 text-sm'>
                Подписка
            </p>
        </div>
    )
}

export default FilmCard