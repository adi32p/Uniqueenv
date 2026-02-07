import { frameworkPillars } from '../data/content';

export default function ComplianceFramework() {
  return (
    <section id="framework" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The uniqueenv Compliance Framework
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A systematic approach to regulatory certainty
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {frameworkPillars.map((pillar, index) => (
            <div
              key={index}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/20">
                <span className="text-2xl font-bold">{index + 1}</span>
              </div>
              <h3 className="text-lg font-bold mb-3">
                {pillar.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
