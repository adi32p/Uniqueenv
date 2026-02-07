import { X, Check } from 'lucide-react';
import { comparison } from '../data/content';

export default function ComparisonTable() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Sets Us Apart
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Typical Consultants vs uniqueenv
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900 text-white">
                  {comparison.headers.map((header, index) => (
                    <th
                      key={index}
                      className="px-6 py-4 text-left font-semibold"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {row[0]}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <div className="flex items-center gap-2">
                        <X size={16} className="text-red-500 flex-shrink-0" />
                        <span>{row[1]}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-medium">
                      <div className="flex items-center gap-2">
                        <Check size={16} className="text-green-600 flex-shrink-0" />
                        <span>{row[2]}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
