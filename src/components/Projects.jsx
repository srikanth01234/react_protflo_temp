import React from 'react'
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <div id='project'  >
       <div className="border-b border-neutral-50 pb-4  mx-auto w-300 " ></div>
   
    <section className="py-20 ">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <motion.h2  whileInView={{ opacity:1,y:0}}
    initial={{opacity:0,y:-100}}
    transition = {{duration : 1}} className="text-4xl font-extrabold text-white mb-16 text-center justify-center">
          Projects
        </motion.h2>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          {[
            "../src/assets/project01.jpg",
            "../src/assets/project02.jpg",
            "../src/assets/project03.png",
            "../src/assets/project04.jpg",
            "../src/assets/project05.jpg",
            "../src/assets/project06.jpg",
          ].map((img, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden bg-[#0f172a]"
            >
              <img
                src={img}
                alt="img"
                className="w-full h-full object-cover"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
     </div>
  );
};

export default Projects;
