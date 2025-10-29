import axios from "axios";

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMWI3MmYzZmE4N2Y2YmQ3OGVmYTg3YWMxZGNmN2Y0MSIsInN1YiI6IjY1Y2IxY2VmNWJlMDBlMDE2M2FjNmY1ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.E6glbEbDSNXddw0N0izxsd0IGWAq56Sj-hMeQYVwTyQ'
    }
};
const envoirment = 'https://api.themoviedb.org/3'
const lang = '?language=ru-US'



export const getGenre = async () => {
    const { data } = await axios(`${envoirment}/genre/movie/list${lang}`, options)
    if (!data) {
        throw new Error('Network response was not ok');
    }
    return data.genres;
}



export const getPlayNow = async () => {
    const { data } = await axios(`${envoirment}/movie/now_playing${lang}`, options)
    if (!data) {
        throw new Error('Network response was not ok');
    }
    return data.results
}

export const getDetailsFilm = (id, payload) => {
    console.log(payload);
    return axios(`${envoirment}/movie/${id}${payload}${payload === '/images' || payload === '/videos'? '': lang}`, options)
 }

export const getAiringToday = async () => {
    const { data } = await axios(`${envoirment}/tv/airing_today${lang}`, options)
    if (!data) {
        throw new Error('Network response was not ok');
    }
    return data.results
}


export const getMovieByGenre = async (id) => {
    const { data } = await axios(`${envoirment}/discover/movie${lang}&page=1&with_genres=${id}`, options)
    if (!data) {
        throw new Error('Network response was not ok');
    }
    return data.results
}