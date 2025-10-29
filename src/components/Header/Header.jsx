import React, { useEffect, useState } from 'react'
import CollapseHeader from './components/CollapseHeader';
import { NavLink, useParams } from 'react-router-dom';
import useStore from '../../store/store';
import { useQuery } from '@tanstack/react-query';
import { getGenre } from '../../actions/action';


const movieList = {
    id:1,
    type: 'movie',
    genre: [
        { text: 'Боевики', value: 'boeviki' },
        { text: 'Военные', value: 'voennye' },
        { text: 'Детективы', value: 'detective' },
        { text: 'Для всей семьи', value: 'dlya_vsej_semi' },
        { text: 'Драмы', value: 'drama' },
        { text: 'Для детей', value: 'detskiy' },
        { text: 'Исторические', value: 'istoricheskie' },
        { text: 'Комедии', value: 'comedy' },
        { text: 'Криминальные', value: 'crime' },
        { text: 'Мелодрамы', value: 'melodramy' },
        { text: 'Приключения', value: 'adventures' },
        { text: 'Триллеры', value: 'thriller' },
        { text: 'Ужасы', value: 'horror' },
        { text: 'Фантастика', value: 'fantastika' },
        { text: 'Фэнтези', value: 'fentezi' },
    ],
    countries: [
        { text: 'Русские', value: 'ru' },
        { text: 'Зарубежные', value: 'foreign' },
        { text: 'Советское кино', value: 'su' }
    ],
    years: [2024, 2023, 2022, 2021],
    new: [
        'Подборки',
        'Иви Рейтинг',
        'Трейлеры',
        'Что посмотреть',
        'Выбор Иви',
        'Новинки подписк'
    ]
}

const serialList = {
    id:2,
    type: 'series',
    genre: [
        { text: 'Боевики', value: 'boeviki' },
        { text: 'Военные', value: 'voennye' },
        { text: 'Детективы', value: 'detective' },
        { text: 'Дорамы', value: 'doramy' },
        { text: 'Драмы', value: 'drama' },
        { text: 'Исторические', value: 'istoricheskie' },
        { text: 'Комедии', value: 'comedy' },
        { text: 'Криминальные', value: 'crime' },
        { text: 'Медицинские', value: 'medicine' },
        { text: 'Мелодрамы', value: 'melodramy' },
        { text: 'Мистические', value: 'misticheskie' },
        { text: 'Триллеры', value: 'thriller' },
        { text: 'Турецкие', value: 'tr' },
        { text: 'Фантастика', value: 'fantastika' },
        { text: 'Фэнтези', value: 'fentezi' },
    ],
    countries: [
        { text: 'Русские', value: 'ru' },
        { text: 'Зарубежные', value: 'foreign' },
        { text: 'Корейские', value: 'kr' },
        { text: 'Турецкие', value: 'tr' }],
    years: [2024, 2023, 2022, 2021],
    new: ['Иви Рейтинг', 'Сериалы в HD', 'Бесплатные сериалы']
}

const animationList = {
    id:3,
    type: 'animation',
    genre: [
        { text: 'Аниме', value: 'anime' },
        { text: 'Для взрослых', value: 'vzroslye' },
        { text: 'Для всей семьи', value: 'dlya_vsej_semi' },
        { text: 'Для детей', value: 'detskie' },
        { text: 'Комедии', value: 'comedy' },
        { text: 'Полнометражные', value: 'polnometrazhnye' },
        { text: 'Приключения', value: 'adventure' },
        { text: 'Развевающие', value: 'razvivayuschie' },
        { text: 'Сериалы', value: 'serialy' },
        { text: 'Фэнтези', value: 'fantasy' },
    ],
    countries: [
        { text: 'Советские', value: 'su' },
        { text: 'Русские', value: 'ru' },
        { text: 'Американские', value: 'us' },
        { text: 'Зарубежные', value: 'foreign' },
    ],
    years: [2024, 2023, 2022, 2021, 2020],
    new: ['Мультики в HD']
}

