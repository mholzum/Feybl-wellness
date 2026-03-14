'use client';

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function MobilityBookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <a href="/wellness/mobility" className="text-gray-400 underline">
        ← Back to mobility session
      </a>

      <div className="max-w-5xl mt-8">
        <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
          Feybl Wellness Booking
        </p>

        <h1 className="text-4xl font-bold mb-4">
          Book Mobility Therapy
        </h1>

        <p className="text-gray-400 mb-10">
          Choose a date and time. Your booking includes a full-day pass to Feybl&apos;s coworking clubhouse.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Select a date
            </h2>

            <div className="bg-black rounded-xl p-4 border border-zinc-800 overflow-x-auto">
              <DayPicker
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={{ before: new Date() }}
              />
            </div>

            <h2 className="text-2xl font-semibold mt-8 mb-4">
              Select a time
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button className="border border-zinc-700 rounded-lg px-4 py-3 text-left hover:bg-zinc-800">
                10:00 AM
              </button>
              <button className="border border-zinc-700 rounded-lg px-4 py-3 text-left hover:bg-zinc-800">
                11:00 AM
              </button>
              <button className="border border-zinc-700 rounded-lg px-4 py-3 text-left hover:bg-zinc-800">
                1:00 PM
              </button>
              <button className="border border-zinc-700 rounded-lg px-4 py-3 text-left hover:bg-zinc-800">
                3:00 PM
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Booking summary
            </h2>

            <div className="space-y-3 text-gray-300">
              <p><span className="text-white font-medium">Session:</span> Mobility Therapy</p>
              <p><span className="text-white font-medium">Provider:</span> Mark Holzum</p>
              <p><span className="text-white font-medium">Length:</span> 60 minutes</p>
              <p><span className="text-white font-medium">Price:</span> $120</p>
              <p>
                <span className="text-white font-medium">Date:</span>{" "}
                {selectedDate ? selectedDate.toLocaleDateString() : "Not selected"}
              </p>
            </div>

            <div className="mt-8 bg-black rounded-xl p-4 border border-zinc-800">
              <p className="text-sm text-gray-400 mb-2">
                Included with your session
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Full-day coworking pass</li>
                <li>• Access to lounge/common areas</li>
                <li>• Restorative workday before or after your session</li>
              </ul>
            </div>

            <button className="mt-8 w-full bg-white text-black px-5 py-3 rounded-lg font-medium">
              Continue to Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}