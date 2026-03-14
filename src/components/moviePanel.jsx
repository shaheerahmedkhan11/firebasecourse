import { useState } from "react"
import { auth } from "../config/firebase-config.js"
import { addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore"

export default function MoviePanel({ movies, moviesCollectionRef }) {
    const [newMovieTitle, setNewMovieTitle] = useState("")
    const [newMovieReleaseDate, setNewMovieReleaseDate] = useState("")
    const [newMovieReceivedAnOscar, setNewMovieReceivedAnOscar] = useState(false)

    // Update Movie States
    const [updateMovieId, setUpdateMovieId] = useState(null)
    const [updateMovieTitle, setUpdateMovieTitle] = useState("")
    const [updateMovieReleaseDate, setUpdateMovieReleaseDate] = useState("")
    const [updateMovieReceivedAnOscar, setUpdateMovieReceivedAnOscar] = useState(false)

    const handleMovieSubmit = async (e) => {
        
        e.preventDefault()

        try {
            await addDoc(moviesCollectionRef, {
                title: newMovieTitle,
                releaseDate: newMovieReleaseDate,
                receivedAnOscar: newMovieReceivedAnOscar,
                userId: auth?.currentUser?.uid
            })

            setNewMovieTitle("")
            setNewMovieReleaseDate("")
            setNewMovieReceivedAnOscar(false)
        } catch (error) {
            console.error(error)
        }
    }

    const handleMovieDelete = async (id) => {
        try {
            await deleteDoc(doc(moviesCollectionRef, id))
        } catch (err) {
            console.error(err)
        }
    }

    const handleMovieUpdate = async (e) => {
        e.preventDefault()
        if (!updateMovieId) return
        try {
            await updateDoc(doc(moviesCollectionRef, updateMovieId), {
                title: updateMovieTitle,
                releaseDate: updateMovieReleaseDate,
                receivedAnOscar: updateMovieReceivedAnOscar
            })
        } catch (err) {
            console.error(err)
        } finally {
            setUpdateMovieId(null)
            setUpdateMovieTitle("")
            setUpdateMovieReleaseDate("")
            setUpdateMovieReceivedAnOscar(false)
        }
    }

    return (
        <div className="w-full pb-16">
            <div className="w-full">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                        <span className="text-4xl">🎬</span> Your Collection
                    </h2>
                    <div className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-md shadow-inner">
                        <span className="text-indigo-400 font-bold">{movies.length}</span> Movies Tracked
                    </div>
                </div>

                {/* Two sections */}
                <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">

                    {/* MOVIE LIST */}
                    <div className="space-y-4">
                        {movies.length === 0 ? (
                            <div className="bg-white/5 border border-white/10 border-dashed rounded-2xl p-10 text-center text-gray-400">
                                No movies in your collection yet. Add one!
                            </div>
                        ) : movies.map((movie) => (
                            <div
                                key={movie.id}
                                className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 group flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                                        {movie.title}
                                    </h3>

                                    <div className="flex items-center gap-4 mt-2 text-sm">
                                        <span className="flex items-center gap-1.5 text-gray-400">
                                            <span className="text-indigo-400">📅</span> {movie.releaseDate || "Unknown date"}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-gray-400">
                                            <span className="text-yellow-500">🏆</span>{" "}
                                            <span className={movie.receivedAnOscar ? "text-emerald-400 font-medium" : "text-gray-500"}>
                                                {movie.receivedAnOscar ? "Oscar Winner" : "No Oscar"}
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <div className="flex gap-2 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => {
                                            setUpdateMovieId(movie.id)
                                            setUpdateMovieTitle(movie.title)
                                            setUpdateMovieReleaseDate(movie.releaseDate || "")
                                            setUpdateMovieReceivedAnOscar(movie.receivedAnOscar || false)
                                        }}
                                        className="px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500 text-indigo-400 hover:text-white rounded-lg text-sm font-medium border border-indigo-500/20 hover:border-indigo-500 transition-all"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleMovieDelete(movie.id)}
                                        className="px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg text-sm font-medium border border-red-500/20 hover:border-red-500 transition-all"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* FORMS */}
                    <div className="flex flex-col gap-6 lg:sticky lg:top-8">

                        {/* ADD MOVIE CARD */}
                        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] rounded-full pointer-events-none"></div>

                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10 text-white">
                                <span className="text-cyan-400">➕</span> Add Movie
                            </h2>

                            <form onSubmit={handleMovieSubmit} className="flex flex-col gap-4 relative z-10 w-full">
                                <input
                                    type="text"
                                    placeholder="Movie Title"
                                    value={newMovieTitle}
                                    onChange={(e) => setNewMovieTitle(e.target.value)}
                                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition placeholder-white/40 text-white"
                                />

                                <input
                                    type="text"
                                    placeholder="Release Year"
                                    value={newMovieReleaseDate}
                                    onChange={(e) => setNewMovieReleaseDate(e.target.value)}
                                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition placeholder-white/40 text-white"
                                />

                                <label className="flex items-center gap-3 text-sm text-gray-300 bg-black/20 p-3.5 rounded-xl border border-white/5 cursor-pointer hover:bg-black/40 transition">
                                    <input
                                        type="checkbox"
                                        checked={newMovieReceivedAnOscar}
                                        onChange={(e) => setNewMovieReceivedAnOscar(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-600 text-cyan-500 focus:ring-cyan-500 focus:ring-o bg-black"
                                    />
                                    Won an Oscar 🏆
                                </label>

                                <button
                                    type="submit"
                                    className="mt-2 text-center w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition active:scale-[0.98]"
                                >
                                    Add Movie
                                </button>
                            </form>
                        </div>

                        {/* UPDATE MOVIE CARD */}
                        <div className={`bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all duration-500 ${updateMovieId ? "opacity-100 translate-y-0" : "opacity-50 grayscale pointer-events-none"}`}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none"></div>

                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10 w-full justify-between text-white">
                                <div className="flex items-center gap-2">
                                    <span className="text-purple-400">✏️</span> Edit Movie
                                </div>
                                {updateMovieId && (
                                    <span className="text-[10px] uppercase tracking-widest bg-purple-500/20 text-purple-300 px-2 py-1 rounded-md">Editing</span>
                                )}
                            </h2>

                            <form onSubmit={handleMovieUpdate} className="flex flex-col gap-4 relative z-10 w-full">
                                <input
                                    type="text"
                                    placeholder="Movie Title"
                                    value={updateMovieTitle}
                                    onChange={(e) => setUpdateMovieTitle(e.target.value)}
                                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 outline-none transition placeholder-white/40 text-white"
                                    disabled={!updateMovieId}
                                />

                                <input
                                    type="text"
                                    placeholder="Release Year"
                                    value={updateMovieReleaseDate}
                                    onChange={(e) => setUpdateMovieReleaseDate(e.target.value)}
                                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 outline-none transition placeholder-white/40 text-white"
                                    disabled={!updateMovieId}
                                />

                                <label className="flex items-center gap-3 text-sm text-gray-300 bg-black/20 p-3.5 rounded-xl border border-white/5 cursor-pointer hover:bg-black/40 transition">
                                    <input
                                        type="checkbox"
                                        checked={updateMovieReceivedAnOscar}
                                        onChange={(e) => setUpdateMovieReceivedAnOscar(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-o bg-black"
                                        disabled={!updateMovieId}
                                    />
                                    Won an Oscar 🏆
                                </label>

                                <button
                                    type="submit"
                                    disabled={!updateMovieId}
                                    className="mt-2 text-center w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    Save Changes
                                </button>
                                {updateMovieId && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUpdateMovieId(null)
                                            setUpdateMovieTitle("")
                                            setUpdateMovieReleaseDate("")
                                            setUpdateMovieReceivedAnOscar(false)
                                        }}
                                        className="text-xs text-white/40 hover:text-white transition mt-1"
                                    >
                                        Cancel Edit
                                    </button>
                                )}
                            </form>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}