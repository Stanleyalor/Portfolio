'use client'

import { Mail, MapPin, Phone, Send } from 'lucide-react'
import React from 'react'
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa'

const contact = () => {
  return (
    <div className=''>

      {/* contact me  section */}
      <div id="contact" className="text-center scroll-mt-30 py-10 lg:py-0">
        <h2 className="text-3xl font-bold text-gray">Contact Me</h2>
        <p className="max-w-7xl mx-auto px-10 lg:px-2 text-white mt-2 lg:w-[50%] mx-auto text-[18px] lg:text-[24px]">
          I’m open to new opportunities, collaborations, and conversations.
          Feel free to reach out and let’s see how we can work together.
        </p>
      </div>

      <section className="w-full flex items-center justify-center py-10 px-4 relative z-10">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-6">
          {/* leftcard*/}
          <div className="rounded-xl p-6 flex flex-col gap-5 shadow-lg border ">
            <h2 className="text-2xl font-semibold text-white">
              Get In Touch
            </h2>
            <p className="text-gray-300">
              I'm available for freelance projects, full-time opportunities,
              and exciting collaborations. Whether you have a project in
              mind or just want to chat about technology, I'd love to hear
              from you!
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">
                  stanlyalor.sa@gmail.com
                </span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-300">+234 806 711 9776</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300">Lagos, Nigeria</span>
              </div>
            </div>

            <div className="flex gap-3 pt-3">
              <div className="flex gap-4 mt-6 relative z-10">
                {[
                  {
                    icon: <FaGithub />,
                    link: "https://github.com/stanlysa",
                  },
                  {
                    icon: <FaLinkedinIn />,
                    link: "https://www.linkedin.com/in/stephanielor-1b913624a/",
                  },
                  { icon: <FaTwitter />, link: "https://x.com/kkamala_" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full
                                border border-white/10 text-gray-400
                                hover:border-emerald-400 hover:text-emerald-400
                                transition"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className=" rounded-xl p-6 shadow-lg border">
            <h2 className="text-2xl font-semibold text-white">
              Send Me a Message
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              I'll respond within 24 hours
            </p>

            <form
              action="https://formspree.io/f/xjgnyryl"
              method="POST"
              className="space-y-4"
            >
              <div className="flex gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="your.email@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                  required
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="What's this about?"
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                required
              />

              <textarea
                name="message"
                placeholder="Tell me about your project or just say hello!"
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white h-32 resize-none outline-none"
                required
              />

              <button
                type="submit"
                className="p-3 rounded-md w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground text-white"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default contact