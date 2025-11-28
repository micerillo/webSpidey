"use client";

import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function HomePage() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-between px-20"
      style={{
        background: "linear-gradient(to right, #001f3f, #003f5c, #005f7f)",
      }}
    >
      <div className="text-left max-w-xl">
        <h2 className="text-6xl font-bold text-white mb-3">Hello, It's Me</h2>

        <h1 className="text-4xl font-semibold text-white mb-3">Mikaela Cerillo</h1>

        <h2 className="text-3xl font-semibold text-white mb-6">
          And I'm an{" "}
          <span className="text-cyan-300">
            <TypeAnimation
              sequence={[
                "Aspiring Web Developer",
                1500,
                "Game Developer",
                1500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </span>
        </h2>

        <p className="text-gray-300 leading-relaxed max-w-md mb-6">
          I am passionate about building beautiful, functional, and modern websites.
          Currently studying BSIT and continuously improving my skills.
        </p>

        <div className="flex space-x-4 mb-8">
          <a href="https://facebook.com" target="_blank">
            <FaFacebook className="text-3xl hover:text-cyan-300 transition" />
          </a>
          <a href="https://instagram.com" target="_blank">
            <FaInstagram className="text-3xl hover:text-cyan-300 transition" />
          </a>
          <a href="https://tiktok.com" target="_blank">
            <FaTiktok className="text-3xl hover:text-cyan-300 transition" />
          </a>
        </div>

        <a
          href="/about"
          className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-full shadow-lg hover:bg-cyan-300 transition"
        >
          More About Me
        </a>
      </div>

      <div className="relative">
        <div className="w-[400px] h-[400px] rounded-full p-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-pulse">
          <Image
            src="/profile.jpg"
            alt="Profile"
            width={400}
            height={400}
            className="rounded-full border-4 border-white shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}