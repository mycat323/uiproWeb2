import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '📊',
    title: 'Roadmap Planning',
    description: 'Visualize your product roadmap with intuitive timelines and milestones. Keep everyone aligned on priorities.',
  },
  {
    icon: '🎯',
    title: 'Sprint Management',
    description: 'Plan and execute sprints efficiently with drag-and-drop boards, backlog refinement, and velocity tracking.',
  },
  {
    icon: '📈',
    title: 'Analytics & Insights',
    description: 'Make data-driven decisions with real-time dashboards, custom reports, and performance metrics.',
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    description: 'Communicate seamlessly with built-in chat, comments, mentions, and file sharing capabilities.',
  },
  {
    icon: '🔗',
    title: 'Integrations',
    description: 'Connect with your favorite tools like Slack, GitHub, Jira, and 100+ other apps.',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-level encryption, SSO, role-based access control, and compliance with SOC 2 and GDPR.',
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to Ship Faster
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help product teams build better products together.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
