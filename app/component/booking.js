"use client";

import { useState } from "react";

const services = ["Signature Fade", "Haircut", "Beard Trim", "Full Grooming Package"];
const times = ["10:00", "11:00", "12:00", "14:00", "15:00"];
const barbers = [
  { name: "Alex", specialty: "Fade Specialist" },
  { name: "Jordan", specialty: "Beard Expert" },
  { name: "Marcus", specialty: "Styling & Scissors" },
];

export default function Booking() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedBarber, setSelectedBarber] = useState("");

  return (
    <section className="relative py-40 px-6 bg-[#0b0b0b] overflow-hidden">

      {/* Ambient gold glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/10 via-transparent to-transparent opacity-30 pointer-events-none" />

      {/* Soft spotlight */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#d4af37]/10 rounded-full blur-[160px] opacity-20" />

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Label */}
        <span className="uppercase tracking-[0.3em] text-[#d4af37] text-xs font-semibold">
          Book Now
        </span>

        {/* Title */}
        <h2 className="mt-5 text-5xl md:text-6xl font-extrabold text-white leading-tight">
          Reserve Your Experience
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Booking Card */}
        <div className="mt-16 bg-[#111111] border border-white/10 p-12 rounded-3xl shadow-[0_0_40px_rgba(212,175,55,0.08)] backdrop-blur-sm">

          {/* Service Selection */}
          <div className="mb-10 text-left">
            <label className="block mb-3 text-sm text-gray-400 tracking-wide">
              Select Service
            </label>
            <select
              className="w-full p-4 rounded-xl bg-black border border-white/10 text-gray-200 focus:border-[#d4af37] transition-all"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Barber Selection */}
          <div className="mb-10 text-left">
            <label className="block mb-3 text-sm text-gray-400 tracking-wide">
              Choose Your Barber
            </label>

            <div className="grid grid-cols-1 gap-4">
              {barbers.map((b) => (
                <button
                  key={b.name}
                  onClick={() => setSelectedBarber(b.name)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all ${
                    selectedBarber === b.name
                      ? "bg-[#d4af37] text-black font-semibold shadow-[0_0_25px_rgba(212,175,55,0.5)]"
                      : "border-white/10 text-gray-300 hover:border-[#d4af37] hover:text-[#d4af37]"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg">{b.name}</span>
                    <span className="text-sm opacity-70">{b.specialty}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-10 text-left">
            <label className="block mb-3 text-sm text-gray-400 tracking-wide">
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-4">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-4 rounded-xl border text-sm transition-all ${
                    selectedTime === time
                      ? "bg-[#d4af37] text-black font-semibold shadow-[0_0_25px_rgba(212,175,55,0.5)]"
                      : "border-white/10 text-gray-300 hover:border-[#d4af37] hover:text-[#d4af37]"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Name Input */}
          <div className="mb-10 text-left">
            <label className="block mb-3 text-sm text-gray-400 tracking-wide">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-4 rounded-xl bg-black border border-white/10 text-gray-200 focus:border-[#d4af37] transition-all"
            />
          </div>

          {/* CTA */}
          <button className="w-full bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black py-4 rounded-full font-semibold tracking-wide text-lg shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            Confirm Booking
          </button>
        </div>
      </div>
    </section>
  );
}
