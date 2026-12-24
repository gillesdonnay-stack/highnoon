import Image from "next/image";
import Footer from "./../footer";
import AlbumCover from "/public/From_dust_and_sand_album_cover.jpeg";
import DrawningImage from "/public/470233472_122170291142263580_5552308289596326640_n.jpg";
import LucienImage from "/public/01_Lucien.png";
import RemiImage from "/public/01_remi.png";
import NadiaImage from "/public/01_nadia.png";
import GillesImage from "/public/01_gilles.png";

const tracks = [
  {
    number: 1,
    title: "Blind Thunder",
    duration: "03:57",
    youtubeUrl: "https://www.youtube.com/watch?v=fHUeBCeMmeY",
  },
  {
    number: 2,
    title: "Exiled",
    duration: "04:35",
    youtubeUrl: "https://www.youtube.com/watch?v=MRV1KTj-Nmk",
  },
  {
    number: 3,
    title: "River's Bed",
    duration: "03:52",
    youtubeUrl: "https://www.youtube.com/watch?v=wdr57mHPGE4",
  },
  {
    number: 4,
    title: "As Far as Leads the Burden",
    duration: "03:52",
    youtubeUrl: "https://www.youtube.com/watch?v=n7yQcx8pxQ8",
  },
  {
    number: 5,
    title: "Punk Coyote",
    duration: "03:18",
    youtubeUrl: "https://www.youtube.com/watch?v=BM-aZMsRYEg",
  },
  {
    number: 6,
    title: "Snowmoon",
    duration: "03:00",
    youtubeUrl: "https://www.youtube.com/watch?v=d3b-l0YT-tE",
  },
  {
    number: 7,
    title: "Black Thorn",
    duration: "04:10",
    youtubeUrl: "https://www.youtube.com/watch?v=JBMpY_uKNTc",
  },
  {
    number: 8,
    title: "Addicted",
    duration: "04:52",
    youtubeUrl: "https://www.youtube.com/watch?v=JoVxY5z-Vkw",
  },
  {
    number: 9,
    title: "Screaming Horses",
    duration: "05:36",
    youtubeUrl: "https://www.youtube.com/watch?v=3i8X3PqVSR4",
  },
];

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
        <section
          id="listen"
          className="relative py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        >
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
                href="https://highnoonband.bandcamp.com/album/from-dust-and-sand"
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
              Physical album &amp; digital release available now
            </h2>
            <p className="text-lg text-zinc-300 leading-relaxed">
              We&apos;d like to thank @immysiddiqi at @studiosixbxl, our engineer
              sound wizard for his remarkable dedication and passion.
              @mariatriana_mastering for bringing a stunning mastering coat as
              the final touch, @manuheadessine for the dazzling illustrations
              covers on the physical CDs.
            </p>
          </div>
        </section>

        {/* 4. CLIP VIDÉO */}
        <section className="py-20 px-6 max-w-5xl mx-auto text-center space-y-8">
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-zinc-800 shadow-lg">
            <Image src={DrawningImage} alt="Graphical experience" />
          </div>
        </section>

        {/* 5. TRACKLIST DE L'ALBUM */}
        <section
          aria-labelledby="tracklist-heading"
          className="py-12 px-6 max-w-3xl mx-auto"
        >
          <h2
            id="tracklist-heading"
            className="text-2xl md:text-3xl font-bold uppercase tracking-widest text-amber-400 text-center mb-8"
          >
            Tracklist — From Dust and Sand
          </h2>

          <ol className="divide-y divide-zinc-800 border-y border-zinc-800">
            {tracks.map((track) => (
              <li key={track.number}>
                <a
                  href={track.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 px-2 hover:bg-zinc-950 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-zinc-500 w-6">
                      {String(track.number).padStart(2, "0")}
                    </span>
                    <span className="text-base md:text-lg font-medium text-white group-hover:text-amber-400 transition">
                      {track.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs uppercase tracking-wider text-zinc-500 group-hover:text-amber-400 transition">
                      YouTube ↗
                    </span>
                    <span className="text-sm font-mono text-zinc-400">
                      {track.duration}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. GALERIE PHOTOS */}
        <section className="py-12 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bandMembers.map((bandMember, index) => (
              <div key={index} className="flex flex-col gap-2">
                {/* Texte au-dessus de l'image */}
                <h3 className="text-md font-medium text-amber-400">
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

      <Footer />
    </div>
  );
}