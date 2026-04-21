"use client";

type Props = {
  items: string[];
  reverse?: boolean;
};

export default function MarqueeText({ items, reverse }: Props) {
  const content = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-border py-4 hover:[&_.track]:[animation-play-state:paused]">
      <div className={`track flex w-max gap-10 ${reverse ? "animate-[marquee_20s_linear_infinite_reverse]" : "animate-marquee"}`}>
        {content.map((item, idx) => (
          <span key={`${item}-${idx}`} className="text-xl font-semibold text-white/90 md:text-2xl">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
