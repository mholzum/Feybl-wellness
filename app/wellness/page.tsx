import Link from "next/link";

export default function WellnessPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-4">
        Wellness Sessions at Feybl
      </h1>

      <p className="text-gray-400 mb-10">
        Every session includes a FULL DAY PASS to Feybl&apos;s coworking clubhouse.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-2xl font-semibold">
            Mobility Therapy
          </h2>

          <p className="text-gray-400">
            With Mark Holzum
          </p>

          <p className="mt-2">
            $120 • 60 minutes
          </p>

          <Link
            href="/wellness/mobility"
            className="inline-block mt-6 bg-white text-black px-4 py-2 rounded"
          >
            Book Session
          </Link>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-2xl font-semibold">
            Massage Therapy
          </h2>

          <p className="text-gray-400">
            With Jane Doe
          </p>

          <p className="mt-2">
            $140 • 60 minutes
          </p>

          <Link
            href="/wellness/massage"
            className="inline-block mt-6 bg-white text-black px-4 py-2 rounded"
          >
            Book Session
          </Link>
        </div>
      </div>
    </main>
  );
}