// Unified high-contrast icon styles (Option 1)
const iconClass = 'w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-md';
const smallIconClass = 'w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm shadow-md';
// On the blue sidebar, invert for contrast
const smallIconOnBlueClass = 'w-6 h-6 bg-white rounded-full flex items-center justify-center text-gray-900 text-sm shadow-md';

// Updated PersonaSection with fixed icon contrast
const PersonaSectionFixedIcons = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Who We're Designing For
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Real people, real challenges, real solutions
          </p>
        </div>

        {/* Persona Card - Dark theme optimized */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          <div className="md:flex">
            {/* Left Column - Profile with Image */}
            <div className="md:w-1/3 bg-gradient-to-b from-blue-600 to-blue-700 p-8 text-white">
              <div className="text-center">
                {/* Avatar - Using your first image */}
                <div className="w-48 h-48 mx-auto mb-6 bg-white rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src="/images/ben-kling-solo.png" 
                    alt="Ben Kling"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">Benjamin "Benny" Kling</h3>
                <p className="text-blue-100 mb-6">Safety Officer & Data Analyst</p>
                
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2">
                    <span className={smallIconOnBlueClass}>📍</span>
                    <span className="text-sm">IKEA Factory Operations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={smallIconOnBlueClass}>⏱️</span>
                    <span className="text-sm">8+ years experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={smallIconOnBlueClass}>📋</span>
                    <span className="text-sm">Data & Compliance Focus</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Story & Needs */}
            <div className="md:w-2/3 p-8 bg-gray-800">
              {/* Quote - IKEA yellow accent */}
              <blockquote className="text-xl text-gray-100 italic font-medium border-l-4 border-yellow-400 pl-4 mb-8 bg-gray-700/30 py-3 rounded-r-lg">
                "I finally feel like our data works for us — not the other way around."
              </blockquote>

              {/* Team Context with second image */}
              <div className="mb-8 p-4 bg-gray-700/30 rounded-lg">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    {/* High-contrast icon */}
                    <span className={iconClass}>📊</span>
                      The Daily Challenge
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      Benny manages safety operations at an IKEA factory, where he juggles daily incident reports, 
                      compliance documentation, and preventive measures. Between managing operations and reporting incidents, 
                      he often feels overwhelmed by inconsistent and incomplete data spread across multiple systems.
                    </p>
                  </div>
                  {/* Team image - smaller, positioned to the right */}
                  <div className="hidden lg:block w-32 h-32 bg-white rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                    <img 
                      src="/images/ben-kling-team.png" 
                      alt="Benny with team"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Pain Points */}
                <div className="bg-gray-700/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <span className={iconClass}>⚠️</span>
                    Pain Points
                  </h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      <span>Hours spent cleaning inconsistent data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      <span>Delayed insights for critical safety decisions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      <span>Repetitive manual data processing tasks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      <span>Difficulty identifying patterns in incidents</span>
                    </li>
                  </ul>
                </div>

                {/* Goals */}
                <div className="bg-gray-700/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <span className={iconClass}>🎯</span>
                    Goals & Needs
                  </h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span>Automate monotonous data cleaning tasks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span>Provide quick insights to management</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span>Identify near-miss patterns early</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span>Create a safer workspace long-term</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* How RAPPORTÖR Helps - Using IKEA colors */}
              <div className="bg-gradient-to-r from-blue-900/50 to-yellow-900/30 rounded-lg p-6 border border-yellow-400/30">
                <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <span className={iconClass}>✨</span>
                  How RAPPORTÖR Transforms Benny's Work
                </h4>
                <p className="text-gray-200 leading-relaxed mb-4">
                  With RAPPORTÖR, Benny can clean and analyze incident data with one click. Instead of spending 
                  hours in spreadsheets, he now identifies near-miss patterns in minutes — enabling him to prevent 
                  accidents before they happen.
                </p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-yellow-400">70%</div>
                    <div className="text-xs text-gray-300">Less time on analysis</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-yellow-400">30%</div>
                    <div className="text-xs text-gray-300">Fewer incidents</div>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="text-2xl font-bold text-yellow-400">100%</div>
                    <div className="text-xs text-gray-300">Data quality</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonaSectionFixedIcons;