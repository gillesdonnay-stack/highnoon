import Image from "next/image";
import Footer from "./../footer";
import AlbumCover from "/public/From_dust_and_sand_album_cover.jpeg";
import DrawningImage from "/public/470233472_122170291142263580_5552308289596326640_n.jpg";
import LucienImage from "/public/01_Lucien.png";
import RemiImage from "/public/01_remi.png";
import NadiaImage from "/public/01_nadia.png";
import GillesImage from "/public/01_gilles.png";

const bandMembers = [
  { image: LucienImage, label: "Lucien" },
  { image: RemiImage, label: "Rémi" },
  { image: NadiaImage, label: "Nadia" },
  { image: GillesImage, label: "Gilles" },
];

export default function Home() {
   
  return (

    <div className="min-h-screen bg-black text-white font-sans selection:bg-amber-500 selection:text-black">
      
      <main>
        {/* 2. HERO SECTION (DERNIÈRE SORTIE) */}
        <section id="listen" className="relative py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-2xl border border-zinc-800">
            <Image
              src={AlbumCover}
              alt="Pochette du nouveau single"
              fill
              className="object-cover"
              priority
            />
          </div>
          
          <div className="space-y-6 text-center md:text-left">
            <p className="text-amber-400 font-bold tracking-widest uppercase text-sm">
              Out Now !
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
              Our single <br /> &apos;Punk coyote&apos;
            </h1>
            <div>
              <a
                href="https://open.spotify.com/album/5NYYjYvPJUZOYUZEn4KlNm?si=pgsoeJjQQxKPEqDBQDH5PQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-black font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-amber-400 transition"
              >
                Listen Here
              </a>
            </div>
          </div>
        </section>

        {/* 3. BIOGRAPHIE & CITATION */}
        <section className="py-20 px-6 bg-zinc-950 border-y border-zinc-900">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl font-bold uppercase tracking-widest text-amber-400">
              Physical album & digital release available now
            </h2>
            <p className="text-lg text-zinc-300 leading-relaxed">
              Some text to introduce the album, the band, and their musical journey. This section can include a brief biography, influences, and what makes this release special.
            </p>
            <blockquote className="pt-6 border-t border-zinc-800">
              <p className="text-2xl italic font-serif text-white">
                « 70's energy »
              </p>
              <footer className="mt-2 text-sm text-zinc-400">— from someone</footer>
            </blockquote>
          </div>
        </section>

        {/* 4. CLIP VIDÉO */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-black uppercase tracking-wider">
            Graphical experience
          </h2>
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-zinc-800 shadow-lg">
            <Image src={DrawningImage} alt="Graphical experience" />
          </div>
        </section>

        {/* 5. GALERIE PHOTOS */}
        <section className="py-12 px-6 max-w-6xl mx-auto">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {bandMembers.map((bandMember, index) => (
      <div key={index} className="flex flex-col gap-2">
        {/* Texte au-dessus de l'image */}
        <h3 className="text-sm font-medium text-zinc-200">
          {bandMember.label}
        </h3>

        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-zinc-900">
          <Image
            src={bandMember.image}
            alt={`Photo du groupe ${index + 1}`}
            fill
            className="object-cover hover:scale-105 transition duration-500"
          />
        </div>
      </div>
    ))}
  </div>
</section>

      </main>

      <Footer/>
    </div>
  );
}