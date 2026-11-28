import WelcomeWindow from '@/components/WelcomeWindow';
import MediaPlayerWindow from '@/components/MediaPlayerWindow';
import GamesHubWindow from '@/components/GamesHubWindow';

export default function Desktop() {
  return (
    <main className="h-screen w-full overflow-y-auto snap-y snap-mandatory flex flex-col items-center scroll-smooth relative z-0">
      {/* Global HTML5 Video Background (Visible in Section 1 and 3) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover -z-10 pointer-events-none transform-gpu"
      >
        <source src="/Engine/hero.mp4" type="video/mp4" />
      </video>

      <WelcomeWindow />
      <MediaPlayerWindow />
      <GamesHubWindow />
    </main>
  );
}
