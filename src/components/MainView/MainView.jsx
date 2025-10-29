import React, { useEffect, useState } from 'react'
import MainSlider from './MainSlider'
import SliderList from '../SliderList';
import { getPlayNow, getGenre, getAiringToday } from '../../actions/action';
import { useQuery } from '@tanstack/react-query';
import SliderLoader from '../loader/SliderLoader';
import useStore from '../../store/store';

const imageUrls = [ // картины для карусели, в дальнейшем надо придумать как с ними быть
    "https://www.film.ru/sites/default/files/styles/epsa_1024x450/public/36994635-1033578.jpg",
    "https://cdnn21.img.ria.ru/images/07e5/0c/1c/1765893080_0:0:1440:810_1920x0_80_0_0_82b6d6274affbf6137ea4272fb1121cf.jpg",
    "https://avatars.mds.yandex.net/get-kinopoisk-post-img/1101693/26100c5b49f851337109a5f792436a29/960x540",
    "https://kakoyfilmposmotret.ru/uploads/posts/2020-12/1608470709_alita-tumb.jpg",
    "https://kinosvami.ru/wp-content/uploads/2021/08/qq17-2-1024x578.jpg",
    "https://avatars.dzeninfra.ru/get-zen_doc/96506/pub_64df1602d9846708a171c30f_64df1609ac0ff95f32c6bee5/scale_1200"
];






const MainView = () => {
    const [series, setSeries] = useState([])

    const { data: playNow, isError: playNowError, isLoading: playNowLoading } = useQuery({ queryKey: ['playNow'], queryFn: getPlayNow })
    const { data: genre, isError: genreError, isLoading: genreLoading } = useQuery({ queryKey: ['genre'], queryFn: getGenre })
    const { data: airingToday, isError: AiringTodayError, isLoading: airingTodayLoading } = useQuery({
        queryKey: ['airingToday'],
        queryFn: () => getAiringToday()
    })
    const [open, setOpen] = useState(false)
    useEffect(() => {
        airingToday && setSeries(airingToday)
    }, [airingToday, genre])




    const imageUrl = playNow? playNow.map((i) => i.backdrop_path): []


    return (
        <div>
            <MainSlider images={imageUrl} />
            <div className='flex justify-between px-3 mt-5 gap-5'>
                <button className='bg-gray-800 hover:bg-gray-700 rounded-2xl font-medium py-3 text-white w-3/5 flex justify-center items-center'>
                    <img src="https://solea-parent.dfs.ivi.ru/picture/ffffff,ffffff/lightning.svg" alt="" />
                    <p className='ml-2'>30 дней бесплатной подписки</p>
                </button>
                <button className='bg-gray-900 hover:bg-gray-800 rounded-2xl font-medium py-3 text-white w-3/5 flex justify-center items-center'>
                    <img src="https://solea-parent.dfs.ivi.ru/picture/ffffff,ffffff/gift.svg" alt="" />
                    <p className='ml-2'>Активировать сертификат</p>
                </button>
            </div>
            {
                playNowLoading ? <SliderLoader /> : <SliderList newList={playNow} title={'Фильмы-новинки'} genre={genre} />
            }
            <p className='text-white text-xl font-bold mt-10 px-3'>Онлайн-кинотеатр ivi.ru: фильмы в хорошем качестве всегда приносят настоящее удовольствие</p>
            <div className='px-3'>
                <div className={`${!open ? 'h-14' : ''} overflow-hidden`}>


                    <p className="mt-2 text-gray-500 font-medium w-10/12 ">
                        Случалось ли вам отказаться от просмотра интересного фильма из-за того, что его показывали в неудобное время? Приходилось ли искать в сети интернет, где смотреть фильмы онлайн? А спорить с домашними из-за выбора кино для просмотра по ТВ? /n Все эти проблемы остались в прошлом! Откройте для себя фильмы онлайн в HD-качестве с кинотеатром ivi.ru. Мы не просто освобождаем вас от необходимости идти в кинотеатр или изучать программу телепередач – у посетителей нашего ресурса гораздо больше возможностей. /n Онлайн-кинотеатр ivi.ru – это самая большая коллекция отечественных и зарубежных фильмов в рунете. Наша видеотека насчитывает более 30 тысяч фильмов и видеороликов, доступных для просмотра онлайн, и постоянно пополняется. /n Онлайн-кинотеатр ivi.ru – это: /n первый видеосервис в России, который позволяет смотреть фильмы онлайн в хорошем качестве; /n возможность отложить просмотр фильма на время или начать смотреть кино онлайн с любого момента; /n удобный поиск фильмов: по названию, году выпуска, стране производства или жанру; /n фильмы в онлайне, для просмотра которых не требуется устанавливать видеоплееры или искать кодеки; /n никаких смс и торрентов – смотрите онлайн фильмы хорошего качества без регистрации и без смс. /n Регулярно мы добавляем на сайт самые свежие комедии, лучшие фильмы-приключения, боевики, фильмы ужасов, триллеры и исторические драмы. /n Откройте для себя возможность смотреть фильмы онлайн в отличном качестве без регистрации и смс с кинотеатром ivi.ru! /n Убедитесь в том, что смотреть онлайн – просто и удобно!
                    </p>

                </div>
                <button className='text-white font-medium' onClick={() => setOpen(!open)}>{open ? 'Свернуть' : 'Развернуть'}</button>
            </div>

            {
                airingTodayLoading?  <SliderLoader/>:  <SliderList newList={series} title={'Сериалы'} genre={genre} />
            }
        </div>
    )
}

export default MainView