import { Search as SearchIcon } from "lucide-react";
import AlbumCard from "@/components/AlbumCard";

const Search = () => {
  const categories = [
    { name: "Pop", emoji: "🎤", color: "from-pink-500 to-rose-500" },
    { name: "Rock", emoji: "🎸", color: "from-orange-500 to-red-500" },
    { name: "Hip-Hop", emoji: "🎧", color: "from-purple-500 to-indigo-500" },
    { name: "Electronic", emoji: "⚡", color: "from-blue-500 to-cyan-500" },
    { name: "Jazz", emoji: "🎷", color: "from-yellow-500 to-amber-500" },
    { name: "Classical", emoji: "🎻", color: "from-teal-500 to-emerald-500" },
  ];

  return (
    <div className="pb-32">
      <h1 className="text-3xl font-bold mb-8">Search</h1>

      {/* Search Bar */}
      <div className="relative mb-12">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="What do you want to listen to?"
          className="w-full bg-card glass-card border-border pl-12 pr-4 py-4 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Browse Categories */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Browse All</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className={`relative h-40 rounded-xl bg-gradient-to-br ${category.color} p-6 cursor-pointer hover-glow overflow-hidden`}
            >
              <h3 className="text-2xl font-bold text-white">{category.name}</h3>
              <div className="absolute bottom-2 right-2 text-6xl opacity-80 transform rotate-12">
                {category.emoji}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Search;
