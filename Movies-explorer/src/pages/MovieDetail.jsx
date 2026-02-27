import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetail(){

const { id } = useParams();

const [movie,setMovie] = useState(null);
const [loading,setLoading] = useState(true);

const API="https://www.omdbapi.com/?apikey=4938a96&i=";

useEffect(()=>{

const fetchMovie = async ()=>{

 try{

 const res = await fetch(API + id);

 const data = await res.json();

 setMovie(data);

 }catch(error){

 console.log("Error :",error);

 }

 setLoading(false);

};

fetchMovie();

},[id]);

if(loading) return <h2>Loading...</h2>;

if(!movie) return <h2>No Movie Found</h2>;

return(

<div>

<h1>{movie.Title}</h1>

<img
src={movie.Poster !== "N/A" ? movie.Poster : ""}
width="200"
/>

<p>{movie.Plot}</p>

<p>Actors : {movie.Actors}</p>

<p>IMDB Rating : {movie.imdbRating}</p>

</div>

);

}

export default MovieDetail;