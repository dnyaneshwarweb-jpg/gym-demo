"use client";

import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer a free trial?",
      answer:
        "Yes, we offer a 7-day free trial so you can experience our facilities and training programs.",
    },
    {
      question: "Are personal trainers available?",
      answer:
        "Yes, certified personal trainers are available for customized fitness plans and coaching.",
    },
    {
      question: "Do you have programs for women?",
      answer:
        "Absolutely. We offer specialized women's fitness, strength training, and wellness programs.",
    },
    {
      question: "What are your gym timings?",
      answer:
        "Our gym operates from 5:00 AM to 11:00 PM, seven days a week.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-4xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            Frequently Asked Questions
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Everything You Need To Know
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="font-semibold">{faq.question}</span>

                <span className="text-yellow-400">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="border-t border-white/10 px-6 py-4 text-gray-400">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}