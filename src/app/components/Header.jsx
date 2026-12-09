
import { Sparkles, Film } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between
                       border-b border-outline py-5">

      <div>
        <div className="flex items-center gap-2">
          <Sparkles
            size={25}
            className="text-primary"
          />

          <h1 className="text-3xl font-black
                         tracking-tighter text-primary">
            CineLog.
          </h1>
        </div>

        <p className="mt-1 text-[10px] tracking-[0.2em]
                      text-muted uppercase">
          Your little film diary
        </p>
      </div>

      <div className="flex h-11 w-11 items-center
                      justify-center rounded-full
                      border border-outline bg-lavender">
        <Film size={19} className="text-primary" />
      </div>

    </header>
  );
}
