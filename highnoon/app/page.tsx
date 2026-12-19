import Image from "next/image";
import Footer from "./footer";

export default function Home() {
  const videoUrl = "/bannervideo.mp4"; 
  
  return (

    <main className="min-h-screen bg-black text-white">
      {/* 1. HERO SECTION AVEC VIDÉO EN ARRIÈRE-PLAN */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Vidéo en arrière-plan */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>

        {/* Texte superposé (Call to action) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 my-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-2">
            Album "from Dust and Sand"
          </h1>
          <p className="text-lg md:text-xl font-semibold tracking-widest mb-6">
            OUT NOW!
          </p>
          <a
            href="#listen"
            className="border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition"
          >
            Listen Now
          </a>
        </div>
      </section>

      {/* 2. SECTION BIOGRAPHIE / PRÉSENTATION */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
        <p className="text-lg md:text-xl leading-relaxed text-neutral-300">
          HIGH NOON BXL is a modern blues rock band based in Brussels, Belgium, known for energetic live performances, driving riffs, and blues-folk-rock influences and even piano bar mood. 
        </p>
        <p className="text-lg md:text-xl leading-relaxed text-neutral-300">
          Experience musicians that have played in a hell loads of bands and deeply dedicated to make you rock !
        </p>
        <blockquote className="pt-8 italic text-2xl font-serif text-white">
          “Looking for something good to say”
        </blockquote>

        <div>
          <Image
            src="/band.jpg"
            alt="High Noon BXL"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* 3. SECTION LECTEUR VIDÉO (CLIP YOUTUBE) */}
      <section id="listen" className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider mb-8">
          On youtube
        </h2>
        <div className="aspect-video w-full overflow-hidden rounded-lg shadow-2xl">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/watch?v=JBMpY_uKNTc"
            title="Clip Vidéo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <Footer/>
    </main>
  );
}
