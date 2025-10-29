import React from 'react'

const DetailInfoLoader = () => {
  return (
    <div className="info w-2/6  ">
                    <p className='text-white text-center text-5xl font-bold bg-gray-500 h-52'></p>
                    <p className='text-white text-center text-5xl font-bold bg-gray-500 h-52'></p>
                    <div className='mt-5 flex justify-center items-center'>
                        <p className='text-white text-sm bg-gray-500 h-10 w-5'></p>
                        <p className='text-white text-sm mx-2 bg-gray-500 h-10 w-5'></p>
                        <p className='text-white text-sm bg-gray-500 h-10 w-5'></p>
                    </div>
                    <div className='mt-1 flex justify-center items-center'>
                        <p className="text-white text-sm">США</p>
                        {
                            detail.genres && detail.genres.map((i) => (
                                <p className="text-white text-sm ml-2 capitalize">{i.name}</p>

                            ))
                        }
                    </div>

                    <div className='mt-1 flex justify-center items-center'>
                        <p className='text-white font-bold'>FullHD</p>
                        <p className='text-white uppercase text-sm mx-2'>РУС</p>
                        <p className='text-white uppercase text-sm'>РУС</p>
                    </div>
                    <div className='mt-4 flex overflow-hidden gap-3'>
                        <div className='flex flex-col items-center'>
                            <div className="w-14 h-14 bg-gray-600 rounded-lg p-1.5">
                                <div className='h-full bg-lime-600 rounded text-center py-2 font-bold text-white text-lg'>{raiting}</div>
                            </div>
                            <p className='text-white text-center text-xs'>Рейтинг Иви</p>
                        </div>
                        {
                            !acterLoading && acters.map((i) => (
                                <div className='flex flex-col items-center'>
                                    <div className="w-14 h-14 bg-gray-600 rounded-lg p-1.5">
                                        <img className='w-full h-full object-cover rounded' src={`https://image.tmdb.org/t/p/w500${i.profile_path}`} alt={i.name} />
                                    </div>
                                    <p className='text-white text-center text-xs'>{i.name}</p>
                                </div>
                            ))
                        }
                    </div>
                    <div className='my-5 flex items-center justify-between'>
                        <img src="https://solea-parent.dfs.ivi.ru/picture/ffffff,ffffff/laurelBranchLeft.svg" alt="" />
                        <div className='w-full flex justify-center gap-10'>
                            {
                                detail.production_companies && detail?.production_companies.map((i) => (
                                    i.logo_path && <div className='w-12 h-12 bg-white p-2 rounded-full'>
                                        <div className='w-full h-full'>
                                            <img src={`https://image.tmdb.org/t/p/w500${i.logo_path}`} alt={i.name} className='w-full h-full object-contain' />
                                        </div>
                                    </div>
                                ))
                            }

                        </div>
                        <img src="https://solea-parent.dfs.ivi.ru/picture/ffffff,ffffff/laurelBranchRight.svg" alt="" />
                    </div>
                    <div className='flex justify-between'>
                        <button className='w-3/4 text-sm font-bold bg-gray-600 py-1.5 rounded-lg text-white'>трейлер</button>
                        <button className='bg-gray-600 p-1.5 rounded-lg text-white'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width='20' height='15' fill='white'>
                                <path d="M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z" />
                            </svg>
                        </button>
                        <button className='bg-gray-600 p-1.5 rounded-lg text-white'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width='20' height='15' fill='white'>
                                <path d="M307 34.8c-11.5 5.1-19 16.6-19 29.2v64H176C78.8 128 0 206.8 0 304C0 417.3 81.5 467.9 100.2 478.1c2.5 1.4 5.3 1.9 8.1 1.9c10.9 0 19.7-8.9 19.7-19.7c0-7.5-4.3-14.4-9.8-19.5C108.8 431.9 96 414.4 96 384c0-53 43-96 96-96h96v64c0 12.6 7.4 24.1 19 29.2s25 3 34.4-5.4l160-144c6.7-6.1 10.6-14.7 10.6-23.8s-3.8-17.7-10.6-23.8l-160-144c-9.4-8.5-22.9-10.6-34.4-5.4z" />
                            </svg>
                        </button>
                    </div>
                    <button className='my-4 text-sm font-bold w-full bg-gray-600 p-1.5 rounded-lg text-white'>
                        Бесплатные фильмы
                    </button>
                    <p className="text-white text-sm font-medium">
                        {detail.overview}
                    </p>

                    <div>
                        <div className='flex imtes-center bg-gray-600 p-2 rounded-lg gap-3 mt-5'>
                            <div className='w-16 h-16 bg-lime-500 rounded-lg text-2xl text-white font-bold p-3'>{raiting}</div>
                            <div className='flex flex-col justify-center'>
                                <p className='text-white text-sm'>Рейтинг Иви</p>
                                <p className='text-white text-sm'>Интересный сюжет</p>
                                <p className='text-white text-sm'>{`${detail.vote_count} оценок`}</p>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
  )
}

export default DetailInfoLoader