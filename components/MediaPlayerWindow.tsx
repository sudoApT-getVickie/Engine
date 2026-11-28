import WindowFrame from './WindowFrame';

export default function MediaPlayerWindow() {
  return (
    <section className="w-full min-h-screen flex-shrink-0 flex items-center justify-center p-4 sm:p-8 snap-center relative overflow-hidden">
      {/* Unique Background Video for Section 2 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10 pointer-events-none transform-gpu"
      >
        <source src="/Engine/music.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40 -z-10 pointer-events-none"></div>

      <WindowFrame title="MEDIA_PLAYER.EXE" width="w-full max-w-3xl">
        <div className="bg-black shadow-win-inset p-1 relative z-10">
          <iframe
            src="https://open.spotify.com/embed/playlist/186ZcpTrBcYg4D7cz6gTSX?utm_source=generator&theme=0"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="pixelated-iframe"
          ></iframe>
        </div>
      </WindowFrame>
    </section>
  );
}
