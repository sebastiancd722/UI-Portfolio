import React, { useEffect, useRef } from 'react';

const CinematicHero = () => {
  return (
    <div className="relative w-full min-h-[600px] lg:h-[750px] h-auto rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 group isolate bg-[#020617] text-white selection:bg-amber-200 selection:text-slate-950 transition-all duration-700 hover:shadow-[0_0_60px_-10px_rgba(251,191,36,0.15)] hover:border-amber-500/20 flex flex-col">
       {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img
                src="https://images.pexels.com/photos/29661264/pexels-photo-29661264.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="Background Ambience"
                className="w-full h-full object-cover animate-[subtle-drift_15s_infinite_ease-in-out] opacity-80 group-hover:opacity-100 transition-opacity duration-700"
            />
            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
            <div className="absolute inset-0 bg-slate-950/30 mix-blend-multiply"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center flex-grow py-16 lg:py-0">
            <div className="max-w-2xl">
               
                {/* Editorial Tag */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="h-[1px] w-12 bg-amber-200/60 group-hover:w-20 transition-all duration-500"></div>
                    <span className="text-amber-100 text-xs font-semibold tracking-[0.3em] uppercase font-jakarta shadow-black drop-shadow-md">Elite Performance</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-playfair text-white mb-8 leading-[0.9] tracking-tight drop-shadow-xl">
                    Defy <br/>
                    <span className="italic text-white/90">The Odds</span>
                </h1>

                <p className="text-lg text-white/70 mb-12 font-light leading-relaxed max-w-lg border-l border-white/20 pl-6 font-jakarta">
                    Forged for the visionary. Designed for the player who demands precision in every move and power in every moment. Your legacy begins here.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <button className="group/btn px-8 py-4 bg-white text-slate-950 font-medium text-sm tracking-widest uppercase hover:bg-amber-50 transition-colors duration-300 flex items-center justify-center gap-3 font-jakarta">
                        Start Playing
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-1 transition-transform"><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                   
                    <button className="px-8 py-4 border border-white/20 text-white font-medium text-sm tracking-widest uppercase hover:bg-white/5 hover:border-white/40 transition-all duration-300 backdrop-blur-sm font-jakarta">
                        Player Profile
                    </button>
                </div>
            </div>
        </div>
        
        {/* Caption */}
        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full z-20 group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-all duration-500">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white group-hover:text-amber-100 font-jakarta transition-colors">Cinematic Hero</span>
        </div>
    </div>
  );
};

const PersonalBrandHero = () => {
  return (
    <div className="relative w-full min-h-[800px] lg:h-screen lg:max-h-[900px] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between bg-gray-950 text-white selection:bg-gold-400 selection:text-black font-montserrat antialiased group isolate">
       
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            {/* Moody gradient for personal depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-transparent to-gray-950/60 z-10"></div>
           
            <img src="https://images.pexels.com/photos/10463463/pexels-photo-10463463.jpeg"
                 alt="Portrait of the Artist"
                 className="w-full h-full object-cover animate-zoom-in-out opacity-90" />
        </div>

        {/* Main Content */}
        <div className="relative z-30 flex flex-col items-center justify-center flex-grow text-center px-6 py-20">
           
            {/* Badge / Role */}
            <div className="mb-8 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
                <span className="inline-block py-2 px-5 border-y border-gold-400/50 text-gold-400 text-[10px] font-bold uppercase tracking-[0.4em] bg-black/20 backdrop-blur-sm">
                    Visual Storyteller
                </span>
            </div>

            {/* Headline */}
            <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-none opacity-0 animate-[fadeIn_1s_ease-out_0.7s_forwards]">
                The Man. <br />
                <span className="italic text-gold-400">The Myth.</span>
            </h1>

            {/* Subtext */}
            <p className="text-sm md:text-base text-gray-200 mb-10 max-w-lg leading-loose font-light tracking-wide opacity-0 animate-[fadeIn_1s_ease-out_0.9s_forwards]">
                Exploring the boundaries between reality and imagination. A curated collection of moments, captured in time.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto opacity-0 animate-[fadeIn_1s_ease-out_1.1s_forwards]">
                <a href="#" className="group relative px-8 py-3 bg-gold-400 text-gray-900 text-[11px] font-bold uppercase tracking-[0.25em] overflow-hidden transition-all hover:bg-white flex items-center justify-center">
                    <span className="relative z-10">View Latest Work</span>
                </a>
               
                <a href="#" className="group px-8 py-3 bg-transparent border border-gold-400 text-gold-400 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-gold-400 hover:text-gray-900 transition-all duration-500 flex items-center justify-center">
                    Read Biography
                </a>
            </div>

        </div>

        {/* Footer / Indicators */}
        <div className="relative z-30 w-full px-8 py-8 flex justify-between items-end max-w-7xl mx-auto text-gold-200 text-[10px] uppercase tracking-widest">
            <div className="hidden md:block">
                Based in London, UK
            </div>
           
            <div className="flex flex-col items-center animate-bounce gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                <span>Explore</span>
                <svg className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>

            <div className="hidden md:flex gap-6 font-bold">
                <a href="#" className="hover:text-gold-400 transition-colors">IG</a>
                <a href="#" className="hover:text-gold-400 transition-colors">TW</a>
                <a href="#" className="hover:text-gold-400 transition-colors">LN</a>
            </div>
        </div>
    </div>
  );
};

const GamerHero = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        let height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
        let particles: Particle[] = [];
        
        const particleCount = 80;
        const connectionDistance = 120;
        const mouseDistance = 250;

        let mouse = { x: -9999, y: -9999 };

        const handleResize = () => {
             if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.clientWidth;
                height = canvas.height = canvas.parentElement.clientHeight;
             }
        };
        window.addEventListener('resize', handleResize);

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };
        const handleMouseLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        // Attach listeners to the parent/container to ensure better capture if canvas is covered
        const container = canvas.parentElement;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove as any);
            container.addEventListener('mouseleave', handleMouseLeave);
        }

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            color: string;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1.5;
                this.vy = (Math.random() - 0.5) * 1.5;
                this.size = Math.random() * 2;
                this.color = Math.random() > 0.5 ? 'rgba(6, 182, 212, ' : 'rgba(217, 70, 239, ';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                if (mouse.x !== -9999) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx*dx + dy*dy);
                    if (distance < mouseDistance) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouseDistance - distance) / mouseDistance;
                        const directionX = forceDirectionX * force * 4;
                        const directionY = forceDirectionY * force * 4;
                        this.x -= directionX;
                        this.y -= directionY;
                    }
                }
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color + '1)';
                ctx.fill();
            }
        }

        const init = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        let animationFrameId: number;
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        const opacity = 1 - (distance / connectionDistance);
                        ctx.strokeStyle = 'rgba(255, 255, 255,' + (opacity * 0.2) + ')';
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        init();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (container) {
                container.removeEventListener('mousemove', handleMouseMove as any);
                container.removeEventListener('mouseleave', handleMouseLeave);
            }
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <section className="relative w-full min-h-[800px] lg:h-screen lg:max-h-[900px] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-center bg-gray-950 font-rajdhani text-white group isolate">
       
        {/* LAYER 0: Background Image */}
        <div className="absolute inset-0 z-0">
            <img
                src="https://images.pexels.com/photos/9072329/pexels-photo-9072329.jpeg"
                alt="Neon Gaming Setup"
                className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gray-950/30"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#030712_100%)]"></div>
        </div>

        {/* LAYER 1: Cyber Grid */}
        <div className="absolute inset-0 z-0 cyber-grid opacity-30"></div>

        {/* LAYER 2: Canvas Animation */}
        <canvas ref={canvasRef} className="absolute inset-0 z-10 w-full h-full block"></canvas>

        {/* LAYER 3: Scanlines */}
        <div className="scanlines-crt"></div>

        {/* LAYER 4: HUD Corners */}
        <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-lg z-30"></div>
        <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-purple-500/50 rounded-tr-lg z-30"></div>
        <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-purple-500/50 rounded-bl-lg z-30"></div>
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-cyan-500/50 rounded-br-lg z-30"></div>

        {/* LAYER 5: Content */}
        <div className="relative z-30 container mx-auto px-6 text-center select-none">
           
            {/* Top Tag */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center gap-3 px-4 py-1 border border-cyan-500/30 bg-black/40 backdrop-blur-md rounded-sm skew-x-[-15deg]">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping skew-x-[15deg]"></div>
                    <span className="text-cyan-300 text-xs font-bold tracking-[0.3em] uppercase skew-x-[15deg]">
                        System Breach Detected
                    </span>
                </div>
            </div>

            {/* Glitch Title */}
            <h1 className="font-orbitron text-6xl md:text-8xl lg:text-9xl font-black mb-4 tracking-tighter leading-none">
                <span className="block text-white opacity-90 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">ASCEND TO</span>
                <div className="glitch-wrapper mt-2">
                    <span className="glitch text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 font-orbitron" data-text="GOD MODE">
                        GOD MODE
                    </span>
                </div>
            </h1>

            {/* Tech Subtext */}
            <div className="flex justify-center items-center gap-4 text-gray-400 text-sm md:text-lg max-w-3xl mx-auto mb-12 font-medium tracking-wide font-rajdhani">
                <span className="hidden md:block w-12 h-[1px] bg-purple-500/50"></span>
                <p>OVERCLOCK YOUR REALITY // ZERO LATENCY // MAX FPS</p>
                <span className="hidden md:block w-12 h-[1px] bg-purple-500/50"></span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
               
                {/* Main Button */}
                <button className="group relative px-10 py-5 bg-transparent overflow-hidden clip-path-polygon transition-all hover:scale-105 active:scale-95">
                    {/* Button Shape Background */}
                    <div className="absolute inset-0 bg-cyan-600/10 border border-cyan-400 skew-x-[-20deg]"></div>
                    <div className="absolute inset-0 bg-cyan-400/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0 skew-x-[-20deg]"></div>
                   
                    {/* Text */}
                    <div className="relative flex items-center gap-3">
                        <span className="font-orbitron font-bold text-cyan-300 tracking-widest uppercase text-sm group-hover:text-white transition-colors">
                            Initiate Link
                        </span>
                        <svg className="w-4 h-4 text-cyan-300 group-hover:text-white transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
                    </div>
                </button>

                {/* Secondary Button */}
                <button className="group relative px-10 py-5 transition-all hover:opacity-80">
                    <div className="absolute inset-0 border-b-2 border-purple-500/50 skew-x-[-20deg] bg-black/30 group-hover:bg-purple-900/20 transition-colors"></div>
                    <span className="relative font-orbitron font-bold text-purple-400 tracking-widest uppercase text-sm">
                        View Specs_v2.0
                    </span>
                </button>
            </div>
           
            {/* Bottom Stats HUD */}
            <div className="mt-20 flex justify-center gap-12 text-xs md:text-sm text-gray-500 font-mono tracking-widest opacity-60">
                <div>PING: <span className="text-green-400">1ms</span></div>
                <div>FPS: <span class="text-green-400">240+</span></div>
                <div>SERVER: <span class="text-cyan-400">US-EAST</span></div>
            </div>
        </div>
    </section>
  )
}

export const UISections = () => {
  return (
    <section id="ui-sections" className="py-24 bg-white dark:bg-[#020617] border-t border-slate-100 dark:border-slate-900 transition-colors duration-500">
       <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">UI Sections</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-2xl">
                Full-width section components designed for impact and immersive storytelling.
            </p>
          </div>
          
          <div className="space-y-12">
             <div className="space-y-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pl-2 border-l-2 border-blue-500">Hero Section</h3>
                 <CinematicHero />
             </div>
             
             <div className="space-y-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pl-2 border-l-2 border-[#D4AF37]">Personal Brand Hero</h3>
                 <PersonalBrandHero />
             </div>

             <div className="space-y-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600 pl-2 border-l-2 border-cyan-500">Gamer Hero</h3>
                 <GamerHero />
             </div>
          </div>
       </div>
    </section>
  )
}