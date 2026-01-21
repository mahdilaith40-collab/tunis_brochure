import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  FlipHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { pages } from "./data";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [imageSlideIndex, setImageSlideIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Auto-advance image slider
  useEffect(() => {
    const timer = setInterval(() => {
      setImageSlideIndex((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const readText = (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-GB";
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const stopEverything = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const nextPage = () => {
    if (currentPage < 6) {
      setDirection(1);
      setCurrentPage(currentPage + 1);
      stopEverything();
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(currentPage - 1);
      stopEverything();
    }
  };

  const pageVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      rotateY: direction > 0 ? -45 : 45,
    }),
  };

  // Content for each page

  const currentPageData = pages[currentPage];

  return (
    <div className="fixed inset-0 bg-[#f4f1ea] flex items-center justify-center font-sans overflow-hidden">
      <style>{`
        .perspective-3000 { perspective: 3000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>

      {/* Background Decor */}
      <div className="absolute top-10 left-10 opacity-5 pointer-events-none select-none z-0">
        <h1 className="text-[15vw] font-serif font-black text-[#0F4C81] leading-none">
          TUNISIA
        </h1>
      </div>

      <div className="relative w-[95vw] sm:w-[90vw] md:w-[900px] h-[50vh] sm:h-[60vh] md:h-[600px] perspective-3000 z-10">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <motion.div
              className="w-full h-full preserve-3d relative cursor-pointer touch-none select-none"
              animate={{
                rotateY: isFlipped ? 180 : isOpen ? -10 : -30,
                rotateX: isOpen ? 0 : 5,
              }}
              transition={{ duration: 1.2, ease: "circOut" }}
              onClick={() => !isOpen && setIsOpen(true)}
              onTouchEnd={() => !isOpen && setIsOpen(true)}
            >
              {/* THE FRONT SIDE OF BROCHURE */}
              <div className="absolute inset-0 preserve-3d backface-hidden" style={{ opacity: isFlipped ? 0 : 1 }}>
                {/* LEFT WING (Cover) */}
                <motion.div
                  className="absolute left-0 w-1/3 h-full bg-white shadow-xl origin-right preserve-3d border-r border-gray-100 z-20"
                  animate={{ rotateY: isOpen ? -150 : 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  {/* FRONT OF LEFT WING (Actual Cover) */}
                  <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 bg-white border border-gray-200">
                    <h2 className="text-4xl font-serif font-black text-[#0F4C81] mb-2 text-center">
                      TUNISIA
                    </h2>
                    <div className="w-12 h-1 bg-[#B8860B] mb-6" />
                    <p className="text-xs tracking-widest uppercase text-gray-400 font-bold text-center">
                      Jewel of the Mediterranean
                    </p>
                    <div className="mt-12 w-full h-48 bg-gray-100 rounded overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1589100063110-3949f6974163?auto=format&fit=crop&q=80&w=400"
                        className="w-full h-full object-cover"
                        alt="Tunisia"
                      />
                    </div>
                    <p className="mt-8 text-xs italic text-gray-400 animate-pulse">
                      Click to open brochure
                    </p>
                  </div>
                  {/* BACK OF LEFT WING (Inside Left) */}
                  <div
                    className="absolute inset-0 bg-[#fafafa] flex flex-col justify-center p-8 border border-gray-200 cursor-pointer select-none"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      readText(
                        `${currentPageData.front.leftTitle}. ${currentPageData.front.leftText}`
                      );
                    }}
                  >
                    <h3
                      className={`text-2xl font-serif font-bold text-[#0F4C81] mb-4 uppercase tracking-tighter transition-all ${
                        isSpeaking ? "scale-105" : ""
                      }`}
                    >
                      {currentPageData.front.leftTitle}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed italic">
                      "{currentPageData.front.leftText}"
                    </p>
                    <div className="mt-6 h-32 bg-gray-200 rounded overflow-hidden">
                      <img
                        src={currentPageData.front.leftImage}
                        className="w-full h-full object-cover"
                        alt={currentPageData.front.leftTitle}
                      />
                    </div>
                    <p className="text-[9px] text-gray-400 text-center mt-3 uppercase tracking-wider">
                      Double-click to listen
                    </p>
                  </div>
                </motion.div>

                {/* CENTER PANEL (Front with Image Slider) */}
                <div className="absolute left-1/3 w-1/3 h-full bg-gradient-to-br from-[#0F4C81] to-[#1a5fa0] shadow-2xl z-10 border-x border-gray-100 flex flex-col">
                  <div
                    className="flex-grow relative overflow-hidden cursor-pointer"
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      readText(
                        `${currentPageData.front.centerTitle}. ${currentPageData.front.centerText}`
                      );
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={imageSlideIndex}
                        src={
                          currentPageData.front.centerImages[imageSlideIndex]
                        }
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.8 }}
                        className="w-full h-full object-cover"
                        alt="Tunisia"
                      />
                    </AnimatePresence>

                    {/* Image overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Slide indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                      {currentPageData.front.centerImages.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            setImageSlideIndex(idx);
                          }}
                          className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                            idx === imageSlideIndex
                              ? "bg-white w-6"
                              : "bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    className="p-6 bg-gradient-to-r from-[#0F4C81] to-[#1a5fa0] text-white cursor-pointer select-none"
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      readText(
                        `${currentPageData.front.centerTitle}. ${currentPageData.front.centerText}`
                      );
                    }}
                  >
                    <h3
                      className={`text-lg font-serif font-bold mb-2 text-center transition-all ${
                        isSpeaking ? "scale-105" : ""
                      }`}
                    >
                      {currentPageData.front.centerTitle}
                    </h3>
                    <p className="text-xs leading-tight text-center opacity-90">
                      {currentPageData.front.centerText}
                    </p>
                    <p className="text-[9px] text-white/60 text-center mt-3 uppercase tracking-wider">
                      Double-click to listen
                    </p>
                  </div>
                </div>

                {/* RIGHT WING (Fold) */}
                <motion.div
                  className="absolute right-0 w-1/3 h-full bg-white shadow-xl origin-left preserve-3d border-l border-gray-100 z-20"
                  animate={{ rotateY: isOpen ? 150 : 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                >
                  {/* FRONT OF RIGHT WING (Inside Right) */}
                  <div
                    className="absolute inset-0 p-8 flex flex-col justify-center backface-hidden bg-[#fafafa] border border-gray-200 cursor-pointer select-none"
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      readText(
                        `${currentPageData.front.rightTitle}. ${currentPageData.front.rightText}`
                      );
                    }}
                  >
                    <h3
                      className={`text-2xl font-serif font-bold text-[#DAA520] mb-4 uppercase tracking-tighter text-center md:text-left transition-all ${
                        isSpeaking ? "scale-105" : ""
                      }`}
                    >
                      {currentPageData.front.rightTitle}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed italic text-center md:text-left">
                      "{currentPageData.front.rightText}"
                    </p>
                    <div className="mt-6 h-32 bg-gray-200 rounded overflow-hidden">
                      <img
                        src={currentPageData.front.rightImage}
                        className="w-full h-full object-cover"
                        alt={currentPageData.front.rightTitle}
                      />
                    </div>
                    <p className="text-[9px] text-gray-400 text-center mt-3 uppercase tracking-wider">
                      Double-click to listen
                    </p>
                  </div>
                  {/* BACK OF RIGHT WING (Inside Back panel) */}
                  <div
                    className="absolute inset-0 bg-white flex flex-col items-center justify-center p-8 border border-gray-200"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <p className="text-xs text-gray-400 font-serif italic text-center">
                      Page {currentPage + 1} of {pages.length}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* THE BACK SIDE OF BROCHURE */}
              <div
                className="absolute inset-0 preserve-3d backface-hidden"
                style={{ transform: "rotateY(180deg)", opacity: isFlipped ? 1 : 0 }}
              >
                <div className="absolute inset-0 flex">
                  {/* Left Back Panel */}
                  <div
                    className="w-1/3 h-full bg-white border border-gray-200 p-8 flex flex-col justify-center items-center cursor-pointer select-none"
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      readText(
                        `${currentPageData.back.leftTitle}. ${currentPageData.back.leftText}`
                      );
                    }}
                  >
                    <h3
                      className={`text-2xl font-serif font-bold text-[#0F4C81] mb-4 uppercase tracking-tighter transition-all ${
                        isSpeaking ? "scale-105" : ""
                      }`}
                    >
                      {currentPageData.back.leftTitle}
                    </h3>
                    <p className="text-xs text-center text-gray-600 italic leading-relaxed">
                      {currentPageData.back.leftText}
                    </p>
                    <div className="mt-4 w-full h-40 bg-gray-100 rounded overflow-hidden">
                      <img
                        src={currentPageData.back.leftImage}
                        className="w-full h-full object-cover"
                        alt={currentPageData.back.leftTitle}
                      />
                    </div>
                    <p className="text-[9px] text-gray-400 text-center mt-3 uppercase tracking-wider">
                      Double-click to listen
                    </p>
                  </div>
                  {/* Center Back Panel (Image Slider) */}
                  <div className="w-1/3 h-full bg-gradient-to-br from-[#DAA520] to-[#B8860B] border-x border-gray-100 flex flex-col">
                    <div
                      className="flex-grow relative overflow-hidden cursor-pointer"
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        readText(
                          `${currentPageData.back.centerTitle}. ${currentPageData.back.centerText}`
                        );
                      }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={imageSlideIndex}
                          src={
                            currentPageData.back.centerImages[imageSlideIndex]
                          }
                          initial={{ opacity: 0, x: 100 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ duration: 0.6 }}
                          className="w-full h-full object-cover"
                          alt="Tunisia"
                        />
                      </AnimatePresence>

                      {/* Image overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {/* Slide indicators */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {currentPageData.back.centerImages.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setImageSlideIndex(idx);
                            }}
                            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                              idx === imageSlideIndex
                                ? "bg-white w-6"
                                : "bg-white/50"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div
                      className="p-6 bg-gradient-to-r from-[#DAA520] to-[#B8860B] text-white cursor-pointer select-none"
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        readText(
                          `${currentPageData.back.centerTitle}. ${currentPageData.back.centerText}`
                        );
                      }}
                    >
                      <h3
                        className={`text-lg font-serif font-bold mb-2 text-center transition-all ${
                          isSpeaking ? "scale-105" : ""
                        }`}
                      >
                        {currentPageData.back.centerTitle}
                      </h3>
                      <p className="text-xs leading-tight text-center opacity-90">
                        {currentPageData.back.centerText}
                      </p>
                      <p className="text-[9px] text-white/60 text-center mt-3 uppercase tracking-wider">
                        Double-click to listen
                      </p>
                    </div>
                  </div>
                  {/* Right Back Panel (Back Cover) */}
                  <div className="w-1/3 h-full bg-white border border-gray-200 p-8 flex flex-col items-center justify-center">
                    <div className="text-center">
                      <h4 className="text-xl font-serif font-bold text-[#0F4C81] mb-2">
                        {currentPageData.back.rightTitle}
                      </h4>
                      <div className="w-8 h-0.5 bg-[#B8860B] mx-auto mb-4" />
                      <p className="text-[10px] text-gray-500 mb-6 font-mono tracking-tighter">
                        {currentPageData.back.rightText}
                      </p>
                      <Button
                        size="sm"
                        className="bg-[#0F4C81] text-white rounded-none w-full cursor-pointer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Book Journey
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Controls */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-none bg-white/80 backdrop-blur-sm cursor-pointer border-[#0F4C81]/20 text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-1 h-auto w-full sm:w-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(!isFlipped);
                    stopEverything();
                  }}
                >
                  <FlipHorizontal className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4 inline" />
                  <span className="hidden sm:inline">{isFlipped ? "View Front" : "View Back"}</span>
                  <span className="sm:hidden">{isFlipped ? "Front" : "Back"}</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-none bg-white/40 backdrop-blur-sm cursor-pointer text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-1 h-auto w-full sm:w-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                    setIsFlipped(false);
                    stopEverything();
                  }}
                >
                  <RotateCcw className="mr-1 sm:mr-2 h-3 sm:h-4 w-3 sm:w-4 inline" /> <span className="hidden sm:inline">Reset</span>
                </Button>
              </div>

              {/* Page Navigation */}
              <div className="flex items-center gap-2 sm:gap-3 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-[#0F4C81]/20">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 sm:h-8 sm:w-8 p-0 rounded-full cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevPage();
                  }}
                  disabled={currentPage === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <span className="text-xs font-medium text-[#0F4C81] min-w-[50px] sm:min-w-[60px] text-center">
                  {currentPage + 1} / {pages.length}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 sm:h-8 sm:w-8 p-0 rounded-full cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextPage();
                  }}
                  disabled={currentPage === pages.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
