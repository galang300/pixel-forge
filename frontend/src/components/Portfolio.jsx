import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Portfolio = ({ data }) => {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our latest work showcasing innovative solutions in web development and machine learning.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {data.map((project, index) => (
            <Card
              key={project.id}
              className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden bg-white animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Project Image */}
              <div className="relative h-72 overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold">
                    {project.category}
                  </Badge>
                </div>

                {/* Hover Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-white rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-500">
                    <ExternalLink className="h-6 w-6 text-gray-900" />
                  </div>
                </div>
              </div>

              <CardContent className="p-8">
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs px-3 py-1 border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Technologies */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2 font-semibold">Technologies Used:</p>
                  <p className="text-sm text-gray-700">{project.technologies.join(' • ')}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
