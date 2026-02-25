"use client";

import React from "react";
import { Briefcase, ShoppingCart, Monitor, Database, Smartphone, LineChart, Star, Search, Palette, ArrowRight } from "lucide-react";

const services = [
    { name: "Business Consultation", icon: Briefcase },
    { name: "E-commerce Solutions", icon: ShoppingCart },
    { name: "Website Development", icon: Monitor },
    { name: "CRM and ERP Management", icon: Database },
    { name: "Application Development", icon: Smartphone },
    { name: "Digital Marketing", icon: LineChart },
    { name: "Customized Google Review Cards", icon: Star },
    { name: "Search Engine Optimisation", icon: Search },
    { name: "Branding and Identity Design", icon: Palette },
];

export default function UIOverlay() {
    return (
        <div className="w-full pointer-events-none flex flex-col font-sans">
            {/* Section 1: Cosmic Dawn */}
            <section className="ui-section h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
                {/* Seamless radial glow behind text to ensure readability without hard edges */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.6)_30%,transparent_70%)] pointer-events-none"></div>

                <div className="flex flex-col items-center justify-center transition-all pointer-events-auto z-10 w-full max-w-5xl text-center">
                    <img
                        src="/logo.png"
                        alt="Aries Webs Logo"
                        className="w-64 md:w-96 h-auto object-contain mb-8 drop-shadow-[0_15px_35px_rgba(0,150,255,0.5)] hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const heading = document.getElementById('fallback-heading');
                            if (heading) heading.classList.remove('hidden');
                        }}
                    />
                    <h1 id="fallback-heading" className="hidden text-6xl md:text-8xl font-black tracking-[0.2em] mb-4 text-gray-900 drop-shadow-md">
                        ARIES WEBS
                    </h1>

                    <p className="text-xl md:text-3xl text-gray-800 tracking-[0.3em] md:tracking-[0.4em] uppercase font-bold mt-4 drop-shadow-sm">
                        Where Creativity
                        <br className="md:hidden" />
                        <span className="md:inline hidden"> Meets </span>
                        <br className="md:hidden" />
                        <span className="font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-blue-700">Horizon</span>
                    </p>
                </div>

                <div className="z-10 mt-12 flex justify-center opacity-70">
                    <div className="w-[2px] h-32 bg-gradient-to-b from-cyan-600 to-transparent"></div>
                </div>
            </section>

            {/* Section 2: Constellation */}
            <section className="ui-section min-h-screen w-full flex flex-col items-center justify-center p-8 md:p-24 relative overflow-hidden">
                <div className="text-center mb-16 z-20 max-w-3xl">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-600 to-violet-600 leading-tight">
                        Constellation of Services
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                        We connect the dots between your vision and reality. An integrated network of expert solutions designed to propel your business forward.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl z-20 pointer-events-auto">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div key={index} className="group p-8 bg-white/60 hover:bg-white backdrop-blur-xl rounded-3xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,180,255,0.15)] hover:border-cyan-200 transition-all duration-500 transform hover:-translate-y-2 flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(0,200,255,0.2)]">
                                    <Icon className="w-8 h-8 text-cyan-600" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-gray-800 font-semibold text-lg md:text-xl">{service.name}</h3>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Section 3: Architecture Forms */}
            <section className="ui-section h-screen w-full flex flex-col items-end justify-center p-8 md:p-24 text-right">
                <div className="max-w-2xl z-20 bg-white/40 p-10 md:p-16 rounded-[3rem] backdrop-blur-3xl border border-white/50 shadow-[0_20px_60px_rgba(138,43,226,0.08)] pointer-events-auto transform hover:scale-[1.02] transition-transform duration-700">
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-l from-violet-600 to-indigo-600">
                        Digital Architecture
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light">
                        Robust, scalable systems built from the ground up. From wireframes to fully structured ecosystems, we engineer for the <span className="font-semibold text-violet-600">future</span>.
                    </p>
                </div>
            </section>

            {/* Section 4: Tunnel */}
            <section className="ui-section h-screen w-full flex flex-col items-center justify-end pb-32 p-8 relative">
                <div className="z-20 text-center bg-white/50 backdrop-blur-md px-12 py-8 rounded-full border border-white/60 shadow-[0_10px_30px_rgba(0,255,255,0.1)] pointer-events-auto transform hover:scale-105 transition-transform duration-500">
                    <h2 className="text-4xl md:text-6xl font-bold italic tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500">
                        Accelerated Delivery
                    </h2>
                    <p className="text-lg md:text-xl text-teal-700 mt-4 uppercase tracking-[0.3em] font-semibold">
                        Deploying at Light-Speed
                    </p>
                </div>
            </section>

            {/* Section 5: Horizon */}
            <section className="ui-section h-screen w-full flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                <h2 className="text-6xl md:text-8xl font-black mb-10 text-gray-900 tracking-tight drop-shadow-2xl z-20">
                    Beyond the Horizon
                </h2>

                <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl font-light z-20">
                    Ready to transform your digital presence? Let&apos;s chart a course to your next big milestone.
                </p>

                <button className="pointer-events-auto group relative px-10 py-5 bg-gray-900 text-white overflow-hidden rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_60px_rgba(0,150,255,0.3)] transition-all duration-500 hover:-translate-y-1 z-20 flex items-center gap-4">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <span className="relative text-lg font-bold tracking-widest uppercase">Let&apos;s Build Together</span>
                    <ArrowRight className="relative w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
            </section>
        </div>
    );
}
