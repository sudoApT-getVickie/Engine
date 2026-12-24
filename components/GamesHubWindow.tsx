import WindowFrame from './WindowFrame';
import NodeNetwork from './NodeNetwork';
import SnowCap from './SnowCap';

interface GameShortcut {
  name: string;
  emoji: string;
  badgeBg: string;
  href?: string;
  download?: boolean;
}

const GAME_SHORTCUTS: GameShortcut[] = [
  {
    name: 'Rowdy_Turbo.exe',
    emoji: '🚗',
    badgeBg: 'bg-red-500',
  },
  {
    name: 'Cyber_Snake.exe',
    emoji: '🐍',
    badgeBg: 'bg-green-500',
  },
  {
    name: 'NFS_Retro.exe',
    emoji: '🏎️',
    badgeBg: 'bg-blue-600',
    href: 'https://needforspeed.retrodrive.workers.dev/',
  },
  {
    name: 'NFS_Most_Wanted.exe',
    emoji: '🚨',
    badgeBg: 'bg-amber-500',
    href: 'https://web.nfsmwo.com/',
  },
  {
    name: 'NFS_Carbon.exe',
    emoji: '🏁',
    badgeBg: 'bg-zinc-800',
    href: 'https://nfscrb.xyz/',
  },
  {
    name: 'NFS_The_Run.exe',
    emoji: '🛣️',
    badgeBg: 'bg-orange-600',
    href: 'https://therunline.net/#how',
  },
  {
    name: 'NFS_Underground_2.exe',
    emoji: '🌃',
    badgeBg: 'bg-purple-700',
    href: 'https://nfsu2.xyz/#play',
  },
  {
    name: 'blur.torrent',
    emoji: '🧲',
    badgeBg: 'bg-teal-600',
    href: '/Engine/blur.torrent',
    download: true,
  },
];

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
              {GAME_SHORTCUTS.map((game) => {
                const iconContent = (
                  <>
                    <div
                      className={`relative overflow-hidden w-16 h-16 ${game.badgeBg} shadow-win-outset flex items-center justify-center text-4xl select-none`}
                    >
                      <span className="relative z-0">{game.emoji}</span>
                      <SnowCap />
                    </div>
                    <span className="text-sm bg-transparent px-1 break-all">
                      {game.name}
                    </span>
                  </>
                );

                const itemClasses =
                  'flex flex-col items-center gap-2 p-2 cursor-pointer border border-transparent hover:border-dotted hover:border-win-gray-dark active:bg-win-blue active:text-white transition-colors';

                if (game.href) {
                  return (
                    <a
                      key={game.name}
                      href={game.href}
                      download={game.download ? true : undefined}
                      target={game.download ? undefined : '_blank'}
                      rel={game.download ? undefined : 'noopener noreferrer'}
                      className={`${itemClasses} no-underline text-black`}
                    >
                      {iconContent}
                    </a>
                  );
                }

                return (
                  <div key={game.name} className={itemClasses}>
                    {iconContent}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </WindowFrame>
    </section>
  );
}
