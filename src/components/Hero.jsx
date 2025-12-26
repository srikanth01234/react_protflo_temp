import { image } from "framer-motion/client";
import { useState, useEffect } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

const container_y = (delay) => ({
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

const container_xy = (delay) => ({
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

const Profiles = [
  {
    name: "Srikanth M",
    image: "../src/assets/sri.jpg",
    skill: "React developer",
  },
  {
    name: "Srikanth M",
    image: "../src/assets/sri02.jpg",
    skill: "FullStack dev",
  },
  {
    name: "Srikanth M",
    image: "../src/assets/sri03.jpg",
    skill: "Chatbot developer",
  },
];

const getRandomProfile = () => {
  const index = Math.floor(Math.random() * Profiles.length);
  return Profiles[index];
};

const Hero = () => {
  const [Profile, setProfile] = useState(Profiles[0]);

  useEffect(() => {
    setProfile(getRandomProfile());
  }, []);

  return (
    <div>
      <section id="home" className="flex items-center hide-scrollbar">
        <div className="relative max-w-7xl mx-auto px-6 flex items-center">
          <div className="relative z-30 text-white max-w-xl">
            <motion.h1
              variants={container(0.5)}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl lg:text-7xl font-extralight leading-tight"
            >
              {Profile.name}
            </motion.h1>
            <motion.h2
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="text-2xl sm:text-3xl lg:text-6xl font-extrabold mt-2 text-black"
            >
              {Profile.skill}
            </motion.h2>
            <motion.p
              variants={container(1.5)}
              initial="hidden"
              animate="visible"
              className="text-gray-300 mt-4 sm:mt-6 max-w-md leading-relaxed"
            >
              I’m a results-driven software developer with experience building
              modern, scalable web applications. I value clean architecture,
              performance, and usability in every project I work on.
            </motion.p>
            <div className="m-4 -ml-1 flex gap-4 text-2xl">
              <motion.span
                variants={container_xy(1)}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    window.open("https://www.youtube.com/", "_blank")
  }
  className="cursor-pointer"
>
                {" "}
                <FaLinkedin />
              </motion.span>
              <motion.span
                variants={container_xy(1.3)}
                initial="hidden"
                animate="visible"
                                whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    window.open("https://github.com/srikanth01234/", "_blank")
  }
  className="cursor-pointer"
              >
                 {" "}
                <FaGithub />
              </motion.span>
              <motion.span
                variants={container_xy(1.6)}
                initial="hidden"
                animate="visible"
                                whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    window.open("https://www.instagram.com/", "_blank")
  }
  className="cursor-pointer"
              >
                {" "}
                <FaInstagram />{" "}
              </motion.span>
              <motion.span
                variants={container_xy(1.9)}
                initial="hidden"
                animate="visible"
                                whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
  onClick={() =>
    window.open("https://www.instagram.com/", "_blank")
  }
  className="cursor-pointer"
              >
                {" "}
                <FaSquareTwitter />{" "}
              </motion.span>
            </div>
          </div>

          <motion.div
            variants={container_y(1)}
            initial="hidden"
            animate="visible"
            className="relative z-10 ml-auto mt-10 lg:mt-0 lg:-ml-32"
          >
            <div className=" w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[520px] lg:h-[520px] bg-[#0f172a] rounded-full overflow-hidden ">
              <motion.img
                variants={container_y(1)}
                initial="hidden"
                animate="visible"
                src={Profile.image}
                alt="sri image"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
