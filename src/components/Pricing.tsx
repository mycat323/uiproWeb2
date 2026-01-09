import React from 'react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$30',
    period: 'per month',
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 10 team members',
      'Basic roadmap planning',
      '5 GB storage',
      'Email support',
      'Core integrations',
    ],
  },
  {
    name: 'Professional',
    price: '$80',
    period: 'per month',
    description: 'For growing teams that need more power',
    features: [
      'Up to 50 team members',
      'Advanced roadmap & sprint planning',
      '100 GB storage',
      'Priority support',
      'All integrations',
      'Custom workflows',
      'Analytics & reports',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'For large organizations with custom needs',
    features: [
      'Unlimited team members',
      'Everything in Professional',
      'Unlimited storage',
      'Dedicated success manager',
      'SSO & advanced security',
      'Custom integrations',
      'SLA guarantee',
      'On-premise option',
    ],
  },
];

const Pricing: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your team. All plans include a 14-day free trial.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105 border-4 border-indigo-600'
                  : 'bg-gray-50 text-gray-900 border-2 border-gray-200'
              }`}
            >
              {tier.highlighted && (
                <div className="text-center mb-4">
                  <span className="bg-yellow-400 text-indigo-900 px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-lg ml-2">{tier.period}</span>}
              </div>
              <p
                className={`mb-6 ${
                  tier.highlighted ? 'text-gray-100' : 'text-gray-600'
                }`}
              >
                {tier.description}
              </p>
              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold mb-6 transition-all ${
                  tier.highlighted
                    ? 'bg-white text-indigo-600 hover:bg-gray-100'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {tier.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
              </button>
              <ul className="space-y-3">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
