import { Bookmark, User, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

interface Genre {
    id: number;
    name: string;
}

export function HeroNavbar() {
    const [genres, setGenres] = useState<Genre[]>([]);
    const [selectedGenre, setSelectedGenre] = useState<string>("All");
    const [openGenre, setOpenGenre] = useState(false);
    const [openYear, setOpenYear] = useState(false);

    const [mediaType, setMediaType] = useState<"movie" | "tv">("movie");

    const [year, setYear] = useState<string>("All");
    const API_key = import.meta.env.VITE_TMDB_API_KEY;

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

    const [activeDropdown, setActiveDropdown] = useState<"genre" | "year" | null>(null);

    useEffect(() => {
        async function fetchGenres() {
            try {
                const res = await fetch(`https://api.themoviedb.org/3/genre/${mediaType}/list?api_key=${API_key}&language=en-US`);
                const data = await res.json();
                setGenres(data.genres);
            } catch (err) {
                console.error("Error fetching genres:", err);
            }
        }
        fetchGenres();
    }, [mediaType]);
    
    return (
        <div className="absolute top-0 right-0 z-20">
            <div className="flex items-center justify-between px-4 md:px-8 py-4">
                {/* LIST MENU */}
                <div className="flex items-center gap-3 md:gap-6">
                    {/* Genre List */}
                    <div className="relative">
                       <button
                            onClick={() => setActiveDropdown(activeDropdown === "genre" ? null : "genre")}
                            className="flex items-center gap-1 text-white text-sm bg-white/0 px-3 py-1 rounded-full hover:bg-white/20 transition
                            cursor-pointer"
                        >
                            Genres
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                activeDropdown === "genre" ? "rotate-180" : ""
                                }`}
                            />
                        </button>
                        {activeDropdown === "genre" && (
                            <div className="absolute mt-2 w-72 md:w-96 bg-black/50 backdrop-blur-md rounded-xl shadow-lg p-3 left-1/2 ml-6 -translate-x-1/2">
                                
                                <div className="grid grid-cols-3 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto center-0 ">

                                {/* ALL GENRES */}
                                <div
                                    onClick={() => {
                                    setSelectedGenre("All Genres");
                                    setActiveDropdown(null);
                                    }}
                                    className="px-2 py-1 text-white text-sm hover:bg-white/20 rounded cursor-pointer transition"
                                >
                                    All Genres
                                </div>

                                {genres.map((g) => (
                                    <div
                                    key={g.id}
                                    onClick={() => {
                                        setSelectedGenre(g.name);
                                        setActiveDropdown(null);
                                    }}
                                    className="px-2 py-1 text-white text-sm hover:bg-white/20 rounded cursor-pointer transition"
                                    >
                                    {g.name}
                                    </div>
                                ))}
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Year List */}
                    <div className="relative">
                        <button
                            onClick={() => setActiveDropdown(activeDropdown === "year" ? null : "year")}
                            className="flex items-center gap-1 text-white text-sm bg-white/0 px-3 py-1 rounded-full hover:bg-white/20 transition
                            cursor-pointer"
                        >
                            Year
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                activeDropdown === "year" ? "rotate-180" : ""
                                }`}
                            />
                        </button>
                        {activeDropdown === "year" && (
                        <div className="absolute mt-2 w-72 md:w-96 bg-black/50 backdrop-blur-md rounded-xl shadow-lg p-3 left-1/2 ml-6 -translate-x-1/2">
                            
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto">

                            {/* ALL YEARS */}
                            <div
                                onClick={() => {
                                setYear("All Years");
                                setActiveDropdown(null);
                                }}
                                className="px-2 py-1 text-white text-sm hover:bg-white/20 rounded cursor-pointer transition"
                            >
                                All Years
                            </div>

                            {years.map((y) => (
                                <div
                                key={y}
                                onClick={() => {
                                    setYear(year);
                                    setActiveDropdown(null);
                                }}
                                className="px-2 py-1 text-white text-sm hover:bg-white/20 rounded cursor-pointer transition"
                                >
                                {y}
                                </div>
                            ))}
                            </div>
                        </div>
                        )}
                    </div>
                    
                    {/* Save Icon */}
                    <button className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition">
                        <Bookmark className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </button>

                    {/* Profile Icon */}
                    <button className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition">
                        <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </button>
                </div>
            </div>
        </div>
    );   
}