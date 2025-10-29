import React, { useEffect, useState } from 'react';



const MainSlider = ({ images }) => {
    
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [ animation, setAnimation ] = useState(false)
    const [ animationNext, setAnimationNext ] = useState(false)


    const nextSlide = () => {
        setAnimationNext(true)
        setTimeout(() => {
            setCurrentImageIndex((prevIndex) => {
                if(prevIndex === images.length - 1){
                    return 0
                } else {
                    return prevIndex + 1
                } 
            });
            setAnimationNext(false)
        }, 300)
    };
    const prevSlide = () => {
        setAnimation(true)

        setTimeout(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
            setAnimation(false)
        }, 300)
    };

    // useEffect(() => {
    //     setInterval(() => {
    //         nextSlide()
    //     }, 5000)
    // }, [])



    return (
        <div className="relative">
            <div className="flex justify-between " style={{ height: '370px' }}>
                <img 
                src={`https://image.tmdb.org/t/p/original${images[currentImageIndex - 1]}`} 
                alt="carousel" 
                className={`transition-opacity opacity-25 object-cover absolute rounded-3xl 
                ${animation ? 'animate-[slideLeft_300ms_ease-in-out]': ''} 
                ${animationNext ? 'animate-[slideRigth_300ms_ease-in-out]': ''}`}  
                style={{ 
                    zIndex: -1,
                    left: '-101%', 
                    maxWidth: '1216px', 
                    height: '370px', 
                    width: '100%' }} />
                <img 
                src={`https://image.tmdb.org/t/p/original${images[currentImageIndex]}`} 
                alt="carousel" 
                className={`transition-opacity mx-auto object-cover rounded-3xl px-3
                ${animation ? 'animate-[slideLeft_300ms_ease-in-out]': ''} 
                ${animationNext ? 'animate-[slideRigth_300ms_ease-in-out]': ''} ${animation || animationNext ? 'opacity-25': ''}`} 
                style={{ 
                    zIndex: 0,
                    maxWidth: '1216px', 
                    width: '100%' }} />
                <img 
                src={`https://image.tmdb.org/t/p/original${images[currentImageIndex + 1]}`} 
                alt="carousel"
                className={`transition-opacity opacity-25 object-cover absolute rounded-3xl
                ${animation ? 'animate-[slideLeft_300ms_ease-in-out]': ''} 
                ${animationNext ? 'animate-[slideRigth_300ms_ease-in-out]': ''}
                `}  
                style={{ 
                    zIndex: -1,
                    right: '-101%', 
                    maxWidth: '1216px', 
                    height: '370px', 
                    width: '100%' }} />
            </div>
            <button 
            className="absolute top-1/2 transform -translate-y-1/2 -left-6 px-2" 
            onClick={prevSlide}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width='15' height='50' className='fill-gray-400'>
                    <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>
            </button>
            <button 
            className="absolute top-1/2 transform -translate-y-1/2 -right-6 px-2 " 
            onClick={() => nextSlide()}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width='15' height='50' className='fill-gray-400'>
                    <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>
            </button>
        </div>
    );
}; export default MainSlider;
