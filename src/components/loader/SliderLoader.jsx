import React from 'react'

const SliderLoader = () => {
    return (
        <div className='mt-6 px-3 py-4  rounded-2xl'>
            <div className='mb-6 w-4/12 h-8 bg-gray-500 overflow-hidden rounded-2xl'>
                <div className='skeleton-loader'></div>
            </div>


            <div className='flex gap-4 h-52 w-full'>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
                <div className='bg-gray-500 h-15 overflow-hidden rounded-2xl' style={{ width: '13%' }}>
                    <div className='skeleton-loader'></div>
                </div>
            </div>
        </div>
    )
}

export default SliderLoader