import { ArrowRight } from 'lucide-react';
import { executionSteps } from '../data/content';

export default function ExecutionModel() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Engineered Compliance Execution Model
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A structured, six-phase approach to regulatory compliance
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {executionSteps.map((step, index) => (
            <div key={index}>
              <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center font-bold text-xl">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {step.title}
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Input
                        </span>
                        <p className="text-gray-700 mt-1">{step.input}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Output
                        </span>
                        <p className="text-gray-700 mt-1">{step.output}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Responsibility
                        </span>
                        <p className="text-gray-900 font-semibold mt-1">
                          {step.responsibility}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {index < executionSteps.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowRight className="text-gray-400" size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
