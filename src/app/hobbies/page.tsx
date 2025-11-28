import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HobbiesPage() {
  const hobbies = [
    {
      name: "Watching Movies",
      description:
        "I enjoy watching movies as a way to relax, unwind, and explore different stories and perspectives.",
      icon: "/watching - icon.jpg",
    },
    {
      name: "Gaming",
      description:
        "Playing online game challenge my skills and gives me a fun escape after a long day.",
      icon: "/gaming - icon.jpg",
    },
    {
      name: "Cars",
      description:
        "I collect toy cars because I appreciate their designs and enjoy building a small collection over time.",
      icon: "/cars - icon.jpg",
    },
    {
      name: "Traveling",
      description:
        "Exploring new places and experiencing different cultures.",
      icon: "/nature - icon.jpg",
    },
  ];

  return (
    <section
      className="w-full py-20 px-6"
      style={{
        background: "linear-gradient(to bottom, #1A2A33, #0F1E25)",
      }}
    >
      <div className="max-w-5xl mx-auto">

        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-14"
          style={{
            background: "linear-gradient(to right, #2E3A45, #1AA6B7)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            My Interests
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            Things I love doing in my free time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {hobbies.map((hobby) => (
            <div
              key={hobby.name}
              className="rounded-3xl p-6 flex items-center gap-4
                         bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl"
            >
              <Image
                src={hobby.icon}
                alt={`${hobby.name} Icon`}
                width={60}
                height={60}
                className="rounded-full shadow-md"
              />

              <div>
                <h2 className="text-2xl font-bold text-white">{hobby.name}</h2>
                <p className="text-white/80 mt-1">{hobby.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
