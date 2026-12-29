import React, { useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { SITE_CONTACT } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const ENQUIRY_TYPES = [
  "A founder feature",
  "Brand & editorial partnership",
  "Press & screening request",
  "Suggest a city or craft house",
  "Advisory & private correspondence",
];

export const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    brand: "",
    city: "",
    nature: ENQUIRY_TYPES[0],
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — CONTACT"
        title={
          <>
            Write to the
            <br />
            library.
          </>
        }
        italicSubtitle="Every good correspondence begins somewhere."
        description="Have a story, a perspective or a collaboration in mind? We'd be delighted to hear from you. Write to us and let the conversation begin."
      />

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* INDEX CARD · CONTACT */}
        <aside className="lg:col-span-5 border border-[#ebe9ce]/35 bg-[#3B0A10]/85 backdrop-blur-sm p-7 sm:p-9">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/85 pb-6 border-b border-[#ebe9ce]/20">
            INDEX CARD · CONTACT
          </p>

          <div className="divide-y divide-[#ebe9ce]/20">
            <div className="py-5">
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-1.5">
                GENERAL & COLLABORATIONS
              </p>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="text-base text-[#ebe9ce] hover:opacity-75 transition-opacity"
              >
                {SITE_CONTACT.email}
              </a>
            </div>

            <div className="py-5">
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-1.5">
                PRESS
              </p>
              <button
                type="button"
                onClick={() => navigateTo("/journal")}
                className="text-base text-[#ebe9ce] hover:opacity-75 transition-opacity cursor-pointer"
              >
                The press room →
              </button>
            </div>

            <div className="py-5">
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-1.5">
                TELEPHONE · WHATSAPP
              </p>
              <p className="text-base text-[#ebe9ce] font-light">{SITE_CONTACT.whatsapp}</p>
            </div>

            <div className="py-5">
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-1.5">
                BASED IN
              </p>
              <p className="text-base text-[#ebe9ce] font-light">{SITE_CONTACT.basedIn}</p>
            </div>

            <div className="pt-5">
              <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2.5">
                ELSEWHERE
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#ebe9ce]/85">
                {SITE_CONTACT.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-[#ebe9ce]/50 underline-offset-4 hover:opacity-75 transition-opacity"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* COMPOSE YOUR ENQUIRY */}
        <div className="lg:col-span-7">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-2">
            COMPOSE YOUR ENQUIRY
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#ebe9ce] mb-8">
            A few lines will do.
          </h2>

          {submitted ? (
            <div className="border border-[#ebe9ce]/50 bg-[#3B0A10]/85 p-8 sm:p-10 space-y-4">
              <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]">
                LETTER RECEIVED · FILED IN CONFIDENCE
              </p>
              <h3 className="font-serif text-3xl text-[#ebe9ce]">
                Thank you, {formState.name}.
              </h3>
              <p className="text-sm text-[#ebe9ce]/85 leading-relaxed">
                Your note regarding <span className="text-[#ebe9ce] font-medium">{formState.nature}</span>
                {formState.brand ? ` (${formState.brand})` : ""} has been logged for our editorial
                desk. We respond personally from <span className="underline">{SITE_CONTACT.email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormState({
                    name: "",
                    email: "",
                    brand: "",
                    city: "",
                    nature: ENQUIRY_TYPES[0],
                    note: "",
                  });
                }}
                className="mt-2 px-5 py-2.5 border border-[#ebe9ce]/45 text-[11px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce] hover:bg-[#ebe9ce] hover:text-[#3B0A10] transition-colors cursor-pointer"
              >
                Write another letter
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block">
                  <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                    NAME *
                  </span>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/30 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
                  />
                </label>

                <label className="block">
                  <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                    EMAIL *
                  </span>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="name@house.com"
                    className="w-full px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/30 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
                  />
                </label>

                <label className="block">
                  <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                    BRAND
                  </span>
                  <input
                    type="text"
                    value={formState.brand}
                    onChange={(e) => setFormState((s) => ({ ...s, brand: e.target.value }))}
                    placeholder="Atelier or publication"
                    className="w-full px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/30 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
                  />
                </label>

                <label className="block">
                  <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                    CITY
                  </span>
                  <input
                    type="text"
                    value={formState.city}
                    onChange={(e) => setFormState((s) => ({ ...s, city: e.target.value }))}
                    placeholder="Where the work lives"
                    className="w-full px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/30 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                  THE NATURE OF YOUR ENQUIRY
                </span>
                <select
                  value={formState.nature}
                  onChange={(e) => setFormState((s) => ({ ...s, nature: e.target.value }))}
                  className="w-full px-4 py-3 bg-[#3B0A10]/95 border border-[#ebe9ce]/35 text-sm text-[#ebe9ce] focus:outline-none focus:border-[#ebe9ce]"
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#3B0A10] text-[#ebe9ce]">
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                  YOUR NOTE
                </span>
                <textarea
                  rows={5}
                  value={formState.note}
                  onChange={(e) => setFormState((s) => ({ ...s, note: e.target.value }))}
                  placeholder="Share a short introduction, city context, or timing..."
                  className="w-full px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/30 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
                />
              </label>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[#ebe9ce] text-[#3B0A10] hover:opacity-90 text-[11px] font-mono font-medium tracking-[0.22em] uppercase transition-opacity cursor-pointer"
              >
                SEND TO THE LIBRARY ↗
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
