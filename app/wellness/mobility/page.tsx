export default function MobilityPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <a href="/wellness" className="text-gray-400 underline">
        ← Back to all sessions
      </a>

      <div className="max-w-3xl mt-8">
        <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
          Feybl Wellness
        </p>

        <h1 className="text-4xl font-bold mb-4">
          Mobility Therapy
        </h1>

        <p className="text-xl text-gray-300 mb-2">
          With Mark Holzum
        </p>

        <p className="text-lg mb-6">
          $120 • 60 minutes
        </p>

        <p className="text-gray-400 mb-8 leading-7">
          A nervous-system-aware mobility and strength session designed to help you
          move better, reduce stiffness, and leave feeling more capable in your body.
        </p>

        <div className="bg-zinc-900 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Your session includes
          </h2>

          <ul className="space-y-3 text-gray-300">
            <li>• 1:1 guided mobility session</li>
            <li>• Full-day pass to Feybl coworking</li>
            <li>• Access to lounge and common areas</li>
            <li>• A more restorative workday before or after your session</li>
          </ul>
        </div>
      <a
  href="/wellness/mobility/book"
  className="inline-block bg-white text-black px-5 py-3 rounded-lg font-medium"
>
  Continue to Booking
</a>
      </div>
    </main>
  );
}