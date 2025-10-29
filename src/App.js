import axios from "axios";
import { useEffect, useState } from "react";
import Layout from "./Layout/Layout";
import View from "./components/View/View";
import RoutesViews from "./routes/RoutesViews";

const App = () => {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMWI3MmYzZmE4N2Y2YmQ3OGVmYTg3YWMxZGNmN2Y0MSIsInN1YiI6IjY1Y2IxY2VmNWJlMDBlMDE2M2FjNmY1ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.E6glbEbDSNXddw0N0izxsd0IGWAq56Sj-hMeQYVwTyQ'
    }
  };
  // image envoirment small https://image.tmdb.org/t/p/w500 
  // image envoirment medium https://image.tmdb.org/t/p/original
  
  // logo https://image.tmdb.org/t/p/original/wwemzKWzjKYJFfCeiB57q3r4Bcm.svg  https://api.themoviedb.org/3/genre/movie/list?language=en
  const [topRate, setTopRate] = useState([])
  useEffect(() => {
    const getData = async () => {
      const res  = await axios(`https://api.themoviedb.org/3/discover/movie?language=en-US&page=1&with_genres=28`, options)
      setTopRate(res.data)
    }
    getData()
  }, []) 

  // console.log(topRate);
  // https://api.themoviedb.org/3/movie/634492 https://api.themoviedb.org/3/movie/changes?language=ru-US&page=1
  // https://api.themoviedb.org/3/movie/634492/keywords
  // recomendations
  // https://api.themoviedb.org/3/movie/634492/recommendations
  // /account_states
  // translations
  // https://api.themoviedb.org/3/movie/634492/translations

  // videos
  // https://api.themoviedb.org/3/movie/634492/videos
  return (
    <div>
      <RoutesViews/>
    </div>
  );
}

export default App;
