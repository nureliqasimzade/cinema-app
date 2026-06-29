function MovieCard(props) {
  return (
    <div className="movie-card">
      <img src={props.movie.img} alt={props.movie.name} />

      <h3>{props.movie.name}</h3>
      <p>Janr: {props.movie.genre}</p>
      <p>Rejissor: {props.movie.director}</p>
      <p>IMDB: {props.movie.imdb}</p>
      <p>Maliyyət: {props.movie.finance}</p>
      <p>{props.movie.description}</p>

      <a href={props.movie.link}>Ətraflı bax</a>
    </div>
  );
}

export default MovieCard;   