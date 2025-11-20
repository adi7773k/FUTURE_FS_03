import AlbumCard from "@/components/AlbumCard";

const Home = () => {
  const featuredAlbums = [
    { title: "Summer Hits 2024", artist: "Various Artists", coverEmoji: "🌞" },
    { title: "Midnight Jazz", artist: "Jazz Collective", coverEmoji: "🎷" },
    { title: "Electronic Dreams", artist: "DJ Pulse", coverEmoji: "⚡" },
    { title: "Acoustic Sessions", artist: "The Strings", coverEmoji: "🎸" },
    { title: "Hip Hop Central", artist: "Various Artists", coverEmoji: "🎤" },
    { title: "Classical Masters", artist: "Orchestra", coverEmoji: "🎻" },
  ];

  const recentlyPlayed = [
    { title: "Chill Vibes", artist: "Lofi Beats", coverEmoji: "🌊" },
    { title: "Rock Legends", artist: "Best of Rock", coverEmoji: "🎸" },
    { title: "Pop Essentials", artist: "Top Hits", coverEmoji: "✨" },
    { title: "Focus Flow", artist: "Study Music", coverEmoji: "🧘" },
  ];

  return (
    <div className="pb-32">
      {/* Hero Section */}
      <div className="bg-gradient-hero p-8 rounded-2xl mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome to Musically</h1>
        <p className="text-muted-foreground">Discover your next favorite track</p>
      </div>

      {/* Featured Section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-6">Featured Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {featuredAlbums.map((album) => (
            <AlbumCard
              key={album.title}
              title={album.title}
              artist={album.artist}
              coverEmoji={album.coverEmoji}
            />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Recently Played</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentlyPlayed.map((album) => (
            <AlbumCard
              key={album.title}
              title={album.title}
              artist={album.artist}
              coverEmoji={album.coverEmoji}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
