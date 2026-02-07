import { targetRoles } from '../data/content';

export default function TargetRoles() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by teams responsible for zero-failure execution
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {targetRoles.map((role) => (
            <div
              key={role}
              className="px-6 py-3 bg-gray-100 text-gray-800 rounded-full font-medium border border-gray-200 hover:bg-gray-900 hover:text-white transition-colors duration-300"
            >
              {role}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
