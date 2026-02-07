import { industries } from '../data/content';
import * as LucideIcons from 'lucide-react';

export default function Industries() {
  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon size={40} /> : null;
  };

  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Industries We Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deep regulatory expertise across diverse industrial sectors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-lg transition-all duration-300 text-center group"
            >
              <div className="text-gray-700 group-hover:text-gray-900 transition-colors mb-4 flex justify-center">
                {getIcon(industry.icon)}
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                {industry.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
