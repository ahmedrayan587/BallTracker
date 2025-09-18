export default function About() {
  return (
    <main className="flex-1 px-6 md:px-12 lg:px-20 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Page Title */}
        <h1 className="text-4xl font-bold tracking-tighter text-[var(--text-color)] sm:text-5xl">
          About BallTracker
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Your ultimate destination for comprehensive soccer statistics and
          data-driven predictions.
        </p>

        {/* Sections */}
        <div className="mt-10 space-y-12">
          {/* Mission */}
          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-[var(--text-color)]">
              Our Mission
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              At BallTracker, our mission is to provide soccer enthusiasts with
              the most comprehensive and insightful statistics and predictions.
              We strive to enhance the understanding and enjoyment of the game
              through data-driven analysis and user-friendly tools. Our platform
              is designed for fans, analysts, and anyone with a passion for the
              beautiful game.
            </p>
          </section>

          {/* Data Sources */}
          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-[var(--text-color)]">
              Data Sources
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Our data is sourced from a combination of reliable APIs and
              proprietary web scraping techniques. We are committed to ensuring
              the accuracy and timeliness of our information, which is why we
              continuously update our databases with the latest match results,
              player statistics, and team performance metrics. This robust data
              foundation powers our insightful analytics and predictions.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-[var(--text-color)]">
              Contact Us
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed">
              We value your feedback and are always here to help. For any
              inquiries, suggestions, or support, please don't hesitate to reach
              out to us.
            </p>
            <a
              href="mailto:ahmedrayan587@gmail.com"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-[var(--secondary-color)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--secondary-color)]/80 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary-color)]"
            >
              ahmedrayan587@gmail.com
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
