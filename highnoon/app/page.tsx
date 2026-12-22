import Image from "next/image";
import Footer from "./footer";
import BandPicture from "/public/band.jpg";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: "High Noon BXL",
  genre: ["Blues rock", "Folk rock"],
  email: "highnoonbrussels@gmail.com",
  url: "https://highnoon-red.vercel.app/",
  foundingLocation: {
    "@type": "Place",
    name: "Brussels, Belgium",
  },
  album: {
    "@type": "MusicAlbum",
    name: "From Dust and Sand",
  },
};

export default function Home() {
  const videoUrl = "/bannervideo.mp4"; 
  
  return (

    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      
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
              href="https://highnoonband.bandcamp.com/album/from-dust-and-sand"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition"
              >
              Listen here
          </a>
        </div>
      </section>

      {/* 2. SECTION BIOGRAPHIE / PRÉSENTATION */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
        <h1>High Noon — Blues Rock band in Brussels</h1>

        <p className="text-lg md:text-xl leading-relaxed text-neutral-300">
          HIGH NOON BXL is a modern blues rock band based in Brussels, Belgium, known for energetic live performances, driving riffs, and blues-folk-rock influences and even piano bar mood. 
        </p>
        <p className="text-lg md:text-xl leading-relaxed text-neutral-300">
          Experienced musicians that have played in a hell loads of bands and deeply dedicated to make you rock !
        </p>

        <div>
          <Image
            src={BandPicture}
            alt="High Noon BXL"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      <Footer/>
    </main>
  );
}
