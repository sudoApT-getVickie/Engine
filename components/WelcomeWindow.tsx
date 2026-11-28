import WindowFrame from './WindowFrame';

export default function WelcomeWindow() {
  return (
    <section className="w-full min-h-screen flex-shrink-0 flex items-center justify-center p-4 sm:p-8 snap-center">
      <WindowFrame title="WELCOME.TXT" width="w-full max-w-3xl">
        <div className="bg-white p-4 shadow-win-inset text-black font-pixel">
          <h1 className="text-4xl font-starborn mb-4 mt-2 uppercase">SUDOAPT-ARTFOLIO</h1>
          <p className="text-xl mb-4 text-win-blue">Requiem For Your Dream</p>
          <p className="text-lg leading-tight mb-4">
            Do Whatever you want to do in the Morning, the thing that makes your heart pound out of joy and Keeps your mind at ea$e.
          </p>
          <p className="text-lg leading-tight">
            &gt; Scroll down to initialize the media module.<br />
            &gt; Access the Game Hub to initiate a simulation.
          </p>
        </div>
      </WindowFrame>
    </section>
  );
}
