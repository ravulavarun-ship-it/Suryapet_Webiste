import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* School Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              SR <span className="text-secondary">PRIME</span> School
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Suryapet — Setting benchmarks in quality education with a proven track record spanning over 50 years.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/Description-of-SR-Institutions-102537235609312/" },
                { Icon: Twitter, href: "https://twitter.com/sreduacdemy" },
                { Icon: Youtube, href: "https://youtu.be/a_5-frvChIc" },
                { Icon: Instagram, href: "https://www.instagram.com/sreducationalacademy/" }].
                map(({ Icon, href }) =>
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">

                    <Icon className="w-4 h-4" />
                  </a>
                )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Curriculum", path: "/curriculum" },
                { label: "Infrastructure", path: "/infrastructure" },
                { label: "Gallery", path: "/gallery" },
                { label: "Contact", path: "/contact" }].
                map((link) =>
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm text-white/70 hover:text-white transition-colors py-1">

                    {link.label}
                  </Link>
                )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-white/70">
                  H.no.3-266, Suryapet, Telangana 508214
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <div className="text-sm text-white/70">
                  <a href="tel:+919121307171" className="hover:text-white">9642422233 </a>
                  <span className="mx-2">|</span>
                  <a href="tel:+919154989351" className="hover:text-white">9573927070</a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:suryapetsrprimeschool@gmail.com" className="text-sm text-white/70 hover:text-white">suryapetsrprimeschool@gmail.com

                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 text-center text-sm text-white/50">
          © {new Date().getFullYear()} SR Prime School Suryapet. All Rights Reserved.
        </div>
      </div>
    </footer>);

}
