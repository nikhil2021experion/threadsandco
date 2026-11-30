
export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[75vh] items-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/banners/hero-main-banner.png')",
      }}
    >
      <div className="absolute inset-0 bg-background/35" />

      <div className="container relative z-10 py-24">
        <p className="mb-6 text-xs tracking-[0.3em] text-accent">
          THE NEW SEASON COLLECTION
        </p>

        <h1 className="max-w-2xl text-6xl leading-[1.05] text-foreground md:text-8xl">
          Style that
          <br />
          speaks for
          <br />
          itself.
        </h1>

        <p className="mt-8 max-w-md text-sm leading-7 text-foreground/80">
          Discover timeless essentials and contemporary styles
          designed to make every day feel exceptional.
        </p>

        <a
          href="#new-arrivals"
          className="mt-10 inline-flex items-center border border-accent px-8 py-4 text-[11px] tracking-[0.2em] text-accent transition-colors duration-300 hover:bg-accent hover:text-background"
        >
          EXPLORE COLLECTION
        </a>
      </div>
    </section>
  );
}
