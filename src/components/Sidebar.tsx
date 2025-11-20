import { Home, Search, Library, Heart, Plus } from "lucide-react";
import { NavLink } from "./NavLink";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Sidebar = () => {
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Search", path: "/search" },
    { icon: Library, label: "Your Library", path: "/library" },
  ];

  const playlists = [
    { name: "My Playlist #1", id: "playlist-1" },
    { name: "Chill Vibes", id: "chill-vibes" },
    { name: "Workout Mix", id: "workout-mix" },
    { name: "Focus", id: "focus" },
  ];

  const handleCreatePlaylist = () => {
    toast.success("Create Playlist feature coming soon!");
  };

  const handlePlaylistClick = (playlistId: string) => {
    navigate(`/playlist/${playlistId}`);
  };

  return (
    <aside className="w-64 bg-card glass-card flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Musically
        </h1>
      </div>

      <nav className="flex-1 px-3">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all"
              activeClassName="text-foreground bg-secondary font-semibold"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="mt-8">
          <button 
            onClick={handleCreatePlaylist}
            className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors w-full rounded-lg hover:bg-secondary/50"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Create Playlist</span>
          </button>
          <NavLink
            to="/liked"
            className="flex items-center gap-2 px-4 py-2 mt-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
            activeClassName="text-foreground bg-secondary font-semibold"
          >
            <Heart className="w-5 h-5" />
            <span className="font-medium">Liked Songs</span>
          </NavLink>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <div className="px-4 space-y-2">
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => handlePlaylistClick(playlist.id)}
                className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground transition-colors truncate rounded hover:bg-secondary/30"
              >
                {playlist.name}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
