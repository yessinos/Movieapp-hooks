import React, { createContext, useState } from 'react'
import Navigation from './components/Navigation'
import MovieList from './components/MovieList'
import FilterMovies from './components/FilterMovies'
import { moviesData } from "./Data";
import AddMovie from './components/AddMovie';

export const YearContext = createContext();

const App = () => {
  // console.log(moviesData)
  // declare state to store movies data
  const [movies, setMovies] = useState(moviesData);

  // desclare state to store filter title and rate
  const [filterTitle, setFilterTitle] = useState("")
  const [filterRate, setFilterRate] = useState(0)

  const resetFilter = () => {
    setFilterTitle("")
    setFilterRate(0)
  }

  // usecontext could be used here to avoid prop drilling but for simplicity we will use props
  const year = 2026

  const addNewMovie = (newMovie) => {
    setMovies([newMovie, ...movies])
  }
  return (
    <YearContext.Provider value={year}>
      <Navigation setFilterTitle={setFilterTitle} />
      <AddMovie addNewMovie={addNewMovie} />
      <FilterMovies
        filterTitle={filterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
        setFilterTitle={setFilterTitle}
        resetFilter={resetFilter}
      />
      <MovieList
        filterRate={filterRate}
        filterTitle={filterTitle}
        movies={movies}
      />
    </YearContext.Provider>
  );
}

export default App