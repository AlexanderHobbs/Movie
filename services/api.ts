export const TMDB_CONFIG = {

    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'applications/json',
        Authorization: 'Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}'
    }
}

export const fetchMovies = async({query}: {query: string}) => {
    const endpoint = query 

    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers,
    });

    if(!response.ok){
        //@ts-ignore
        throw new Error('Failed to fetch movies', response.statusText);
    }

    const data = await response.json();

    return data.results;
}

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNTIwMWMwYzY4YTI3ZDc0MThjN2JmYzNmMTQ2MTcwNCIsIm5iZiI6MTc1NTE5MTk3MS4xMTAwMDAxLCJzdWIiOiI2ODllMWFhMzg2YzMyY2RmYTI4ZWMxOGEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.T0en1Zj9mmfptJasYApfA6JnY4rBPySvFevhH9eFjus'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));