import React from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div id="contact" className="overflow-y-hidden">
      <div className="border-b border-neutral-50 pb-4  mx-auto w-300 "></div>

      <section  className="py-20  ">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          {/* SECTION HEADING */}
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 1 }}
            className="text-4xl font-extrabold text-white mb-12"
          >
            Contact
          </motion.h2>

          {/* CONTACT FORM */}
          <form className="w-full max-w-md  p-8 rounded-xl">
            {/* NAME */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="mb-4"
            >
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 rounded-md bg-transparent border border-neutral-100 text-white focus:outline-none focus:border-blue-500"
              />
            </motion.div>

            {/* EMAIL */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="mb-4"
            >
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-md bg-transparent border border-neutral-100 text-white focus:outline-none focus:border-blue-500"
              />
            </motion.div>

            {/* MESSAGE */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="mb-6"
            >
              <textarea
                rows="4"
                placeholder="Message"
                className="w-full px-4 py-3 rounded-md bg-transparent border border-neutral-100 text-white focus:outline-none focus:border-blue-500 resize-none"
              ></textarea>
            </motion.div>

            {/* SUBMIT BUTTON */}
            <motion.button
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition"
            >
              Enter
            </motion.button>
          </form>
        </div>
      </section>
      <div className="bg-black w-full h-50">
        <div className="text-3xl text-white font-bold text-center justify-center pt-4">
          Srikanth M
        </div>
        <div className="m-4 -ml-1 flex gap-10 text-2xl text-white  text-center justify-center pt-5  ">
          <motion.span
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.5 }}
          >
            {" "}
            <FaLinkedin />{" "}
          </motion.span>
          <motion.span
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.8 }}
          >
            {" "}
            <FaGithub />{" "}
          </motion.span>
          <motion.span
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 1.1 }}
          >
            {" "}
            <FaInstagram />{" "}
          </motion.span>
          <motion.span
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -100 }}
            transition={{ duration: 1.4 }}
          >
            {" "}
            <FaSquareTwitter />{" "}
          </motion.span>
        </div>
        <div>
          <p className="text-white text-center justify-center pb-4 ">
            +91 8870389520
          </p>
          <p className="text-white text-center justify-center pb-4 ">
            Srikanth@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
