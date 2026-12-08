/* Optional GSAP enhancement. Never blocks navigation, filters, forms or 3D. */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)');if(reduce.matches)return;
const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=resolve;s.onerror=reject;document.head.append(s);});
(async()=>{try{await load('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js');if(reduce.matches||!window.gsap)return;await load('https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js');if(reduce.matches||!window.ScrollTrigger)return;const g=window.gsap;g.registerPlugin(window.ScrollTrigger);const mm=g.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{document.querySelectorAll('.reveal').forEach(el=>g.fromTo(el,{y:15,opacity:.8},{y:0,opacity:1,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 93%',once:true}}));g.fromTo('.hero-copy > *',{y:10,opacity:.8},{y:0,opacity:1,stagger:.07,duration:.65,ease:'power3.out'});});}catch{/* Optional network resource; content remains fully available. */}})();
})();
