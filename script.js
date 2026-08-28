const translations = {
  zh: {
    "nav.about":"關於","nav.work":"演出與事蹟","nav.contact":"聯絡",
    "hero.availability":"目前開放演出與合作 / 2025","hero.intro":"你好，我是","hero.name1":"林家妤","hero.name2":"CHIAYU LIN.",
    "hero.description":"用鼓聲與動作，將每一刻情緒<br>分享給願意聆聽的你。","hero.discover":"聽見我的節奏","hero.location":"TAIPEI — PLAYING FOR EVERYONE","hero.scroll":"SCROLL TO EXPLORE",
    "about.label":"01 / 關於我","about.heading":"跟著節拍，<br>自在<span>表達。</span>","about.text":"我是林家妤，一位持續學習音樂的鼓手。我相信鼓點與肢體動作不只是節奏，更是情緒最直接的語言；我喜歡把心裡的感受，透過每一次擊打分享給大家。","about.link":"一起聽見我的節奏",
    "stats.years":"年鼓齡","stats.projects":"場舞台演出","stats.awards":"首練習中的曲目","stats.countries":"種喜愛的節奏風格",
    "work.label":"02 / 年度音樂會","work.heading":"讓鼓聲與心跳<br>一起<span>共振。</span>","project1.title":"擊心年度音樂會","project1.type":"大型年度音樂會・鼓組演出","project2.title":"翼動鼓魂年度音樂會","project2.type":"大型年度音樂會・鼓組演出",
    "interests.label":"03 / 我的音樂日常","interest1":"打鼓，讓身體跟著節奏走","interest2":"練習新的節拍與律動","interest3":"用動作表達當下的感受","interest4":"和大家分享音樂的快樂",
    "contact.label":"04 / 聯絡我","contact.kicker":"想一起玩音樂？","contact.note":"歡迎聯絡我，聊聊演出、<br>合作或任何和節奏有關的事。","footer":"MADE WITH RHYTHM IN TAIPEI"
  },
  en: {
    "nav.about":"About","nav.work":"Performances","nav.contact":"Contact",
    "hero.availability":"OPEN FOR GIGS & COLLABORATION / 2025","hero.intro":"Hello, I’m","hero.name1":"CHIAYU","hero.name2":"LIN.",
    "hero.description":"I use drums and movement to share<br>every emotion with people who listen.","hero.discover":"Hear my rhythm","hero.location":"TAIPEI — PLAYING FOR EVERYONE","hero.scroll":"SCROLL TO EXPLORE",
    "about.label":"01 / ABOUT ME","about.heading":"Follow the beat.<br>Express <span>freely.</span>","about.text":"I'm Chiayu Lin, a drummer who is always learning music. To me, drumbeats and movement are more than rhythm—they are the most direct language of emotion. I love sharing what I feel through every strike.","about.link":"Listen to my rhythm",
    "stats.years":"years of drumming","stats.projects":"live-stage performances","stats.awards":"songs in current practice","stats.countries":"rhythmic styles I love",
    "work.label":"02 / ANNUAL CONCERTS","work.heading":"Where drumbeats and<br>hearts <span>resonate.</span>","project1.title":"Jixin Annual Concert","project1.type":"Large-scale annual concert · Drums","project2.title":"Winged Drum Soul Annual Concert","project2.type":"Large-scale annual concert · Drums",
    "interests.label":"03 / MY MUSICAL DAYS","interest1":"Drumming and moving with the beat","interest2":"Practising new grooves and rhythms","interest3":"Using movement to express the moment","interest4":"Sharing the joy of music with everyone",
    "contact.label":"04 / CONTACT","contact.kicker":"Want to make music together?","contact.note":"Get in touch for performances,<br>collaborations, or anything rhythmic.","footer":"MADE WITH RHYTHM IN TAIPEI"
  }
};
let lang = "zh";
const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
function setLanguage() {
  all("[data-i18n]").forEach(el => el.innerHTML = translations[lang][el.dataset.i18n]);
  $(".lang-toggle").textContent = lang === "zh" ? "EN" : "繁中";
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.title = lang === "zh" ? "林家妤 — 鼓手・音樂創作者" : "Chiayu Lin — Drummer & Music Learner";
  if (window.gsap) gsap.fromTo("[data-i18n]", {opacity:.25,y:6}, {opacity:1,y:0,stagger:.015,duration:.35});
}
$(".lang-toggle").addEventListener("click", () => { lang = lang === "zh" ? "en" : "zh"; setLanguage(); });
$(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  $(".theme-toggle span").textContent = document.body.classList.contains("light") ? "☾" : "☼";
  localStorage.setItem("chiayu-theme", document.body.classList.contains("light") ? "light" : "dark");
});
if (localStorage.getItem("chiayu-theme") === "light") $(".theme-toggle").click();
document.addEventListener("mousemove", e => { const glow = $(".cursor-glow"); glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({defaults:{ease:"power4.out"}});
  tl.from(".nav",{y:-35,opacity:0,duration:.8}).from(".eyebrow,.intro",{y:25,opacity:0,stagger:.12,duration:.65},"-=.35").from(".title-line",{y:155,opacity:0,stagger:.16,duration:1.15},"-=.4").from(".hero-description,.hero-bottom",{y:25,opacity:0,stagger:.13,duration:.65},"-=.5").from(".hero-art",{scale:.5,opacity:0,duration:1.35},"-=1.1");
  all(".reveal").forEach(el => gsap.from(el,{scrollTrigger:{trigger:el,start:"top 86%"},y:38,opacity:0,duration:.8,ease:"power3.out"}));
  all(".display-text").forEach(el => gsap.from(el,{scrollTrigger:{trigger:el,start:"top 80%"},y:80,opacity:0,duration:1,ease:"power4.out"}));
  all(".stat strong").forEach(el => { const target = +el.dataset.count; ScrollTrigger.create({trigger:el,start:"top 85%",once:true,onEnter:() => gsap.to({v:0},{v:target,duration:1.5,ease:"power2.out",onUpdate:function(){el.textContent=Math.floor(this.targets()[0].v)}})}); });
  gsap.to(".hero-art",{scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1},y:170,rotation:16});
  all(".interest-row").forEach(row => gsap.from(row,{scrollTrigger:{trigger:row,start:"top 92%"},x:-40,opacity:0,duration:.65}));
}
all(".magnetic").forEach(el => {
  el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(); gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.16,y:(e.clientY-r.top-r.height/2)*.16,duration:.3}); });
  el.addEventListener("mouseleave", () => gsap.to(el,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"}));
});
