import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";

function MovieDetail(){

const {id}=useParams();

const [movie,setMovie]=useState({});

const API=" http://www.omdbapi.com/?i=tt3896198&apikey=4938a96 ";

useEffect(()=>{

fetch(API+id)
.then(res=>res.json())
.then(data=>setMovie(data));

},[id]);

return(

<div>

<h1>{movie.Title}</h1>

<img src={movie.Poster} width="200"/>

<p>{movie.Plot}</p>

<p>Actors : {movie.Actors}</p>

<p>IMDB Rating : {movie.imdbRating}</p>

</div>

);

}

export default MovieDetail;