import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat py-10 px-4"
      style={{
        backgroundImage: "url('/spiderco.jpg')",
      }}
    >
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-md p-7 rounded-xl shadow-xl">
        <h1 className="text-4xl font-bold mb-6">Contact Me</h1>

        <Card className="p-6 bg-white/50">
          <CardContent className="space-y-4">
            <Input placeholder="Mikaela Cerillo" />
            <Input placeholder="mikay1235@gmail.com" type="email" />
            <Input placeholder="09815138565" type="text" />
            <Textarea placeholder="Your Message" className="h-20" />

            <Button className="w-full">Send Message</Button>
          </CardContent>
        </Card>

        <div className="mt-6 text-center text-sm opacity-70">
          <p>You can also email me here:</p>
          <p className="font-semibold">micerillo@gbox.ncf.edu.ph</p>
        </div>
      </div>
    </div>
  );
}
