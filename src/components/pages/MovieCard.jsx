
import "../../css/MovieCard.css";
export default function MovieCard({movie}){
const handleclick=()=>{
alert('clickeed')
}

 return (
  <div className="movie-card">
 
   <div className="movie-poster">
<img src={movie.url} alt={movie.title} />
<div className="movie-overlay">
 <button className="favourite-btn" onClick={()=>(handleclick(movie.id))}>
      ♥
 </button>
</div>
   <div className="movie-info">
    <h3>{movie.title}</h3>
    <p>{movie.release_date}</p>

   </div>

  </div>)

  </div>
 )
}