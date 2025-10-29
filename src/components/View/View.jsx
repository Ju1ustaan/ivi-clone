import React, { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getMovieByGenre } from '../../actions/action' 
import ExpandDesc from '../ExpandDesc'
import FilmCard from '../FilmCard'
import SortedForm from '../SortedForm'
import useStore from '../../store/store'

const pathVariable = {
    movie: 'Фильмы',
    series: 'Серилы',
    animation: 'Мультфильмы',
    new: 'Что нового'
}

const View = ({  }) => {
    const genres = useStore((state => state.genres))
    const [ genresParams, setGenresParams ] = useState('')
    const { id } = useParams()
    const location = useLocation()
    const params = location.pathname.split('/')[1]

    
    const { data: movies, isError: moviesError, isLoading: moviesLoading, refetch: refetchMovies } = useQuery({
        queryKey: ['movies'],
        queryFn: () => getMovieByGenre(id)
    })
    useEffect(() => {
        refetchMovies()
    }, [id])
    useEffect(() => {
        if(genres){
            genres.filter(genre => genre.id === id).map((i) => setGenresParams(i.name))
        }
        console.log(genresParams);
    }, [genres])
    return (
        <div className='px-3 min-h-screen py-12 border-t border-gray-800 '>
            <p className=' text-sm font-medium text-gray-200 capitalize'>{`Мой Иви ${pathVariable[params] ? '/ ' + pathVariable[params] : ''} ${genresParams ? '/ ' + genresParams : ''}`}</p>
            <h2 className=' text-white text-4xl font-bold mt-5 capitalize'>{genresParams ? `${genresParams} смотреть онлайн` : `${pathVariable[params]} смотреть онлайн`}</h2>

            {/* <ExpandDesc key={keyId} overview={overview}/> */}


            <div className='flex flex-wrap gap-4 mt-5'>
                {
                    (!moviesLoading && !moviesError) && movies.map((i, idx) => (
                        <FilmCard item={i} key={i.id}/>
                    ))
                }
                {
                    moviesError && <p className="text-white">error</p>
                }
            </div>
          


        </div>
    )
}

export default View





