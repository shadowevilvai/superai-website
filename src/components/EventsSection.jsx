import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Monitor, Users, Award, Code, Lightbulb, MapPin, Target, Clock } from 'lucide-react';
import GlowCard from './GlowCard';

gsap.registerPlugin(ScrollTrigger);

// Helper to determine whether an event date in DD/MM/YY format has passed
const isDatePast = (dateStr) => {
  if (!dateStr) return false;
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    let year = parseInt(parts[2], 10);
    if (year < 100) year += 2000;
    const eventDate = new Date(year, month, day, 23, 59, 59);
    return new Date() >= eventDate;
  }
  return false;
};

const oddSemEvents = [
  {
    id: 1,
    date: "19/07/26",
    day: "Sunday",
    mode: "Online",
    title: "Aptitude Test 1",
    desc: "Quantitative Aptitude & Logical Reasoning",
    icon: Target,
    status: 'completed'
  },
  {
    id: 2,
    date: "09/08/26",
    day: "Sunday",
    mode: "Online",
    title: "Aptitude Test 2 & Peer Learning 1",
    desc: "(Python, DBMS, OOP) + Vibe Coding",
    icon: Code,
    status: 'completed'
  },
  {
    id: 3,
    date: "16/08/26",
    day: "Sunday",
    mode: "Online",
    title: "Alumni Connect",
    desc: "Internship & Higher Studies Guidance",
    icon: Users,
    status: 'completed'
  },
  {
    id: 4,
    date: "21/08/26",
    day: "Friday",
    mode: "Offline",
    title: "Prompt Engineering Challenge",
    desc: "Test your AI interaction skills.",
    icon: Lightbulb,
    status: 'completed'
  },
  {
    id: 5,
    date: "30/08/26",
    day: "Sunday",
    mode: "Online",
    title: "Competitive Coding Session",
    desc: "Round 1 of the ultimate coding face-off.",
    icon: Monitor,
    status: 'completed'
  },
  {
    id: 6,
    date: "07/09/26",
    day: "Monday",
    mode: "Offline",
    title: "Expert Talk",
    desc: "DataScience To Industry: Bridging the Academic Gap.",
    icon: Award,
    status: 'completed'
  },
  {
    id: 7,
    date: "13/09/26",
    day: "Sunday",
    mode: "Online",
    title: "Peer Learning 2 & Coding Round 2",
    desc: "Agritech & IOT integration with AI.",
    icon: Users,
    status: 'completed'
  }
];

