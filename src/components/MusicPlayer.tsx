import { Play, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Heart } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const MusicPlayer = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-card glass-card border-t border-border">
      <div className="h-full px-4 flex items-center justify-between">
        {/* Currently Playing */}
        <div className="flex items-center gap-4 w-1/4">
          <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-2xl">🎵</span>
          </div>
          <div>
            <h4 className="font-semibold text-sm">Song Title</h4>
            <p className="text-xs text-muted-foreground">Artist Name</p>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 w-2/4">
          <div className="flex items-center gap-6">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Shuffle className="w-4 h-4" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center hover-glow">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Repeat className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-2xl">
            <span className="text-xs text-muted-foreground">0:00</span>
            <Slider defaultValue={[33]} max={100} step={1} className="flex-1" />
            <span className="text-xs text-muted-foreground">3:45</span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 w-1/4 justify-end">
          <Volume2 className="w-5 h-5 text-muted-foreground" />
          <Slider defaultValue={[70]} max={100} step={1} className="w-24" />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
