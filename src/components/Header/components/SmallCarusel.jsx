import React from 'react'


const SmallCarusel = () => {
    return (
        <div className='max-h-full w-7/12 overflow-hidden relative rounded-lg shadow-inner flex items-end justify-center'>
            <div className='h-full w-full absolute t-0 l-0 shadow-[0_0_100px_60px_rgba(255,255,255,0.2)_inset] z-10'></div>
            <div className='flex absolute -top-16 w-full animate-[wiggle_60s_linear_infinite]'>
                <div className='w-3/5 absolute  bg-gray-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://assets-global.website-files.com/6009ec8cda7f305645c9d91b/6408f6e7b5811271dc883aa8_batman-min.png" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute left-40  bg-gray-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://marketplace.canva.com/EAFTl0ixW_k/1/0/1131w/canva-black-white-minimal-alone-movie-poster-YZ-0GJ13Nc8.jpg" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute -left-40  bg-gray-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://media.comicbook.com/2017/10/iron-man-movie-poster-marvel-cinematic-universe-1038878.jpg" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
            </div>
            <div className='flex absolute top-6 w-full animate-[wiggle_60s_linear_infinite_reverse]'>
                <div className='w-3/5 absolute  bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://www.washingtonpost.com/graphics/2019/entertainment/oscar-nominees-movie-poster-design/img/black-panther-web.jpg" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute left-40  bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTsBxSCkuc0rcJABdXUwL2rltlch_YhGbL2-wfXUWM9g&s" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute -left-40 bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://media.comicbook.com/2017/10/spider-man-homecoming-movie-poster-marvel-cinematic-universe-1038913.jpg" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
            </div>
            <div className='flex absolute top-28 w-full animate-[wiggle_60s_linear_infinite]'>
                <div className='w-3/5 absolute  bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://www.cinematerial.com/media/box-office/9362722.jpg" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute left-40  bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ2cCaPkE4Uv__zTInXTonEhIU77zJsVivbb1F9BJCOA&s" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
                <div className='w-3/5 absolute -left-40 bg-green-500 h-20 rounded-3xl overlfow-hidden'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyNJnO9FJYf8hhtQS8QZUd6cHENzOQ7LWjLaTyp6HF0w&s" className='w-full h-full object-cover rounded-3xl' alt="carousel image" />
                </div>
            </div>

            <div className='flex z-20 pb-5'>
                <div className='w-12 h-12 bg-red-500 rounded-xl'>
                    <img src="https://solea-parent.dfs.ivi.ru/picture/bypass/reposition_subscription_ivi.svg" alt="logo" />
                </div>
                <div className='ml-2'>
                <p className='text-xl text-white font-bold'>Подписка Иви</p>
                <p className='text-sm text-white'>От 1,87 $ за месяц</p>
                </div>
            </div>
        </div>
    )
}

export default SmallCarusel