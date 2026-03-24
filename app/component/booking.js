"use client";

import { useState } from "react";

const services = ["Haircut", "Fade", "Beard Trim", "Full Service"];
const times = ["10:00", "11:00", "12:00", "14:00", "15:00"];
const barbers = [
  { name: "Alex", specialty: "Fades" },
  { name: "Jordan", specialty: "Beards" },
  { name: "Marcus", specialty: "Styling" },
];

export default function Booking() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedBarber, setSelectedBarber] = useState("");

  return (
    <section className="relative py-[96] px-6 bg-[#0c0c0c] text-center overflow-hidden">

      {/* Gold glow background */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-b from-[#d4af37]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-xl mx-auto">
        {/* Section Label */}
        <span className="uppercase tracking-[0.3em] text-[#d4af37] text-sm font-semibold">
          Book Now
        </span>

        {/* Title */}
        <h2 className="mt-4 text-5xl md:text-6xl font-extrabold text-white">
          Book an Appointment
        </h2>

        {/* Divider */}
        <div className="mx-auto mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Booking Card */}
        <div className="mt-16 bg-[#111111] border border-white/10 p-10 rounded-2xl shadow-[0_0_25px_rgba(212,175,55,0.05)]">

          {/* Service Selection */}
          <div className="mb-8 text-left">
            <label className="block mb-2 text-sm text-gray-400 tracking-wide">
              Select Service
            </label>
            <select
              className="w-full p-4 rounded-lg bg-black border border-white/10 text-gray-200 focus:border-[#d4af37] transition-all"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Choose Barber */}
          <div className="mb-8 text-left">
            <label className="block mb-3 text-sm text-gray-400 tracking-wide">
              Choose Barber
            </label>

            <div className="grid grid-cols-1 gap-4">
              {barbers.map((b) => (
                <button
                  key={b.name}
                  onClick={() => setSelectedBarber(b.name)}
                  className={`w-full p-4 rounded-xl border text-left transition-all ${
                    selectedBarber === b.name
                      ? "bg-[#d4af37] text-black font-semibold shadow-[0_0_15px_rgba(212,175,55,0.4)]"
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
          <div className="mb-8 text-left">
            <label className="block mb-2 text-sm text-gray-400 tracking-wide">
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-3">
              {times.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-3 rounded-lg border text-sm transition-all ${
                    selectedTime === time
                      ? "bg-[#d4af37] text-black font-semibold shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                      : "border-white/10 text-gray-300 hover:border-[#d4af37] hover:text-[#d4af37]"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Name Input */}
          <div className="mb-8 text-left">
            <label className="block mb-2 text-sm text-gray-400 tracking-wide">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-4 rounded-lg bg-black border border-white/10 text-gray-200 focus:border-[#d4af37] transition-all"
            />
          </div>

          {/* CTA */}
          <button className="w-full bg-[#d4af37] hover:bg-[#c19c2f] transition-all text-black py-4 rounded-full font-semibold tracking-wide shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            Confirm Booking
          </button>
        </div>
      </div>
    </section>
  );
}
