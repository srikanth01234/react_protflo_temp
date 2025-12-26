import { div } from "framer-motion/client";
import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div>
      <div className="border-b border-neutral-50 pb-4  mx-auto w-300 "></div>

      <section className="py-20 ">
        <motion.h1
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -100 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl font-extrabold text-center justify-center pb-10 text-neutral-50  "
        >
          About Me
        </motion.h1>

        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2 flex justify-center">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              transition={{ duration: 1.5 }}
              className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-2xl overflow-hidden bg-[#0f172a]"
            >
              <img
                src="../src/assets/about.jpg"
                alt="Srikanth"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          
          <div className="w-full lg:w-1/2 text-white text-center lg:text-left">
            <motion.h3
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="text-5xl sm:text-2xl font-semibold mt-4"
            >
              M Srikanth
            </motion.h3>

            <motion.p
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1.5 }}
              className="text-gray-300 mt-6 leading-relaxed max-w-xl"
            >
              I am a passionate React developer who enjoys building clean,
              responsive, and user-friendly web applications. I focus on writing
              maintainable, scalable code while following modern best practices.
              I enjoy turning complex ideas into simple, intuitive interfaces
              that feel smooth and engaging to use. I’m always learning new
              tools and techniques to improve performance, accessibility, and
              overall user experience. I take pride in crafting interfaces that
              are both visually appealing and technically solid.
            </motion.p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
