(()=>{'use strict';
 const hero=document.querySelector('.tb-video-hero'); if(!hero)return;
 const video=hero.querySelector('video'),film=hero.querySelector('.tb-film'),button=hero.querySelector('.tb-film-toggle'),label=button.querySelector('span');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let wanted=!reduced.matches&&!navigator.connection?.saveData, visible=true, failed=false, sequence=0;
 video.muted=true;video.defaultMuted=true;video.playsInline=true;
 if(!window.gsap&&!reduced.matches)hero.classList.add('tb-css-motion');
 function update(playing){hero.classList.toggle('is-motion-playing',playing);film.classList.toggle('is-playing',playing);button.setAttribute('aria-pressed',String(playing));button.setAttribute('aria-label',playing?'Pause background animation':'Play background animation');label.textContent=playing?'Pause motion':'Play motion';document.dispatchEvent(new CustomEvent('tb:hero-motion',{detail:{playing}}));}
 async function sync(){const token=++sequence;if(failed||!wanted||!visible||document.hidden){video.pause();update(false);return;}try{await video.play();if(token!==sequence)return;film.classList.add('has-frame');update(true);}catch(err){if(token!==sequence)return;update(false);}}
 button.addEventListener('click',()=>{wanted=video.paused;sync();});
 video.addEventListener('playing',()=>{if(wanted&&visible&&!document.hidden){film.classList.add('has-frame');update(true);}});
 video.addEventListener('error',()=>{failed=true;wanted=false;film.classList.remove('has-frame');update(false);label.textContent='Motion unavailable';button.disabled=true;});
 if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0.05}).observe(hero);
 document.addEventListener('visibilitychange',sync);
 const preferenceChanged=()=>{wanted=!reduced.matches&&!navigator.connection?.saveData;sync();};if(reduced.addEventListener)reduced.addEventListener('change',preferenceChanged);else reduced.addListener(preferenceChanged);
 update(false);sync();
})();
