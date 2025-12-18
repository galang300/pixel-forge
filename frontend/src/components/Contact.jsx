import React from 'react';
import { Phone, Instagram, Mail } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Contact = ({ data }) => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have a project in mind? Get in touch and let's create something amazing.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Phone */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-8 text-center">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Phone</h3>
              <div className="space-y-2">
                {data.phones.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone}`}
                    className="block text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Instagram */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-8 text-center">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Instagram className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Instagram</h3>
              <a
                href={`https://instagram.com/${data.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                {data.instagram}
              </a>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-8 text-center">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Email</h3>
              <a
                href={`mailto:${data.email}`}
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                {data.email}
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-white/20">
          <p className="text-gray-400">
            © 2025 PixelForge. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
