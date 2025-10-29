import React from 'react'

const DetailActers = ({ acters }) => {
    return (
        <div className='px-3 mt-20'>
            <p className="text-white text-2xl font-bold">Актеры и создатели</p>
            <div className='flex justify-between mt-6 overflow-hidden'>
                {
                    acters.map((i) => (
                        <div className='mr-10'>
                            <div className='h-20 w-20 rounded-full overflow-hidden'>
                                <img className='w-full h-full object-cover' src={`https://image.tmdb.org/t/p/w500${i.profile_path}`} alt={acters.name} />
                            </div>
                            <p className='text-white text-xs font-medium my-1'>{i.name}</p>
                            <p className='text-gray-400 text-xs'>{i.known_for_department}</p>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default DetailActers