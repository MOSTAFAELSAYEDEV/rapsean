import { Link } from 'react-router-dom';

export default function ArtistTemplate({ profile, fallbackName = 'Unknown Artist' }) {
  if (!profile) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 py-24 text-center text-white">
        <p className="text-xs uppercase tracking-[0.6em] text-rose-200/70">Artist not found</p>
        <h2 className="mt-6 font-rapscene text-4xl uppercase tracking-widest text-white">{fallbackName}</h2>
        <p className="mt-4 max-w-2xl text-sm text-white/60">The portfolio dossier you requested is still being decoded.</p>
        <Link
          to="/"
          className="mt-8 rounded-full border border-white/30 px-6 py-2 text-xs uppercase tracking-[0.4em] text-white/80 transition hover:border-lime-200 hover:text-white"
        >
          Back to grid
        </Link>
      </main>
    );
  }

  const artist = profile;

  return (
    <article className="min-h-screen bg-[#040404] text-white">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src={artist.heroImage}
            alt={artist.name}
            className="h-full w-full object-cover opacity-40 blur-sm"
            style={{ objectPosition: artist.heroPosition ?? 'center' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:flex-row md:items-end">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.65em] text-lime-200/80">Egyptian Rap Scene</p>
          <h1 className="text-4xl font-rapscene uppercase leading-none tracking-tight md:text-5xl">{artist.name}</h1>
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">{artist.city}</p>
          </div>
          <div className="md:ml-auto md:text-right">
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Vibe</p>
            <p className="text-lg font-semibold text-white">{artist.vibe}</p>
            <p className="mt-2 max-w-sm text-sm text-white/60 md:ml-auto">{artist.bio}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {artist.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
              <p className="text-xs uppercase tracking-[0.5em] text-white/50">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-base leading-relaxed text-white/70">{artist.bio}</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-6">
            <h2 className="text-sm uppercase tracking-[0.5em] text-lime-200">Featured drops</h2>
            <div className="mt-6 space-y-5">
              {artist.featuredTracks.map((track) => (
                <div key={track.title}>
                  <p className="text-lg font-semibold">{track.title}</p>
                  <p className="text-sm text-white/60">{track.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-6">
            <h2 className="text-sm uppercase tracking-[0.5em] text-rose-200">Upcoming transmissions</h2>
            <div className="mt-6 space-y-5">
              {artist.upcomingShows.map((show, idx) => (
                <div key={`${show.venue}-${idx}`}>
                  <p className="text-lg font-semibold">{show.venue}</p>
                  <p className="text-sm text-white/60">{show.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-6">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-white/50">Signal boost</p>
            <p className="text-lg font-semibold">Connect with {artist.name}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {Object.entries(artist.socials).map(([key, url]) => (
              <a
                key={key}
                href={url || '#'}
                target="_blank"
                rel="noreferrer"
                className="cursor-target rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                {key}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="cursor-target inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-2 text-xs uppercase tracking-[0.4em] text-white/70 transition hover:border-lime-200 hover:text-white"
          >
            Back to cipher grid
          </Link>
        </div>
      </section>
    </article>
  );
}