export default function EventsSection() {
  const containerRef = useRef(null);
  const [activeSem, setActiveSem] = useState('odd');
  
  useEffect(() => {
    if (activeSem !== 'odd') return;

    let ctx = gsap.context(() => {
      const eventCards = gsap.utils.toArray('.event-card');
      
      eventCards.forEach((card, i) => {
        gsap.fromTo(card, 
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      const timelineLine = document.querySelector('.timeline-line');
      const eventsContainer = document.querySelector('.events-container');

      if (timelineLine && eventsContainer) {
        gsap.fromTo(timelineLine, 
          { scaleY: 0 },
          { 
            scaleY: 1, 
            transformOrigin: "top", 
            ease: "none",
            scrollTrigger: {
              trigger: eventsContainer,
              start: "top 70%",
              end: "bottom 80%",
              scrub: true
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [activeSem]);

  return (
    <section id="events" ref={containerRef} className="w-full min-h-screen py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-10 md:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-3 md:mb-4">
          Stakeholder Connect <span className="text-cyber-blue">Activity Calendar</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg font-light tracking-widest uppercase">
          {activeSem === 'odd' ? 'Odd Semester 26-27' : 'Even Semester 26-27'}
        </p>

        {/* Semester Selection Buttons */}
        <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mt-6 md:mt-8 shadow-[0_0_25px_rgba(0,0,0,0.5)]">
          <button
            type="button"
            onClick={() => setActiveSem('odd')}
            className={`px-5 sm:px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeSem === 'odd'
                ? 'bg-cyber-blue text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Calendar size={15} />
            Odd Sem
          </button>
          <button
            type="button"
            onClick={() => setActiveSem('even')}
            className={`px-5 sm:px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeSem === 'even'
                ? 'bg-cyber-blue text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Clock size={15} />
            Even Sem
          </button>
        </div>
      </div>

      {activeSem === 'odd' ? (
        <div className="events-container relative w-full">
          {/* Desktop Center Timeline Line */}
          <div className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-blue via-purple-500 to-transparent -translate-x-1/2"></div>

          <div className="flex flex-col gap-8 md:gap-12 relative z-10">
            {oddSemEvents.map((evt, idx) => {
              const isCompleted = evt.status === 'completed' || isDatePast(evt.date);

              return (
                <div key={evt.id} className={`event-card relative flex flex-col md:flex-row items-center justify-between w-full pl-11 md:pl-0 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot (Left rail on mobile, centered on desktop) */}
                  <div className={`flex absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#0a0015] border-2 items-center justify-center z-20 ${
                    isCompleted 
                      ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' 
                      : evt.status === 'upcoming'
                        ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                        : 'border-cyber-blue shadow-[0_0_15px_rgba(0,240,255,0.5)]'
                  }`}>
                    <Calendar size={14} className={`${isCompleted ? "text-green-500" : "text-white"} md:w-4 md:h-4`} />
                  </div>

                  {/* Empty Space for opposing side */}
                  <div className="hidden md:block w-[45%]"></div>

                  {/* Event Content Card */}
                  <div className="w-full md:w-[45%]">
                    <GlowCard className="bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-2xl hover:border-cyber-blue/40 transition-all duration-300 group shadow-lg">
                      <div className="p-4 sm:p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="text-cyber-blue font-mono text-sm tracking-widest mb-1">{evt.date} • {evt.day}</div>
                            <h3 className="text-xl font-bold text-white group-hover:text-cyber-blue transition-colors">{evt.title}</h3>
                          </div>
                          <div className="p-3 bg-black/40 rounded-xl group-hover:scale-110 transition-transform">
                            <evt.icon size={24} className="text-gray-300 group-hover:text-purple-400 transition-colors" />
                          </div>
                        </div>
                        <p className="text-gray-400 font-light mb-4">{evt.desc}</p>
                        
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 text-xs rounded-full border ${evt.mode === 'Online' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-orange-500/30 text-orange-400 bg-orange-500/10'} flex items-center gap-1`}>
                            {evt.mode === 'Online' ? <Monitor size={12} /> : <MapPin size={12} />}
                            {evt.mode}
                          </span>
                          {isCompleted && (
                            <span className="px-3 py-1 text-xs rounded-full border border-green-500/30 text-green-400 bg-green-500/10 flex items-center gap-1 font-mono">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Completed
                            </span>
                          )}
                        </div>
                      </div>
                    </GlowCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Even Semester: Released Soon Placeholder */
        <div className="max-w-xl mx-auto my-12 text-center px-4">
          <GlowCard className="bg-white/[0.02] border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 hover:border-cyber-blue/30 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center text-cyber-blue shadow-[0_0_25px_rgba(0,240,255,0.2)]">
              <Calendar size={32} />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue text-xs font-mono tracking-widest uppercase mb-4">
              <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse"></span>
              Coming Soon
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Event Calendar to be Released Soon
            </h3>
            <p className="text-gray-400 font-light leading-relaxed max-w-md mx-auto text-sm md:text-base mb-8">
              The Even Semester 26-27 activity calendar is currently in preparation. Stay tuned for upcoming workshops, hackathons, and industry sessions!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a 
                href="#past-events"
                className="px-6 py-2.5 rounded-full text-xs font-mono tracking-wider bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Browse Past Archives →
              </a>
            </div>
          </GlowCard>
        </div>
      )}
    </section>
  );
}
