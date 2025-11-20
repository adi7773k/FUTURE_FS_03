import AlbumCard from "@/components/AlbumCard";
import { Music, ListMusic, Clock } from "lucide-react";

const Library = () => {
  const myPlaylists = [
    { title: "My Playlist #1", artist: "50 songs", coverEmoji: "🎵" },
    { title: "Favorites", artist: "128 songs", coverEmoji: "❤️" },
    { title: "Workout", artist: "34 songs", coverEmoji: "💪" },
    { title: "Chill", artist: "67 songs", coverEmoji: "☁️" },
  ];

  const filterOptions = [
    { icon: ListMusic, label: "Playlists" },
    { icon: Music, label: "Artists" },
    { icon: Clock, label: "Recently Played" },
  ];

  return (
    <div className="pb-32">
      <h1 className="text-3xl font-bold mb-8">Your Library</h1>

      {/* Filter Options */}
      <div className="flex gap-3 mb-8">
        {filterOptions.map((option) => (
          <button
            key={option.label}
            className="flex items-center gap-2 px-4 py-2 bg-card glass-card rounded-full hover:bg-secondary transition-colors"
          >
            <option.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{option.label}</span>
          </button>
        ))}
      </div>

      {/* Playlists Grid */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {myPlaylists.map((playlist) => (
            <AlbumCard
              key={playlist.title}
              title={playlist.title}
              artist={playlist.artist}
              coverEmoji={playlist.coverEmoji}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Library;
