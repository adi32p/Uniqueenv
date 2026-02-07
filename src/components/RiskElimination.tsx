import { AlertTriangle, Target, Shield, CheckCircle } from 'lucide-react';
import { riskElimination } from '../data/content';

export default function RiskElimination() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Risk Elimination & Proof
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Proactive compliance management for complex regulatory environments
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="text-gray-900" size={28} />
              <h3 className="text-2xl font-bold text-gray-900">
                Compliance Challenges We Solve
              </h3>
            </div>
            <div className="space-y-3">
              {riskElimination.challenges.map((challenge, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <CheckCircle className="text-gray-700 flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-gray-700">{challenge}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-gray-900" size={28} />
              <h3 className="text-2xl font-bold text-gray-900">
                Regulatory Scenarios We Handle
              </h3>
            </div>
            <div className="space-y-3">
              {riskElimination.scenarios.map((scenario, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <Shield className="text-gray-700 flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-gray-700">{scenario}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gray-900 text-white p-10 rounded-xl">
            <h3 className="text-2xl font-bold mb-4 text-center">
              Zero-Surprise Compliance Philosophy
            </h3>
            <p className="text-lg text-gray-300 text-center leading-relaxed">
              We believe compliance should never be a source of project delays or unexpected penalties.
              Our audit-ready approach ensures your organization maintains continuous regulatory certainty
              through proactive monitoring, systematic documentation, and authority-level coordination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
