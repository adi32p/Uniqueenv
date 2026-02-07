import { verticals } from '../data/content';
import * as LucideIcons from 'lucide-react';

export default function ComplianceVerticals() {
  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName];
    return Icon ? <Icon size={32} /> : <LucideIcons.Factory size={32} />;
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Compliance Business Verticals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive regulatory solutions across the full spectrum of industrial and engineering compliance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {verticals.map((vertical, index) => (
            <div
              key={index}
              className="group bg-gray-50 p-8 rounded-xl border border-gray-200 hover:border-gray-900 hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-6 text-gray-700 group-hover:text-gray-900 transition-colors">
                {getIcon(vertical.icon)}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {vertical.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {vertical.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
