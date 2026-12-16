"use client";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import UIUXCallout from "@/components/sections/UIUXCallout";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Leadership from "@/components/sections/Leadership";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <UIUXCallout />
        <Research />
        <Skills />
        <Achievements />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
