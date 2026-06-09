import React from 'react'
import { useDispatch } from 'react-redux'
import { setSelectedMovie } from '../reducers/selectedMovieReducer'

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch()

  const handleClick = () => dispatch(setSelectedMovie(movie))

  return (
    <article onClick={handleClick} className="movie-card">
      <div className="card-img-container">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="card-img"
        />
        {movie.vote_average && (
          <div className="card-rating">
            ★ {movie.vote_average.toFixed(1)}
          </div>
        )}
      </div>
      <div className="card-content">
        <h3>{movie.title}</h3>
        <p>{movie.overview || 'No description available.'}</p>
      </div>
    </article>
  )
}
export default MovieCard
