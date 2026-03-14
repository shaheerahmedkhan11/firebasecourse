import "./App.css";
import { useState, useEffect } from "react";
import Auth from "./components/auth.jsx";
import MoviePanel from "./components/MoviePanel.jsx";
import { db } from "./config/firebase-config.js";
import { getDocs, collection } from "firebase/firestore";

export default function App() {
  const [movieList, setMovieList] = useState([]);

  const moviesCollectionRef = collection(db, "movies");

  useEffect(() => {
    const getMovieList = async () => {
      try {
        const data = await getDocs(moviesCollectionRef);
        const filteredData = data.docs.map(doc => ({ ...doc.data(), id: doc.id }))
        setMovieList(filteredData);
        console.log(filteredData)
      } catch (err) {
        console.error(err);
      }
    };
    getMovieList();
  }, [moviesCollectionRef]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white p-6 md:p-12 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header and Auth Section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between pt-8">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                Movie
              </span>{" "}
              Vault
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Your personal cinematic universe. Curate, manage, and track your favorite movies, releases, and Oscar winners in one beautiful, cohesive dashboard.
            </p>
          </div>
          <div className="w-full max-w-md lg:w-[450px]">
            <Auth />
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Movie Panel */}
        <MoviePanel movies={movieList} moviesCollectionRef={moviesCollectionRef} />
      </div>
    </div>
  );
}
