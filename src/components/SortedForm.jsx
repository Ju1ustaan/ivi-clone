import React from 'react'

const SortedForm = () => {
  return (
    <div className='text-white bg-gray-800 rounded-xl p-5'>
        <div className='flex justify-between'>
            <select className='px-3 py-4 rounded bg-gray-700' placeholder='Жанры'  name="genre" id="genre" style={{width: '18.6%'}}>
                <option value="Жанры">Жарны</option>
            </select>

            <select className='px-3 py-4 rounded bg-gray-700' aria-placeholder='Поджанры'  name="subgenre" id="subgenre" style={{width: '18.6%'}}>
            <option value="Жанры">Поджанры</option>
            </select>

            <select className='px-3 py-4 rounded bg-gray-700' aria-placeholder='Страны'  name="countries" id="countries" style={{width: '18.6%'}}>
            <option value="Жанры">Страны</option>
            </select>

            <select className='px-3 py-4 rounded bg-gray-700' aria-placeholder='Годы'  name="years" id="years" style={{width: '18.6%'}}>
            <option value="Жанры">Годы</option>
            </select>

            <select className='px-3 py-4 rounded bg-gray-700' aria-placeholder='Рейтинг Иви'  name="raiting" id="raiting" style={{width: '18.6%'}}>
            <option value="Жанры">Рейтинг Иви</option>
            </select>
        </div>
    </div>
  )
}

export default SortedForm