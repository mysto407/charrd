import { Trophy, Flame } from "lucide-react";
import RetroSlideshow from "@/components/RetroSlideshow";
import Toast from "@/components/Toast";

const menuItems = [
  { name: "classic single", price: 15 },
  { name: "classic double", price: 18 },
  { name: "charrd single", price: 16 },
  { name: "charrd double", price: 19 },
  { name: "fries", price: 6 },
  { name: "charrd sauce", price: 2 },
  { name: "iced tea / lemonade", price: 7 },
  { name: "soft drink", price: 4 },
];

const faqItems = [
  { question: "Is Charrd Halal?", answer: "Yes" },
  { question: "Can you pre order?", answer: "No" },
  { question: "Can you dine in?", answer: "No, we are takeaway only" },
  { question: "Is there seating?", answer: "Yes, we have outdoor seating" },
  { question: "Do you sell merch?", answer: "No, we make Charrd merch for staff only or gift them with random orders but we will sell merch in future." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F0] text-black">
      {/* Grid Container */}
      <div className="grid grid-cols-1 xl:grid-cols-4 min-h-screen border-l border-black border-r xl:border-r-0 max-w-[1920px] mx-auto auto-rows-min xl:auto-rows-auto">

        {/* Column 1: Video & Location */}
        <div className="border-b xl:border-b-0 border-r border-black p-6 flex flex-col justify-between h-full bg-[#F5F5F0]">
          <div className="flex flex-col gap-6">
            <div className="w-full aspect-square border-2 border-black overflow-hidden relative group bg-black">
              <video
                src="/Charrd_anime.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-300 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 pointer-events-none"></div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <h1 className="text-xl font-sans font-black uppercase tracking-tighter leading-none">
                  Top 25<br />In The World
                </h1>
              </div>
              <div className="flex items-center gap-2 text-black/60">
                <Flame className="w-4 h-4" />
                <p className="font-mono text-xs uppercase tracking-wider">Burgers Cooked with Fire</p>
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-2 border-t border-black/10 pt-4">
              {[
                { name: "World's Best Burgers", url: "https://www.worldbeststeaks.com/best-burger/heard" },
                { name: "Good Food", url: "https://www.theage.com.au/goodfood/topic/charrd-6hw5" },
                { name: "Time Out", url: "https://www.timeout.com/melbourne/news/i-tried-the-worlds-14th-best-burger-from-this-tiny-joint-in-melbournes-inner-north-heres-my-review-092325" },
                { name: "Broadsheet", url: "https://www.broadsheet.com.au/melbourne/food-and-drink/article/charrd-yakamoz-burger-brunswick-east" },
                { name: "Concrete Playground", url: "https://concreteplayground.com/melbourne/news-2/25-best-burgers-in-the-world" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tooltip={link.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                  className="font-mono text-xs uppercase tracking-wider hover:underline decoration-1 underline-offset-2 opacity-60 hover:opacity-100 transition-opacity relative"
                >
                  {link.name} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-black border-dashed">
            <a
              href="https://maps.app.goo.gl/7CwScd6QaCuSBcnz5"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="font-sans font-black text-xl uppercase leading-none group-hover:underline decoration-2 underline-offset-2">
                74 Lygon St<br />
                Brunswick East<br />
                VIC 3057
              </div>
            </a>
          </div>
        </div>

        {/* Column 2: Menu */}
        <div className="border-b xl:border-b-0 border-r border-black p-6 bg-[#F5F5F0]">
          <h2 className="text-6xl font-sans font-black mb-8 -ml-1 uppercase tracking-tighter opacity-10">Menu</h2>
          <div className="space-y-0 divide-y divide-black/10">
            {menuItems.map((item) => (
              <div key={item.name} className="flex items-start justify-between py-3 group hover:bg-black hover:text-[#F5F5F0] transition-colors px-2 -mx-2 cursor-default">
                <span className="font-sans font-bold uppercase tracking-tight text-lg">{item.name}</span>
                <span className="font-mono text-sm pt-1">${item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Hours */}
        <div className="border-b xl:border-b-0 border-r border-black p-6 bg-[#F5F5F0] flex flex-col">
          <h2 className="text-6xl font-sans font-black mb-12 -ml-1 uppercase tracking-tighter opacity-10">Time</h2>
          <div className="space-y-12">
            <div className="border-l-2 border-black pl-4">
              <h3 className="font-mono text-xs uppercase tracking-widest mb-2 text-gray-500">Weekdays</h3>
              <p className="font-sans font-black text-3xl uppercase leading-none">Thu — Fri</p>
              <p className="font-mono text-sm mt-1">16:00 — 23:00</p>
            </div>
            <div className="border-l-2 border-black pl-4">
              <h3 className="font-mono text-xs uppercase tracking-widest mb-2 text-gray-500">Weekend</h3>
              <p className="font-sans font-black text-3xl uppercase leading-none">Sat — Sun</p>
              <div className="font-mono text-sm mt-1 space-y-1">
                <p>12:00 — 16:00</p>
                <p>17:00 — 23:00</p>
              </div>
            </div>
          </div>


          {/* Retro Image Board */}
          <RetroSlideshow />
        </div>

        {/* Column 4: FAQ */}
        <div className="border-b xl:border-b-0 border-r border-black p-6 bg-[#F5F5F0] overflow-y-auto">
          <h2 className="text-6xl font-sans font-black mb-8 -ml-1 uppercase tracking-tighter opacity-10">Info</h2>
          <div className="space-y-8">
            {faqItems.map((item, i) => (
              <div key={item.question} className="group">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-mono text-xs text-black/40">0{i + 1}</span>
                  <h3 className="font-sans font-bold uppercase leading-none text-xl group-hover:underline decoration-2 underline-offset-2">{item.question}</h3>
                </div>
                <p className="font-mono text-xs leading-relaxed text-black/70 pl-6 border-l border-black/20">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
      <Toast message="This is a demo website concept created by Pema. Not an official site." duration={0} />
    </main >
  );
}