const Header = () => {
    const { id } = useParams()
    const { data: genre, isError: genreError, isLoading: genreLoading } = useQuery({ queryKey: ['genre'], queryFn: getGenre })
    const { setGenre } = useStore()
    useEffect(() => {
        setGenre(genre)
    }, [id])
    const [open, setOpen] = useState('')
    let currentTabComponent
    

    switch (open) {
        case '1':
            currentTabComponent = <CollapseHeader key={movieList.id} setOpen={setOpen} genres={genre} lists={movieList} />;
            break;
        case '2':
            currentTabComponent = <CollapseHeader key={serialList.id} setOpen={setOpen} genres={genre} lists={serialList} />;
            break;
        case '3':
            currentTabComponent = <CollapseHeader key={animationList.id} setOpen={setOpen} genres={genre} lists={animationList} />;
            break;
        case '4':
            currentTabComponent = <CollapseHeader key={4} setOpen={setOpen} />;
            break;
        default:
            currentTabComponent = '';
    }

    return (
        <div className="header absolute w-full top-1 mx-auto z-20" >
            <div className={`${open ? 'bg-gray-800' : ''} container rounded-lg px-3 transition duration-600 delay-600`} >
                <div className='flex justify-between py-2' >
                    <nav className='flex items-center'>
                        <div className='w-16 h-12 mr-4'>
                            <img src="https://solea-parent.dfs.ivi.ru/picture/f30745,ffffff/reposition_iviLogoPlateRounded.svg" alt="ivi" className='w-full h-full' />
                        </div>
                        <NavLink to={'/'} className='text-gray-400 font-bold mr-4 hover:text-white' onMouseEnter={() => setOpen('')}>Мой Иви</NavLink>
                        <NavLink to={'/new'} className='text-gray-400 font-bold mr-4 hover:text-white' onMouseEnter={() => setOpen('')}>Что нового</NavLink>
                        <NavLink to={'/movie'} className='text-gray-400 font-bold mr-4 hover:text-white' onMouseEnter={() => setOpen('1')}>Фильмы</NavLink>
                        <NavLink to={'/series'} className='text-gray-400 font-bold mr-4 hover:text-white' onMouseEnter={() => setOpen('2')}>Сериалы</NavLink>
                        <NavLink to={'/animation'} className='text-gray-400 font-bold mr-4 hover:text-white' onMouseEnter={() => setOpen('3')}>Мультфильмы</NavLink>
                    </nav>

                    <div className='flex items-center'>
                        <button className='flex items-center text-gray-400 py-1 pl-1 pr-3 hover:text-white'>
                            <span className='p-2 mr-2 '>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width='16' height='16' className='fill-current'>
                                    <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
                                </svg>
                            </span>
                            <p className='text-current text-sm font-medium'>Поиск</p>
                        </button>
                        <button className='p-2 mr-2 ml-2 text-gray-400 rounded-md hover:text-white' onMouseEnter={() => setOpen('4')}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width='16' height='16' className='fill-current' >
                                <path d="M224 0c-17.7 0-32 14.3-32 32V51.2C119 66 64 130.6 64 208v25.4c0 45.4-15.5 89.5-43.8 124.9L5.3 377c-5.8 7.2-6.9 17.1-2.9 25.4S14.8 416 24 416H424c9.2 0 17.6-5.3 21.6-13.6s2.9-18.2-2.9-25.4l-14.9-18.6C399.5 322.9 384 278.8 384 233.4V208c0-77.4-55-142-128-156.8V32c0-17.7-14.3-32-32-32zm0 96c61.9 0 112 50.1 112 112v25.4c0 47.9 13.9 94.6 39.7 134.6H72.3C98.1 328 112 281.3 112 233.4V208c0-61.9 50.1-112 112-112zm64 352H224 160c0 17 6.7 33.3 18.7 45.3s28.3 18.7 45.3 18.7s33.3-6.7 45.3-18.7s18.7-28.3 18.7-45.3z" />
                            </svg>
                        </button>
                        <button className='flex items-center text-gray-400 py-1 pl-1 pr-3 bg-gray-800 rounded-xl hover:text-white'>
                            <span className='p-2 mr-2 bg-gray-600 rounded-md'>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width='16' height='16' className='fill-current'>
                                    <path d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464H398.7c-8.9-63.3-63.3-112-129-112H178.3c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304h91.4C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7H29.7C13.3 512 0 498.7 0 482.3z" />
                                </svg>
                            </span>
                            <p className='text-current text-sm font-medium'>Войти</p>
                        </button>
                    </div>
                </div>

                {currentTabComponent}


            </div>




        </div>
    )
}

export default Header