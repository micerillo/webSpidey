import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function EducationPage() {
  const education = [
    {
      level: "College",
      school: "Naga College Foundation Inc.",
      year: "2024 – 2025 Present",
      course: "Bachelor of Science in Information Technology",
    },
    {
      level: "Senior High School",
      school: "Camarines Sur National High School",
      year: "2022 – 2024",
      track: "Food Processing",
    },
    {
      level: "Junior High School",
      school: "Camarines Sur National High School",
      year: "2018 – 2022",
    },
  ];

  return (
  <div
    className="min-h-screen w-full bg-cover bg-center bg-no-repeat py-10 px-4"
    style={{
      backgroundImage: "url('/spidey.jpg')",
    }}
  >
    <div className="max-w-3xl mx-auto bg-white/40 backdrop-blur-md p-6 rounded-xl shadow-lg">
      <h1 className="text-4xl font-bold mb-6">Education</h1>

      <div className="space-y-4">
        {education.map((item, index) => (
          <Card key={index} className="p-4 bg-white/10">
            <CardContent>
              <h2 className="text-xl font-semibold">{item.level}</h2>
              <p className="font-medium">{item.school}</p>
              <p className="text-sm opacity-60">{item.year}</p>
              {item.course && <p className="mt-1 text-sm">{item.course}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);
}