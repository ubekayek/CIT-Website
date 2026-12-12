/* CIT Department – intro animation: the silver falcon (images/falcon.png) flies in, the college name appears, then the page opens.
   Plays once per browser tab/session. Skipped for visitors who prefer reduced motion. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (sessionStorage.getItem('citIntro')) return; sessionStorage.setItem('citIntro', '1'); } catch (e) {}
  if (reduce) return;

  var css = '\
#cit-intro{position:fixed;inset:0;z-index:99999;background:#0a0a0a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4rem;padding:1rem;padding-top:calc(1rem + env(safe-area-inset-top,0px));padding-bottom:calc(1rem + env(safe-area-inset-bottom,0px));overflow:hidden;cursor:pointer;text-align:center;font-family:Sora,system-ui,sans-serif;transition:transform .8s cubic-bezier(.7,0,.2,1)}\
#cit-intro.out{transform:translateY(-100%)}\
#cit-intro .ci-grid{position:absolute;inset:0;background:linear-gradient(#ffffff0d 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,#ffffff0d 1px,transparent 1px) 0 0/44px 44px;-webkit-mask:radial-gradient(ellipse at center,#000 25%,transparent 75%);mask:radial-gradient(ellipse at center,#000 25%,transparent 75%);animation:ci-pan 4s linear infinite}\
@keyframes ci-pan{to{background-position:0 44px,44px 0}}\
#cit-intro .ci-bit{position:absolute;bottom:-2rem;font:600 .85rem ui-monospace,Consolas,monospace;color:#c9ccd2;opacity:0;animation:ci-rise linear infinite}\
@keyframes ci-rise{10%{opacity:.5}to{transform:translateY(-110vh);opacity:0}}\
#cit-intro .ci-stage{position:relative;width:min(440px,72vw,44vh);aspect-ratio:1/1}\
#cit-intro .ci-fly{position:absolute;inset:0;animation:ci-fly 4.8s cubic-bezier(.45,.05,.3,1) both}\
@keyframes ci-fly{0%{transform:translate(-75vw,34vh) rotate(10deg) scale(.45);opacity:0}8%{opacity:1}36%{transform:translate(0,-2vh) rotate(0) scale(1)}52%{transform:translate(0,-5vh)}66%{transform:translate(0,-1vh)}74%{transform:translate(0,-3vh) scale(1)}96%{transform:translate(85vw,-55vh) rotate(-14deg) scale(.5);opacity:1}100%{opacity:0}}\
#cit-intro .ci-bird{display:block;width:100%;height:100%;object-fit:contain;mix-blend-mode:screen;filter:drop-shadow(0 0 26px #c9ccd24d);animation:ci-glide .6s ease-in-out infinite;transform-origin:50% 60%}\
@keyframes ci-glide{50%{transform:translateY(-10px) rotate(2deg) scaleY(1.035)}}\
#cit-intro .ci-trail{position:absolute;right:62%;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#c9ccd2);transform-origin:right center;opacity:0;animation:ci-trail 1.8s both,ci-trail 1s 3.5s both}\
@keyframes ci-trail{0%{opacity:0;transform:scaleX(.1)}40%{opacity:.9;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1.2)}}\
#cit-intro .ci-text{position:relative;display:flex;flex-direction:column;align-items:center;gap:.5rem;animation:ci-up .7s 1.5s both}\
@keyframes ci-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\
#cit-intro .ci-logos{display:flex;gap:.8rem;align-items:center}\
#cit-intro .ci-logos img{height:48px}\
#cit-intro .ci-uni{margin:0;color:#c9ccd2;font-size:.8rem;font-weight:600;letter-spacing:.06em}\
#cit-intro h1{margin:0;font-size:clamp(1.5rem,5.5vw,2.8rem);line-height:1.1;font-weight:800;letter-spacing:-.02em;clip-path:inset(0 100% 0 0);animation:ci-reveal 1s steps(22) 1.8s forwards}\
@keyframes ci-reveal{to{clip-path:inset(0 0 0 0)}}\
#cit-intro .ci-tag{margin:0;color:#c9ccd2;font-size:.9rem;opacity:0;animation:ci-up .6s 2.7s both}\
#cit-intro .ci-bar{width:min(260px,60vw);height:6px;border-radius:6px;background:#ffffff22;overflow:hidden;margin-top:.4rem}\
#cit-intro .ci-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#6e737c,#fff);animation:ci-load 3s .9s forwards cubic-bezier(.4,0,.2,1)}\
@keyframes ci-load{to{width:100%}}\
#cit-intro .ci-skip{position:absolute;bottom:calc(1rem + env(safe-area-inset-bottom,0px));font-size:.75rem;color:#8d929b}';

  var bird = '<img class="ci-bird" src="images/falcon.png" alt="" onerror="this.remove()">';

  var html = '<div class="ci-grid"></div>' +
    '<div class="ci-stage"><div class="ci-fly">' +
    '<i class="ci-trail" style="top:46%;width:48%"></i><i class="ci-trail" style="top:56%;width:34%;animation-delay:.1s,3.6s"></i><i class="ci-trail" style="top:36%;width:28%;animation-delay:.2s,3.7s"></i>' +
    bird + '</div></div>' +
    '<div class="ci-text"><div class="ci-logos"><img src="images/unor-logo.png" alt="" onerror="this.remove()"><img src="images/cit-logo.png" alt="" onerror="this.remove()"></div>' +
    '<p class="ci-uni">University of Negros Occidental–Recoletos</p><h1>College of Information Technology</h1>' +
    '<p class="ci-tag">Competence · Integrity · Teamwork</p><div class="ci-bar"><i></i></div></div>' +
    '<span class="ci-skip">Click or press any key to skip</span>';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var el = document.createElement('div'); el.id = 'cit-intro'; el.setAttribute('role', 'presentation'); el.innerHTML = html;
  var bits = ['01', '10', '</>', '{ }', '0x1F', '&&', '=>', '110'];
  for (var i = 0; i < 14; i++) {
    var b = document.createElement('span'); b.className = 'ci-bit'; b.textContent = bits[i % bits.length];
    b.style.left = (4 + i * 7) + '%'; b.style.animationDuration = (3 + (i % 4)) + 's'; b.style.animationDelay = (-(i % 5) * .8) + 's';
    el.firstChild.after(b);
  }
  document.documentElement.appendChild(el);
  document.documentElement.style.overflow = 'hidden';

  var done = false;
  function close() {
    if (done) return; done = true;
    el.classList.add('out');
    setTimeout(function () { el.remove(); st.remove(); document.documentElement.style.overflow = ''; }, 850);
  }
  el.addEventListener('click', close);
  addEventListener('keydown', close, { once: true });
  setTimeout(close, 4700);
})();
