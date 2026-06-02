"use client";

import { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    const h = Number(height) / 100;
    const w = Number(weight);

    if (!h || !w) return;

    const result = w / (h * h);

    setBmi(result);

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-4xl px-6">

        <div className="mb-12 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Fitness Tool
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            BMI Calculator
          </h2>

          <p className="mt-6 text-gray-400">
            Calculate your Body Mass Index and understand your fitness level.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Height (cm)
              </label>

              <input
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black p-4 text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Weight (kg)
              </label>

              <input
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black p-4 text-white outline-none"
              />
            </div>

          </div>

          <button
            onClick={calculateBMI}
            className="mt-6 rounded-full bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            Calculate BMI
          </button>

          {bmi && (
            <div className="mt-8 rounded-2xl border border-yellow-500/20 bg-black p-6">
              <h3 className="text-3xl font-bold text-yellow-400">
                {bmi.toFixed(1)}
              </h3>

              <p className="mt-2 text-gray-400">
                Category: {category}
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}