import React from 'react'

const DetailImages = ({ images }) => {
    return (
        <div className='mt-20'>
            <p className="text-white text-2xl font-bold">Кадры из фильма</p>

            <div className='flex overflow-hidden w-full'>
                {
                    images.map((i) => (
                        <div className='rounded-xl mr-5 mt-10'
                            style={{
                                width: '12.3%',
                                minWidth: '153px',
                                paddingTop: '12.3%',
                                backgroundImage: `url('https://image.tmdb.org/t/p/w500${i.file_path}')`,
                                backgroundPosition: 'center',
                                backgroundSize: 'cover',
                                backgroundRepeat: 'no-repeat'
                            }}>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default DetailImages