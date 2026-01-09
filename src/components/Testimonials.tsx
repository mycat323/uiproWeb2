import React from 'react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "This tool completely transformed how our team manages products. We shipped 3x faster in the first quarter after switching.",
    author: 'Sarah Chen',
    role: 'VP of Product',
    company: 'TechFlow Inc',
    avatar: '👩‍💼',
  },
  {
    quote:
      "The best product management tool we've used. The integrations saved us countless hours of manual work.",
    author: 'Michael Rodriguez',
    role: 'Engineering Manager',
    company: 'DevScale',
    avatar: '👨‍💻',
  },
  {
    quote:
      "Finally, a tool that actually helps us stay organized without adding complexity. Our stakeholders love the transparency.",
    author: 'Emily Watson',
    role: 'Product Director',
    company: 'InnovateCo',
    avatar: '👩‍🚀',
  },
  {
    quote:
      "The analytics features give us insights we never had before. We make better decisions backed by real data.",
    author: 'David Kim',
    role: 'Head of Product',
    company: 'DataPro',
    avatar: '👨‍💼',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Loved by Product Teams Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of teams who have transformed their product management workflow.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="flex items-start mb-4">
                <div className="text-indigo-600 text-4xl mr-2">"</div>
                <p className="text-gray-700 text-lg italic leading-relaxed">
                  {testimonial.quote}
                </p>
              </div>
              <div className="flex items-center mt-6">
                <div className="text-4xl mr-4">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <div className="flex justify-center items-center space-x-8 text-gray-400">
            <div className="text-2xl font-bold">Trusted by 10,000+ teams</div>
            <div className="text-xl">★★★★★</div>
            <div className="text-lg">4.9/5 rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
