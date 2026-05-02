import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Header from "./components/site/Header";
import Marquee from "./components/site/Marquee";
import Hero from "./components/site/Hero";
import About from "./components/site/About";
import Work from "./components/site/Work";
import Skills from "./components/site/Skills";
import Press from "./components/site/Press";
import Education from "./components/site/Education";
import Contact from "./components/site/Contact";
import Footer from "./components/site/Footer";
import { ChapterDivider, MarigoldGarland, MatchboxBanner } from "./components/site/Ornaments";

const Home = () => {
  useEffect(() => {
    document.body.classList.add("vintage-body");
    return () => document.body.classList.remove("vintage-body");
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <Marquee />
      <main>
        <Hero />
        <MarigoldGarland />
        <About />
        <MatchboxBanner />
        <Work />
        <ChapterDivider label="THE TOOLBOX" hindi="औजार" />
        <Skills />
        <Press />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
