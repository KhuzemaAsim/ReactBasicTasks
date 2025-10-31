import { useState } from "react";
import Movies from './Movie';

export default function MoviesList()
{
const [movies_array, setMovies]= useState([]); //movies is array to store movies 
// and setMovies is the function called when the state of this array is changed
const[newMovie,setNewMovie]=useState(""); //newMovie is the input typed into the "add movie" input
//and setNewMovie is the function called whenever a new Movie is added to the movies array
    
function AddMovie(){
 if (newMovie.trim() == "") 
    {
        return;
    }
 else  
    setMovies([...movies_array, { title: newMovie }]); // making deep copy + add new movie with title
    setNewMovie(""); // clear input
}
function EditMovie(index, newTitle){
 const updated = [...movies_array]; // making deep copy
    updated[index].title = newTitle;
    setMovies(updated);
}
function RemoveMovie(index){
const updated = [...movies_array];
    updated.splice(index, 1);
    setMovies(updated);
}
return(
     <div>
      <h1>Movie List</h1>

      <input
        type="text"
        placeholder="Enter movie title"
        value={newMovie}
        onChange={(e) => setNewMovie(e.target.value)}
      />
      <button onClick={AddMovie}>Add Movie</button>

      <ul>
        {movies_array.map((movie, index) => (
          <li key={index}>
            <Movies
              title={movie.title}
              onTitleChange={(newTitle) => EditMovie(index, newTitle)}
              onRemove={() => RemoveMovie(index)}
              edit={()=>EditMovie(index)}
            />
          </li>
        ))}
      </ul>
    </div>
)
}

