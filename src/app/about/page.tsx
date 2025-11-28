import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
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
            About Me
          </h1>
        </div>

        <Card
          className="rounded-3xl shadow-2xl p-8 mb-16 bg-white/20 backdrop-blur-xl
                     border border-white/30"
        >
          <CardContent className="space-y-6 text-lg leading-relaxed text-gray-100">
            <p>
              I am a BSIT student passionate about technology, creativity, and
              continuous learning. I love improving my skills in programming,
              UI/UX design, and building projects that solve real-world problems.
            </p>

            <p>
              My current focus is creating practical web applications that balance
              good design and strong functionality. Studying Human-Computer
              Interaction helps me design meaningful and user-centered digital
              experiences.
            </p>

            <p>
              My goal is to become a versatile developer who can design, build,
              and improve systems that make everyday tasks easier for people.
            </p>
          </CardContent>
        </Card>

        <h2 className="text-3xl font-bold text-white mb-6 text-center drop-shadow-md">
          The only subscription I haven't canceled
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div className="bg-white/20 backdrop-blur-xl shadow-xl 
                          rounded-3xl p-4 border border-white/30">
            <Image
              src="/family.jpg"
              alt="Family"
              width={600}
              height={400}
              className="rounded-xl object-cover w-full h-64"
            />
            <p className="text-center mt-3 text-xl font-semibold text-white">
              Family
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-xl shadow-xl 
                          rounded-3xl p-4 border border-white/30">
            <Image
              src="/friends.jpeg"
              alt="Friends"
              width={600}
              height={400}
              className="rounded-xl object-cover w-full h-64"
            />
            <p className="text-center mt-3 text-xl font-semibold text-white">
              Friends
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}