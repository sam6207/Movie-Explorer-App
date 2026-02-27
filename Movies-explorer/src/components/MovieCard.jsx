import { Link } from "react-router-dom";

function MovieCard({movie}){

return(

<div>

<img
src={movie.Poster !== "N/A" ? movie.Poster : ""}
width="150"
/>

<h3>{movie.Title}</h3>

<p>{movie.Year}</p>

<Link to={`/movie/${movie.imdbID}`}>
View Details
</Link>

</div>

);

}

export default MovieCard;