import React from 'react';

const Mission = () => {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* ✅ ONLY GALAXY BACKGROUND — SEAMLESS, NO BLACK EDGES */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Single High-Res Galaxy Image — Scaled to Cover All Angles */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: 'scale(1.8)', // 👈 Critical: scales beyond viewport to eliminate gaps
            animation: 'slowRotate 100s linear infinite', // Slow, majestic rotation
            filter: 'blur(1px) brightness(1.05)', // 👈 Softens pixels + enhances realism
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Development Roadmap
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Our comprehensive 5-phase development plan (2024–2030) for delivering 
            the world's first Mach 10 turbofan jet engine — from concept to global deployment.
          </p>
        </div>

        {/* Development Timeline */}
        <div className="relative">
          {/* Vertical Center Line — refined, subtle gradient */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400/30 via-blue-500/50 to-purple-600/30"></div>
          
          {[
            {
              year: "2024–2025",
              title: "Phase 1: Concept & Design",
              description: "Finalize Mach10 jet engine concept, detailed design of LPC/HPC, combustor, turbine, nozzle, material selection (CMC, titanium alloys, superalloys), CAD/CAE simulations (FEA + CFD), generative design optimization for lightweight structures"
            },
            {
              year: "2026–2027",
              title: "Phase 2: Prototype Manufacturing",
              description: "Manufacture engine components using 3D printing & WAAM, precision CNC & robotic fabrication setup, subsystem integration (compressor, combustor, turbine), subsystem bench testing (structural + thermal validation)"
            },
            {
              year: "2028",
              title: "Phase 3: Prototype Integration & Validation",
              description: "Full prototype engine assembly, integration with UAV/UCAV platforms, ground-based engine testing & thrust validation, performance optimization (fuel efficiency, Mach 5–10 validation)"
            },
            {
              year: "2029",
              title: "Phase 4: Flight Testing & Pre-Deployment",
              description: "Sub-scale & full-scale flight testing, aerodynamic & structural optimization, final design refinements & safety validation, comprehensive documentation for defense applications, preparation for defense deployment & certification"
            },
            {
              year: "2029–2030",
              title: "Phase 5: Commercial & Defense Deployment",
              description: "Full-scale defense-grade engine deployment, UAV/UCAV operational trials with defense partners, expansion of advanced aerospace manufacturing facility, early development of commercial hypersonic aviation applications"
            }
          ].map((milestone, index) => (
            <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-xl hover:bg-gray-800/80 transition-all duration-300 overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/10">
                  <div className="p-7">
                    <div className="text-cyan-400 font-bold text-lg mb-3">{milestone.year}</div>
                    <h4 className="text-white font-semibold text-xl mb-3 leading-tight">{milestone.title}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full border-2 border-gray-800 shadow-lg"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slowRotate {
          from { transform: rotate(0deg) scale(1.8); }
          to { transform: rotate(360deg) scale(1.8); }
        }
      `}</style>
    </section>
  );
};

export default Mission;