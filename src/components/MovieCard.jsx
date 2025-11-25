


export default function MovieCard({movie}){
const handleclick=()=>{
alert('clickeed')
}

 return (
  <div className="movie-card">
<div className="movie-poster">
 {/* <img src={movie.url} alt={movie.title} /> */}
<div className="movie-overlay">
 <button className="favourite-btn" onClick={handleclick}></button>
</div>
</div>
  </div>
 )
}