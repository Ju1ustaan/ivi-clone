import React, { useState, useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'

const ExpandDesc = ({ overview }) => {
    const [open, setOpen] = useState(false)
    const [ descArr, setDescArr ] = useState([])
    const { id } = useParams()
    const location = useLocation()
    const params = location.pathname.split('/')[1]
    const genre = !id? params: id
    
    useEffect(() => {
        if (overview) {
            setDescArr(overview[genre].split('/n'))
        }
    }, [id])
    return (
        <div className='px-3'>
            {
                descArr && <div className={`${!open ? 'h-14' : ''} overflow-hidden`}>
                    {
                        genre && descArr.map((i, idx) => (

                            <p className={`${idx === 1 && !open? 'truncate': 'mt-2'} text-gray-500 font-medium w-10/12 `}>
                                {i}
                            </p>
                        ))
                    }
                </div>
            }
            <button className='text-white font-medium' onClick={() => setOpen(!open)}>{open ? 'Свернуть' : 'Развернуть'}</button>
        </div>
    )
}

export default ExpandDesc