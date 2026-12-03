import WindowFrame from './WindowFrame';
import NodeNetwork from './NodeNetwork';

export default function GamesHubWindow() {
  return (
    <section className="w-full min-h-screen flex-shrink-0 flex items-center justify-center p-4 sm:p-8 snap-center">
      <WindowFrame title="GAMES_HUB.EXE" width="w-full max-w-3xl">
        <div className="relative overflow-hidden bg-white shadow-win-inset p-6 h-full min-h-[350px]">
          <NodeNetwork
            nodeCount={24}
            maxDistance={110}
            nodeColor="rgba(0, 0, 128, 0.42)"
            lineColor="rgba(0, 0, 128, 0.2)"
          />

          <div className="relative z-10">
            <p className="text-win-gray-dark mb-4 border-b border-win-gray-light pb-2">
              C:\Users\Admin\Games\&gt;
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {/* Game 1: Rowdy Turbo */}
              <div className="flex flex-col items-center gap-2 p-2 cursor-pointer border border-transparent hover:border-dotted hover:border-win-gray-dark active:bg-win-blue active:text-white transition-colors">
                <div className="w-16 h-16 bg-red-500 shadow-win-outset flex items-center justify-center text-4xl select-none">
                  🚗
                </div>
                <span className="text-sm bg-transparent px-1">Rowdy_Turbo.exe</span>
              </div>

              {/* Game 2: Cyber Snake */}
              <div className="flex flex-col items-center gap-2 p-2 cursor-pointer border border-transparent hover:border-dotted hover:border-win-gray-dark active:bg-win-blue active:text-white transition-colors">
                <div className="w-16 h-16 bg-green-500 shadow-win-outset flex items-center justify-center text-4xl select-none">
                  🐍
                </div>
                <span className="text-sm bg-transparent px-1">Cyber_Snake.exe</span>
              </div>

              {/* Game 3: External Redirect to Need For Speed */}
              <a
                href="https://needforspeed.retrodrive.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-2 cursor-pointer border border-transparent hover:border-dotted hover:border-win-gray-dark active:bg-win-blue active:text-white transition-colors no-underline text-black"
              >
                <div className="w-16 h-16 bg-blue-600 shadow-win-outset flex items-center justify-center text-4xl select-none">
                  🏎️
                </div>
                <span className="text-sm bg-transparent px-1">NFS_Retro.exe</span>
              </a>
            </div>
          </div>
        </div>
      </WindowFrame>
    </section>
  );
}
