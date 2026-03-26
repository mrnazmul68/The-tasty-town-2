import React from 'react';
import { FiMapPin, FiMessageSquare } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const socialLinks = [
  { name: 'Facebook', icon: FaFacebookF, href: '#' },
  { name: 'Instagram', icon: FaInstagram, href: '#' },
  { name: 'YouTube', icon: FaYoutube, href: '#' },
];

const Contact = () => {
  return (
    <section id="contact-us" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mb-8 space-y-3 sm:mb-10">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
          Contact
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl">Visit, follow, or send a review</h2>
        <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Stay connected with the shop, find the location easily, and send your message
          or review directly from here.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="mb-5 flex items-center gap-3 text-orange-400">
            <FiMessageSquare className="text-xl" />
            <h3 className="text-xl font-semibold text-white">Review & Message</h3>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
            />
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
            />
            <textarea
              rows="5"
              placeholder="Write your review or message"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-slate-500 focus:border-orange-500"
            />
            <div className="flex justify-center">
              <button
                type="submit"
                className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-orange-400 text-center"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-orange-400">
              <FiMapPin className="text-xl" />
              <h3 className="text-xl font-semibold text-white">Location</h3>
            </div>
            <p className="text-sm leading-7 text-slate-300 sm:text-base">
              Khila Uttorbazar, Monohorgong, Comilla
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Social Media</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-3 text-sm font-medium transition-colors duration-200 hover:border-orange-500 hover:text-orange-400"
                >
                  <link.icon className="text-base" />
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
        Copyright {'\u00A9'} Tasty Town Shop. All rights reserved.
      </div>
    </section>
  );
};

export default Contact;
