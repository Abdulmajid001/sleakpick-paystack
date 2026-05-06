"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaAngleDown } from "react-icons/fa6";

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);
  const containerRef = useRef(null);

  // ✅ Close accordion when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div ref={containerRef}>
      {faqs.map((section, sectionIndex) => (
        <div key={sectionIndex} className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            {section.category}
          </h2>

          <div className="space-y-4">
            {section.questions.map((item, index) => {
              const questionIndex = `${sectionIndex}-${index}`;
              const isOpen = openIndex === questionIndex;
              return (
                <motion.div
                  key={questionIndex}
                  layout
                  className={`bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-200 border ${
                    isOpen ? "border-black/10" : "border-transparent"
                  }`}
                >
                  <button
                    onClick={() => toggleQuestion(questionIndex)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center"
                  >
                    <span className="text-xl font-medium text-gray-900">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-gray-500 text-2xl font-light select-none"
                    >
                      <FaAngleDown className="text-xl" />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-700 text-xl leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
