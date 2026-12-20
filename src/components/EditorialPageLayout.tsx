import React from "react";

interface EditorialPageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  italicSubtitle?: string;
  description?: string;
  children?: React.ReactNode;
}

/**
 * Shared architectural hero band for index & editorial pages.
 * Floats cleanly over Auralis crimson WebGL backdrop with subtle gridlines.
 */
export const EditorialPageHero: React.FC<EditorialPageHeaderProps> = ({
  eyebrow,
  title,
  italicSubtitle,
  description,
  children,
}) => {
  return (
    <section
      className="relative pt-32 pb-12 md:pt-40 md:pb-16 border-b border-[#c6a36a]/20"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(198,163,106,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,163,106,0.05) 1px, transparent 1px)",
        backgroundSize: "120px 120px",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-5">
          {eyebrow}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-[#f6f0e8]">
              {title}
            </h1>
            {italicSubtitle && (
              <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#d8cec1]">
                {italicSubtitle}
              </p>
            )}
          </div>

          {description && (
            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[#cfc6ba] font-light max-w-md lg:ml-auto">
                {description}
              </p>
            </div>
          )}
        </div>

        {children && <div className="mt-10 pt-8 border-t border-[#c6a36a]/15">{children}</div>}
      </div>
    </section>
  );
};
