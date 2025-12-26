import React from 'react'
import { motion } from 'framer-motion';


const floating = (duration) => ({
  y: [10, -10],
  transition: {
    duration,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "linear",
  },
});


const Skills = () => {
  return (
    <div id='skill' >
        <div className="border-b border-neutral-50 pb-4  mx-auto w-300 " ></div>
    
    <section  className="py-20 ">
      <div className=" max-w-7xl mx-auto px-6">

        {/* SECTION HEADING */}
        <motion.h2 
        whileInView={{ opacity:1,y:0}}
    initial={{opacity:0,y:-100}}
    transition = {{duration : 1}}
        className="text-4xl font-extrabold text-white mb-16 text-center justify-center">
          Skills
        </motion.h2>

        {/* MAIN CONTENT */}
        <div className="flex flex-col lg:flex-row items-start gap-16">

          {/* LEFT SIDE - TEXT + SKILLS */}
          <div className="w-full lg:w-1/2 text-white">

            <motion.h3 
            whileInView={{ opacity:1,x:0}}
    initial={{opacity:0,x:-100}}
    transition = {{duration : 1}}
            className="text-xl font-semibold text-gray-300">
              Professional Skills
            </motion.h3>

            <motion.p 
            whileInView={{ opacity:1,x:0}}
    initial={{opacity:0,x:-100}}
    transition = {{duration : 1.3}}
            className="mt-4 text-gray-400 max-w-lg leading-relaxed">
              I work with modern web technologies to build scalable,
              responsive, and efficient applications with a strong
              focus on performance and user experience.
            </motion.p>

            {/* SKILLS GRID */}
            <motion.ul 
             whileInView={{ opacity:1,x:0}}
    initial={{opacity:0,x:-100}}
    transition = {{duration : 1.7}}
            className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              
              {[
  { name: "HTML", duration: 2 },
  { name: "CSS", duration: 1.5 },
  { name: "JavaScript", duration: 2 },
  { name: "React", duration: 1 },
  { name: "Python", duration: 2 },
  { name: "Django", duration: 1.5 },
  { name: "Flask", duration: 2 },
  { name: "Chatbot", duration: 1 },
  { name: "MongoDB", duration: 2 },
  { name: "PostgreSQL", duration: 1.5 },
  { name: "MySQL", duration: 2 },
].map((skills, index) => (
  <motion.li  
initial={{ y: -10 }}
  animate={floating(skills.duration)}
    key={index}
    className="bg-[#0f172a] inline-block text-center py-3 rounded-lg font-medium"
  >
    <motion.span>
  {skills.name}
</motion.span>
  </motion.li>
))}

            </motion.ul>

          </div>

           <motion.div  
           whileInView={{ opacity:1,x:0}}
    initial={{opacity:0,x:100}}
    transition = {{duration : 1}}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <img 
              src="../src/assets/skill.jpg"
              alt="Skills Illustration"
              className="max-w-sm w-full h-auto rounded-4xl"
            />
          </motion.div>

        </div>
      </div>
    </section>
    </div>
  );
};

export default Skills;
