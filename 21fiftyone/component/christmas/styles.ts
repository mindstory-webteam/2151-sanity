/* =========================================================
   21Fiftyone · Christmas layer
   Brand: ink, cream, red #c8372d. Festive accents: gold, pine.
   ========================================================= */

const DRIFT_STRIP = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 26' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 0H240V9C232 9 230 12 226 12 221 12 219 17 216 21 214 24 211 24 210 20 209 15 206 13 196 13 186 13 182 16 170 16 158 16 156 11 146 11 136 11 134 14 128 14 122 14 120 20 118 23 116 26 113 25 112 21 111 16 107 13 98 13 88 13 84 17 72 17 60 17 58 11 48 11 38 11 36 15 30 15 24 15 22 19 20 22 18 25 15 24 14 20 13 15 9 11 0 11Z'/%3E%3C/svg%3E")`;

export const XMAS_CSS = `
/* ---------- Snow ---------- */
.xm-snow{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1045}

/* ---------- Fairy lights ---------- */
.xm-lights{position:absolute;top:0;left:0;width:100%;pointer-events:none;z-index:1040;line-height:0;overflow:hidden}
.xm-lights svg{display:block;overflow:visible}
.xm-bulb{filter:drop-shadow(0 0 3px currentColor) drop-shadow(0 0 7px currentColor);animation:xmTwinkle 3s ease-in-out infinite}
.xm-lights.is-still .xm-bulb{animation:none}
@keyframes xmTwinkle{0%,100%{opacity:1}45%{opacity:.5}55%{opacity:.62}}
.xm-star path{filter:drop-shadow(0 0 4px rgba(243,207,122,.8));transform-box:fill-box;transform-origin:center}
.xm-star{animation:xmSwayStar 5s ease-in-out infinite;transform-box:fill-box}
@keyframes xmSwayStar{0%,100%{opacity:1}50%{opacity:.75}}

/* ---------- Santa fly-by ---------- */
.xm-flight{position:fixed;top:clamp(92px,15vh,170px);left:0;width:clamp(260px,30vw,430px);pointer-events:none;z-index:1044;
  animation:xmFly 15s linear forwards;will-change:transform}
.xm-flight.is-high{top:clamp(80px,9vh,120px);animation-name:xmFly2}
@keyframes xmFly{
  0%{transform:translate(-110%,50px) rotate(-3deg)}
  30%{transform:translate(28vw,8px) rotate(-6deg)}
  55%{transform:translate(55vw,32px) rotate(-2deg)}
  80%{transform:translate(82vw,-6px) rotate(-7deg)}
  100%{transform:translate(110vw,-70px) rotate(-9deg)}}
@keyframes xmFly2{
  0%{transform:translate(-110%,80px) rotate(-6deg)}
  40%{transform:translate(38vw,20px) rotate(-4deg)}
  100%{transform:translate(110vw,-40px) rotate(-8deg)}}
.xm-flight-bob{position:relative;animation:xmBob 1.6s ease-in-out infinite}
@keyframes xmBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
.xm-sleigh{position:relative}
.xm-sleigh-img{display:block;width:100%;height:auto;user-select:none;
  filter:drop-shadow(0 12px 14px rgba(0,0,0,.28)) drop-shadow(0 0 12px rgba(255,214,140,.18))}
.xm-sleigh-bug{position:absolute;left:2.6%;top:15%;width:6.5%;height:auto;transform:rotate(-12deg);
  filter:drop-shadow(0 2px 2px rgba(0,0,0,.3));animation:xmBugRide .42s ease-in-out infinite}
@keyframes xmBugRide{0%,100%{transform:rotate(-12deg) translateY(0)}50%{transform:rotate(-6deg) translateY(-2px)}}
.xm-preload{position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-10px;top:-10px}
.xm-trail{position:absolute;right:97%;top:70%;width:70%;height:26px}
.xm-trail i{position:absolute;top:calc(var(--i) * 2px);right:calc(var(--i) * 11%);width:8px;height:8px;background:#f3cf7a;
  clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);
  animation:xmTwinkle 1s ease-in-out infinite;animation-delay:calc(var(--i) * -.13s);
  opacity:calc(1 - var(--i) * .1);transform:scale(calc(1 - var(--i) * .07))}

/* ---------- Snow along the top of the footer ---------- */
.xm-footer-snow{position:absolute;top:0;left:0;right:0;height:18px;pointer-events:none;z-index:3;
  background:${DRIFT_STRIP} 0 0/240px 100% repeat-x;filter:drop-shadow(0 2px 2px rgba(40,20,10,.12))}

/* ---------- On/off pill ---------- */
.xm-dock{position:fixed;right:24px;bottom:92px;z-index:1050;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.xm-countdown{font:500 9px/1 'DM Sans',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#f2ede6;
  padding:7px 11px;border-radius:999px;background:rgba(200,55,45,.92);box-shadow:0 6px 20px rgba(200,55,45,.3);
  animation:xmPopIn .6s .4s cubic-bezier(.3,1.6,.5,1) both}
.xm-toggle{position:relative;display:inline-flex;align-items:center;gap:8px;
  padding:8px 10px 8px 12px;border-radius:999px;border:1px solid rgba(242,237,230,.16);cursor:pointer;
  background:rgba(12,12,12,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  color:#f2ede6;font:600 9.5px/1 'DM Sans',sans-serif;letter-spacing:.26em;text-transform:uppercase;
  box-shadow:0 6px 24px rgba(0,0,0,.25);transition:background .25s ease,border-color .25s ease,transform .2s ease}
.xm-toggle:hover{border-color:rgba(200,55,45,.6);transform:translateY(-1px)}
.xm-toggle.is-on:hover .xm-toggle-flake{transform:rotate(180deg)}
.xm-toggle:focus-visible{outline:2px solid #c8372d;outline-offset:3px}
.xm-toggle-flake{opacity:.55;transition:opacity .25s ease,transform .6s ease}
.xm-toggle.is-on .xm-toggle-flake{opacity:1;color:#fff;transform:rotate(60deg)}
.xm-toggle-track{position:relative;width:26px;height:14px;border-radius:999px;background:rgba(242,237,230,.18);transition:background .25s ease}
.xm-toggle.is-on .xm-toggle-track{background:#c8372d}
.xm-toggle-thumb{position:absolute;top:2px;left:2px;width:10px;height:10px;border-radius:50%;background:#f2ede6;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.xm-toggle.is-on .xm-toggle-thumb{transform:translateX(12px)}
@media (max-width:640px){.xm-dock{right:18px;bottom:88px;gap:6px}.xm-toggle{padding:8px}.xm-toggle-label{display:none}.xm-countdown{display:none}}
.xm-carol .xm-toggle-track{background:rgba(242,237,230,.18)}
.xm-carol.is-on .xm-toggle-track{background:#d9a84e}
.xm-eq{display:inline-flex;align-items:flex-end;gap:2px;width:14px;height:12px}
.xm-eq i{display:block;width:2px;height:30%;border-radius:1px;background:currentColor;opacity:.55;transition:height .3s ease}
.xm-carol.is-on .xm-eq i{opacity:1;animation:xmEq .9s ease-in-out infinite}
.xm-carol.is-on .xm-eq i:nth-child(2){animation-delay:-.3s;animation-duration:.7s}
.xm-carol.is-on .xm-eq i:nth-child(3){animation-delay:-.55s;animation-duration:1.1s}
.xm-carol.is-on .xm-eq i:nth-child(4){animation-delay:-.15s;animation-duration:.8s}
@keyframes xmEq{0%,100%{height:25%}50%{height:100%}}

/* ---------- particle bursts + cursor sparkles ---------- */
.xm-fx{position:fixed;inset:0;pointer-events:none;z-index:1060;overflow:hidden}
.xm-burst-flake{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff 40%,rgba(255,255,255,.6) 65%,rgba(255,255,255,0) 72%);
  box-shadow:0 0 4px rgba(255,255,255,.6);opacity:0;animation:xmFlakeBurst 1.8s cubic-bezier(.2,.6,.4,1) forwards}
@keyframes xmFlakeBurst{0%{opacity:0;transform:translate(0,0) scale(.4)}
  15%{opacity:1}35%{transform:translate(calc(var(--dx) * .45),var(--up)) scale(1)}
  100%{opacity:0;transform:translate(var(--dx),var(--down)) scale(.8) rotate(180deg)}}
.xm-burst-note{position:absolute;font:700 15px/1 Georgia,serif;opacity:0;text-shadow:0 2px 6px rgba(0,0,0,.35);
  animation:xmNote 1.8s ease-out forwards}
@keyframes xmNote{0%{opacity:0;transform:translate(0,0) scale(.5) rotate(-10deg)}20%{opacity:1}
  100%{opacity:0;transform:translate(var(--dx),var(--up)) scale(1.1) rotate(12deg)}}
.xm-spark{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;background:#f3cf7a;
  clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);
  filter:drop-shadow(0 0 3px rgba(243,207,122,.9));animation:xmSparkle .9s ease-out forwards}
.xm-spark.is-snow{background:#fff;clip-path:circle(38%);filter:drop-shadow(0 0 2px rgba(255,255,255,.9))}
@keyframes xmSparkle{0%{opacity:1;transform:translate(0,0) scale(var(--s)) rotate(0)}
  100%{opacity:0;transform:translate(var(--dx),22px) scale(0) rotate(120deg)}}

/* ---------- gift shower ---------- */
.xm-rain-anchor{display:none}
.xm-rain{position:fixed;inset:0;pointer-events:none;z-index:1043;overflow:hidden}
.xm-rain-gift{position:absolute;top:0;width:var(--s);animation:xmRain linear both;will-change:transform}
.xm-rain-gift .xm-gift-static{filter:drop-shadow(0 6px 8px rgba(0,0,0,.25))}
@keyframes xmRain{
  0%{transform:translate(0,-80px) rotate(0);opacity:0}
  8%{opacity:1}
  50%{transform:translate(var(--sway),50vh) rotate(calc(var(--spin) * .5))}
  90%{opacity:1}
  100%{transform:translate(calc(var(--sway) * -.4),calc(100vh + 40px)) rotate(var(--spin));opacity:0}}

/* ---------- hanging baubles ---------- */
.xm-baubles{position:absolute;top:0;display:flex;gap:22px;align-items:flex-start;z-index:4;pointer-events:none}
.xm-bauble{position:relative;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;
  animation:xmBauble 4.2s ease-in-out infinite;pointer-events:auto}
.xm-bauble:hover{animation-duration:1.2s}
.xm-baubles.is-still .xm-bauble{animation:none}
.xm-bauble-string{display:block;width:1px;height:var(--len);background:linear-gradient(rgba(217,168,78,.2),rgba(217,168,78,.9))}
.xm-bauble-ball{display:block;width:var(--size);height:auto;margin-top:-1px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}
@keyframes xmBauble{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@media (max-width:640px){.xm-baubles{transform:scale(.75);transform-origin:top right}}


/* ---------- Gifts ---------- */
.xm-gift,.xm-gift-static{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:flex-end;
  width:var(--s);padding:0;margin:0;border:0;background:none;line-height:0;-webkit-tap-highlight-color:transparent}
.xm-gift{cursor:pointer;pointer-events:auto;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}
.xm-gift:hover{transform:translateY(-3px) rotate(-2deg)}
.xm-gift:focus-visible{outline:2px solid #c8372d;outline-offset:4px;border-radius:4px}
.xm-gift-base{display:block;width:calc(var(--s) * .9);height:calc(var(--s) * .68);filter:drop-shadow(0 4px 5px rgba(0,0,0,.25))}
.xm-gift-lidwrap{display:block;width:var(--s);height:calc(var(--s) * .5);margin-bottom:calc(var(--s) * -.1);position:relative;z-index:1;transform-origin:20% 100%}
.xm-gift-lid{display:block;width:100%;height:100%;overflow:visible}
.xm-gift.is-open .xm-gift-lidwrap{animation:xmLidPop 1.1s cubic-bezier(.3,1.4,.5,1)}
@keyframes xmLidPop{0%{transform:none}25%{transform:translateY(-55%) rotate(-16deg)}70%{transform:translateY(-35%) rotate(-10deg)}100%{transform:none}}
.xm-sparks{position:absolute;left:50%;top:40%;width:0;height:0;pointer-events:none}
.xm-sparks i{position:absolute;left:-3px;top:-3px;width:6px;height:6px;background:#f3cf7a;
  clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);
  transform:rotate(var(--a)) translateY(0) scale(.4);opacity:0;animation:xmSpark .8s ease-out forwards}
.xm-sparks i:nth-child(even){background:#fff}
@keyframes xmSpark{20%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(-38px) scale(1)}}
.xm-pile{display:flex;align-items:flex-end;justify-content:center;gap:2px}
.xm-pop{animation:xmPopIn .6s cubic-bezier(.3,1.6,.5,1) both}
@keyframes xmPopIn{0%{transform:translateY(10px) scale(.3);opacity:0}100%{transform:none;opacity:1}}
.xm-fall{animation:xmFall .7s cubic-bezier(.5,0,.75,0) both,xmLand .5s .7s cubic-bezier(.3,1.6,.5,1)}
@keyframes xmFall{0%{transform:translateY(-53px)}100%{transform:translateY(0)}}
@keyframes xmLand{0%{transform:scale(1.12,.86)}100%{transform:none}}

.xm-msg{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);white-space:nowrap;
  padding:9px 14px;border-radius:999px;background:#0c0c0c;color:#f2ede6;border:1px solid rgba(200,55,45,.45);
  font:500 11px/1 'DM Sans',sans-serif;letter-spacing:.06em;box-shadow:0 10px 30px rgba(0,0,0,.3);
  pointer-events:none;animation:xmMsg 2.8s ease both;z-index:5}
.xm-msg::after{content:"";position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:#0c0c0c}
@keyframes xmMsg{0%{opacity:0;transform:translate(-50%,6px)}10%,85%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-4px)}}

/* ---------- Hero gifts ---------- */
.xm-hero-gifts{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:45}
.xm-hero-gifts .xm-msg{bottom:calc(100% + 12px)}
@media (max-width:767px){.xm-hero-gifts{left:20px;transform:none;bottom:92px}.xm-hero-gifts .xm-msg{left:0;transform:none;animation-name:xmMsgR}.xm-hero-gifts .xm-msg::after{left:40px}}
@keyframes xmMsgR{0%{opacity:0;transform:translateY(6px)}10%,85%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-4px)}}

/* ---------- Ladybug gift drop ---------- */
.xm-bgd-anchor{position:relative;height:0;width:100%;flex:none}
.xm-bgd{position:absolute;bottom:0;width:120px;z-index:6;pointer-events:none}
.xm-bgd-rigbox{position:absolute;inset:0;overflow:hidden}
.xm-bgd-rig{position:absolute;left:50%;top:0;width:60px;margin-left:-30px;display:flex;flex-direction:column;align-items:center;
  transform:translateY(-150px);will-change:transform}
.xm-bgd.phase-down .xm-bgd-rig,.xm-bgd.phase-drop .xm-bgd-rig,.xm-bgd.phase-wave .xm-bgd-rig{
  transform:translateY(var(--down));transition:transform 2.5s cubic-bezier(.25,.8,.3,1)}
.xm-bgd.phase-up .xm-bgd-rig,.xm-bgd.phase-done .xm-bgd-rig{transform:translateY(-150px);transition:transform 1.9s cubic-bezier(.6,0,.4,1)}
.xm-bgd-thread{position:absolute;bottom:calc(100% - 6px);left:50%;width:1px;height:600px;margin-left:-.5px;
  background:linear-gradient(to bottom,transparent,rgba(120,110,100,.55) 45%,rgba(120,110,100,.75))}
.xm-bgd-swing{display:flex;flex-direction:column;align-items:center;transform-origin:50% -40px;animation:xmSwing 3.2s ease-in-out infinite}
@keyframes xmSwing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.xm-bgd-bug{display:block;width:46px;height:auto;filter:drop-shadow(0 5px 6px rgba(0,0,0,.22))}
.xm-bgd.phase-wave .xm-bgd-bug{animation:xmWiggle .5s ease-in-out 3}
@keyframes xmWiggle{0%,100%{transform:rotate(0)}30%{transform:rotate(-12deg)}70%{transform:rotate(12deg)}}
.xm-pompom{transform-box:fill-box;transform-origin:center}
.xm-bgd.phase-wave .xm-pompom{animation:xmBob .5s ease-in-out 3}
.xm-bgd-carry{display:flex;flex-direction:column;align-items:center}
.xm-bgd-ribbon{display:block;width:1.5px;height:10px;background:#d9a84e}
.xm-bgd .xm-pile{position:absolute;left:0;right:0;bottom:0}
.xm-bgd .xm-msg{bottom:66px}
.xm-bgd.is-left .xm-msg{left:0;transform:none;animation-name:xmMsgR}
.xm-bgd.is-left .xm-msg::after{left:40px}
.xm-bgd.is-right .xm-msg{left:auto;right:0;transform:none;animation-name:xmMsgR}
.xm-bgd.is-right .xm-msg::after{left:auto;right:40px}
@media (max-width:640px){.xm-bgd{transform:scale(.82);transform-origin:bottom center}}

@media (prefers-reduced-motion:reduce){
  .xm-gift,.xm-pop,.xm-fall,.xm-msg,.xm-gift.is-open .xm-gift-lidwrap,.xm-star{animation:none!important;transition:none}
  .xm-bgd-rig{display:none}
}
@media print{.xm-fx,.xm-rain,.xm-baubles,.xm-dock,.xm-snow,.xm-lights,.xm-flight,.xm-toggle,.xm-bgd,.xm-hero-gifts,.xm-footer-snow{display:none!important}}
`;
