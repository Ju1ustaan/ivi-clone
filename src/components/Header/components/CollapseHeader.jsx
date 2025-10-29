import React from 'react'
import CategoriesList from './CategoriesLists'

const CollapseHeader = ({ setOpen, lists, genres }) => {
    return (
        <div onMouseLeave={() => setOpen('')} className='relative h-80 border-t border-gray-500 z-20'>
            {
                lists ? <CategoriesList lists={lists} genres={genres}/> : null
            }
        </div>
    )
}

export default CollapseHeader