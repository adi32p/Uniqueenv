import { ArrowRight, Calendar } from 'lucide-react';
import { finalCTA } from '../data/content';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 md:p-16 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {finalCTA.headline}
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              {finalCTA.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="group px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-300 font-semibold flex items-center gap-2">
                {finalCTA.primaryCTA}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/10 text-white border-2 border-white/30 rounded-lg hover:bg-white/20 transition-colors font-semibold flex items-center gap-2">
                <Calendar size={20} />
                {finalCTA.secondaryCTA}
              </button>
            </div>

            <p className="text-sm text-gray-400">
              {finalCTA.microcopy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
