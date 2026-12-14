
"use client";

import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FilterTabs from "./components/FilterTabs";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import AddMovie from "./components/AddMovie";
import Footer from "./components/Footer";

import { initialMovies } from "@/data/movies";

export default function Home() {

  const [movies, setMovies] = useState(initialMovies);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  // Add a movie
  function handleAdd(movie) {
    const newMovie = {
      ...movie,
      id: crypto.randomUUID(),
    };

    setMovies(prev => [newMovie, ...prev]);
  }

  // Update a movie
  function handleUpdate(id, changes) {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id
          ? { ...movie, ...changes }
          : movie
      )
    );
  }

  // Delete a movie
  function handleDelete(id) {
    setMovies(prev =>
      prev.filter(movie => movie.id !== id)
    );
  }

  // Filter movies by search and selected tab
  const filteredMovies = movies.filter(movie => {

    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTab =
      activeTab === "all"
        ? true
        : activeTab === "favourites"
          ? movie.is_favourite
          : movie.status === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <main className="mx-auto flex min-h-screen
                     max-w-7xl flex-col px-5 md:px-10">

      <Header />

      <Hero />

      <Stats movies={movies} />

      <section className="mt-10 flex-1">

        <div className="mb-5 flex items-center
                        justify-between">
          <h2 className="text-xl font-bold">
            My collection
          </h2>

          <span className="text-sm text-muted">
            {filteredMovies.length} films
          </span>
        </div>

        <FilterTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="my-5 flex flex-col
                        gap-3 sm:flex-row">

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <AddMovie onAdd={handleAdd} />

        </div>

        <MovieGrid
          movies={filteredMovies}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />

      </section>

      <Footer />

    </main>
  );
}

