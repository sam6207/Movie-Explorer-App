import { useState } from "react";
import MovieCard from "../components/MovieCard";

function Home(){

const [search,setSearch]=useState("");

const [movies,setMovies]=useState([]);

const API="https://www.omdbapi.com/?apikey=4938a96&s=";

const searchMovie = async ()=>{

if(!search) return;

try{

const res= await fetch(API + search);

const data= await res.json();

setMovies(data.Search || []);

}catch(err){

console.log(err);

}

};

return(

<div>

<h1>Movie Explorer</h1>

<input
placeholder="Search Movie"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<button onClick={searchMovie}>
Search
</button>

<div>

{movies.map((movie)=>(

<MovieCard
key={movie.imdbID}
movie={movie}
/>

))}

</div>

</div>

);

}

export default Home;