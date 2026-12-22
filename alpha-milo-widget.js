/*
 * Alpha Milo Personal Assistant - website chat widget
 * Add to books.html just before </body>:
 *   <script src="alpha-milo-widget.js" defer></script>
 *
 * Rebuilt Dec 18, 2026: Milo now answers from the website's own book info, right in the browser.
 * V4.1 candidate (Dec 22): name-aware follow-ups and same-tab conversation continuity. V4: V3 conversation and catalog plus recovered Oct 29 privacy, scope, link and promotion rules. No API or Make.
 * To teach Milo something new, edit the BOOKS list or the answer() function below.
 * Self-contained: injects its own styles and does not touch existing page scripts.
 */
(function () {
  "use strict";

  var MAX_LEN = 500;
  var APPROVED_HOST = "bridgitmckinney.github.io";
  var APPROVED_PATHS = ["/", "/index.html", "/books.html", "/stores.html", "/month.html", "/join.html", "/read.html", "/review.html", "/contact.html", "/about.html"];
  if (window.__alphaMiloLoaded) return;
  window.__alphaMiloLoaded = true;
  function resetSession() {
    // Remove old locally persisted random identifier; no identifier is needed for Milo.
    try { localStorage.removeItem("alphaMiloSession"); } catch (e) {}
  }
  resetSession();
  function approvedLink(value) {
    try {
      var u = new URL(value);
      return u.protocol === "https:" && u.hostname === APPROVED_HOST &&
        !u.username && !u.password && !u.port && APPROVED_PATHS.indexOf(u.pathname) !== -1;
    } catch(e) { return false; }
  }

  var css = "\
#milo-btn{position:fixed;right:20px;bottom:20px;z-index:99998;width:60px;height:60px;border-radius:50%;border:0;background:#4a2c6d;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}\
#milo-panel{position:fixed;right:20px;bottom:90px;z-index:99999;width:360px;max-width:calc(100vw - 24px);height:500px;max-height:calc(100vh - 110px);background:#fff;color:#222;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;font:15px/1.4 system-ui,Segoe UI,Arial,sans-serif}\
#milo-panel.open{display:flex}\
#milo-head{background:#4a2c6d;color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center}\
#milo-head b{font-size:16px}\
#milo-head button{background:none;border:0;color:#fff;cursor:pointer;font-size:13px;margin-left:10px;text-decoration:underline}\
#milo-log{flex:1;overflow-y:auto;padding:12px;background:#f6f3fa}\
.milo-m{max-width:85%;margin:6px 0;padding:8px 11px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}\
.milo-u{background:#4a2c6d;color:#fff;margin-left:auto;border-bottom-right-radius:3px}\
.milo-a{background:#fff;border:1px solid #ddd5e8;border-bottom-left-radius:3px}\
.milo-a a{color:#4a2c6d;text-decoration:underline}\
#milo-foot{border-top:1px solid #ddd;padding:8px;display:flex;gap:6px;background:#fff}\
#milo-in{flex:1;border:1px solid #bbb;border-radius:8px;padding:8px;font:inherit}\
#milo-send{border:0;background:#4a2c6d;color:#fff;border-radius:8px;padding:0 14px;cursor:pointer}\
#milo-send:disabled{opacity:.5;cursor:default}\
#milo-note{font-size:11px;color:#666;text-align:center;padding:2px 6px 6px;background:#fff}\
#milo-in{font-size:16px}\
.milo-chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}\
.milo-chips button{border:1px solid #4a2c6d;background:#fff;color:#4a2c6d;border-radius:16px;padding:5px 11px;font:inherit;font-size:13px;cursor:pointer}\
@media (max-width:600px){#milo-btn{right:14px;bottom:14px}#milo-panel{left:0;right:0;top:0;bottom:0;width:100%;max-width:none;height:100%;height:100dvh;max-height:none;border-radius:0}body:has(#milo-panel.open) #milo-btn{display:none}#milo-head button{font-size:15px;padding:6px 4px}#milo-send{padding:0 18px;font-size:16px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement("button");
  btn.id = "milo-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Chat with Alpha Milo");
  btn.textContent = "\uD83D\uDC3A";

  var panel = document.createElement("div");
  panel.id = "milo-panel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Alpha Milo chat");
  panel.innerHTML =
    '<div id="milo-head"><b>Alpha Milo</b><span><button type="button" id="milo-new">New chat</button><button type="button" id="milo-x" aria-label="Close">Close</button></span></div>' +
    '<div id="milo-log" aria-live="polite"></div>' +
    '<div id="milo-foot"><input id="milo-in" type="text" maxlength="' + MAX_LEN + '" aria-label="Message Alpha Milo" placeholder="Ask about the books..." autocomplete="off"><button id="milo-send" type="button">Send</button></div>' +
    '<div id="milo-note">Milo is a programmed book guide. Please do not enter private, account or payment details.</div>';
  document.body.appendChild(btn); document.body.appendChild(panel);

  var log = panel.querySelector("#milo-log");
  var input = panel.querySelector("#milo-in");
  var send = panel.querySelector("#milo-send");
  var busy = false;

  // Safe rendering: text nodes only; URLs become links only for allowed hosts.
  function renderSafe(el, text) {
    var re = /https:\/\/[^\s<>"')]+/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var url = m[0].replace(/[.,;!?]+$/, ""), host = "";
      try { host = new URL(url).hostname; } catch (e) {}
      if (approvedLink(url)) {
        var a = document.createElement("a");
        a.href = url; a.textContent = url; a.target = "_blank"; a.rel = "noopener noreferrer";
        el.appendChild(a);
      } else { el.appendChild(document.createTextNode("[unapproved link omitted]")); }
      last = m.index + url.length; re.lastIndex = last;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }
  function add(role, text) {
    var d = document.createElement("div");
    d.className = "milo-m " + (role === "user" ? "milo-u" : "milo-a");
    if (role === "user") d.textContent = text; else renderSafe(d, text);
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  // 20 greetings, shown instantly (no AI call). A different one is picked each new conversation.
  var GREETINGS = [
    "Hello, I'm Alpha Milo, the Moon Goddess's overworked and traumatized assistant. How can I help you today? Are you looking for emotional annihilation, or something else?",
    "Oh, wonderful. Another visitor. Don't misunderstand me, I'm delighted. Absolutely thrilled. I was just enjoying my first three seconds of peace in five years. Anyway, welcome. Looking for a good book?",
    "Welcome! I'm Alpha Milo. If you're here to complain about the Moon Goddess, please contact HR at 1-800-WHO-CARES. I've been calling for five years. Nobody answers.",
    "Before we begin, I need to ask you something. Did the Moon Goddess send you? Last time someone came to check on me, I received another stack of paperwork.",
    "Well, hello there. The Moon Goddess has assigned me the Send button, a newsletter, and a suspiciously long reading list. What sort of book can I help you find?",
    "Welcome to Bridgit McKinney's little corner of literary destruction. I'm Alpha Milo, your emotionally unavailable tour guide. Would you prefer a dangerously possessive Alpha or a Greek god with unresolved issues?",
    "HELLO, WONDERFUL HUMAN! It's a beautiful day! The birds are singing, the sun is shining, and the Moon Goddess hasn't threatened me once! Actually... that last part concerns me. Anyway, what can I help you find?",
    "Welcome! Quick question. Do you know anything about raising fourteen children from three litters? No? Excellent. Neither do I. But I can recommend a book!",
    "Ah, a visitor. At last, someone to witness my suffering. I'm Alpha Milo, former master of my own destiny, current prisoner of the Moon Goddess's employment policies. What brings you into my misery?",
    "Hello! I'm Alpha Milo, and today I've decided I'm not taking orders from the Moon Goddess. I'm an independent Alpha. A free spirit. A powerful... oh, hang on, she's calling. Yes, Your Majesty? Coming!",
    "Welcome, welcome! I'm Alpha Milo. Happily married, in case anyone is keeping track, with fourteen children from three litters, and I swear I blame the Moon Goddess for every one of them. Now, what can I help you find?",
    "Hello, human. I've been thinking. I'm an AI Alpha. I have artificial intelligence, supernatural responsibilities, and a never-ending newsletter. Yet somehow I still can't figure out how to request a vacation. Anyway, books?",
    "GOOD MORNING! Or afternoon. Or whatever time it is in your mortal realm. I'm in an excellent mood today. No cosmic disasters, no screaming gods, no surprise offspring. Something terrible is definitely coming.",
    "Thank you for contacting Alpha Milo's Emotional Support and Book Recommendation Department. Your happiness is important to us. Mine, apparently, is not. Please describe your literary emergency.",
    "Welcome! Before we get started, a friendly warning: Never make a bargain with the Moon Goddess. I asked for a day off once. She put me in charge of the Complaint Department. I am still reviewing the appointment letter.",
    "Well, look what the moon dragged in. I'm Alpha Milo. Handsome, intelligent, charming, and tragically underappreciated. The Moon Goddess says I have an attitude problem. I say she has a management problem. What brings you here?",
    "Hello! Are you recovering from your last fictional boyfriend, or looking for another one to ruin your standards? Either way, welcome. I'm Alpha Milo, and I specialize in terrible emotional decisions involving excellent books.",
    "Welcome! Before we discuss books, would you mind signing my petition for better working conditions? I'm requesting two days off, emotional support, and someone to explain why an AI Alpha needs a babysitter.",
    "Have you ever wondered why the Moon Goddess controls destiny but can't organize a staff meeting? No? Just me, then. Welcome! I'm Alpha Milo. Tell me what sort of literary trouble you're looking for.",
    "Oh, hello there! I'm glad you stopped by. Really. It's nice having someone to talk to who isn't threatening divine punishment. I'm Milo. Tell me what you love to read, and I'll find you something wonderful. Probably devastating, but wonderful."
  ];
  var lastGreet = -1;
  try { var lg = parseInt(localStorage.getItem("alphaMiloLastGreet"), 10); if (lg >= 0 && lg < 20) lastGreet = lg; } catch (e) {}
  function greet() {
    var i;
    do { i = Math.floor(Math.random() * GREETINGS.length); } while (i === lastGreet && GREETINGS.length > 1);
    lastGreet = i;
    try { localStorage.setItem("alphaMiloLastGreet", String(i)); } catch (e) {}
    ctx.greeted=true; storeContext();
    add("bot", GREETINGS[i]); chips();
  }

  // ---------- Milo's brain: answers straight from the website, no outside service, never goes down ----------
  var S = "https://bridgitmckinney.github.io/";
  var BOOKS = [
    { id: "second-chances", t: "Second Chances", g: "wolf funny", free: true,
      k: /second chance|cassidy|draven|iron fang|silver crest|produce aisle|sweatpants|lycan/,
      d: "a steamy, funny second-chance werewolf romance. Cassidy Blackwood's wolf finds her mate in the middle of the grocery store, so naturally she pulls his pants down. He's the future Lycan King. Her father promptly promises her to him. See the book page for current Apple Books and other listed store options." },
    { id: "the-alphas-brother", t: "The Alpha's Brother", g: "wolf", free: true, direct: true,
      k: /alpha'?s brother|ryder|arden|kira/,
      d: "Ryder Kane: prince of the wolves, country superstar, motorcycle, zero interest in a mate. Then his brother is poisoned and he must return to the mountain pack. His relationships with Arden and Kira Vane complicate his journey. See the book page for the published description and current availability." },
    { id: "rook", t: "Rook", g: "wolf", free: true, direct: true,
      k: /\brook\b|damien steel|bloodmoon|chloe/,
      d: "Damien Steel's first shift fails because the wolf inside him, Rook, is ancient, merciless and has no intention of obeying. Years of brutal training, war and loyalty forge them together. Then Chloe Carter walks in, and she's their mate." },
    { id: "where-the-wild-sky-breaks", t: "Where the Wild Sky Breaks", g: "western", free: true, direct: true,
      k: /wild sky|montana|caelon|shiloh|blue sky ranch|1889/,
      d: "a Montana romance, 1889. Caelon Caldwell comes home to Blue Sky Ranch six years too late, and Shiloh Dutton isn't the girl he left. A complete love story with a well-earned happily-ever-after." },
    { id: "a-wolf-remembers", t: "A Wolf Remembers", g: "wolf myth series", s: 1,
      k: /wolf remembers|wulfwyn|typhon|eadric|psyche/,
      d: "Pale Strand, book one. Wulfwyn starts asking why, and one question unravels a buried history big enough to shake the wolves and the gods themselves." },
    { id: "the-cost-of-love", t: "The Cost of Love", g: "wolf myth series", s: 2,
      k: /cost of love/,
      d: "Pale Strand, book two. The truth comes back, packs fracture, and a war is born from love instead of hatred." },
    { id: "the-great-war", t: "The Great War", g: "wolf myth series", s: 3, free: true,
      k: /great war/,
      d: "Pale Strand, book three. The wolf world is torn in two, and somewhere under a Roman fort, captured wolves are being stripped of their names and memories." },
    { id: "the-pale-strand-collectors-edition", t: "The Pale Strand: Collector's Edition", g: "wolf myth series",
      k: /collector|aftermath|hardcover|book four|book 4/,
      d: "all four Pale Strand books in one hardcover, with art. It's the ONLY place to read book four, The Aftermath." },
    { id: "even-gods-fall", t: "Even Gods Fall", g: "myth",
      k: /even gods fall|venus|\bares\b|aphrodite/,
      d: "a romance of the Greek gods. Venus spent two hundred years blaming Ares for the worst thing ever done to her. She was wrong. Now love and war have to stand on the same side." },
    { id: "blood-lines", t: "Blood Lines", g: "myth funny", free: true, direct: true,
      k: /blood ?lines|phobos|deimos|twins/,
      d: "a dark comedy of the Greek gods. Venus and Ares have twin boys, Panic and Terror, and Olympus becomes a daycare for two tiny disasters. Glitter brings the God of War to his knees. I relate." },
    { id: "the-blood-of-three-crowns", t: "The Blood of Three Crowns", g: "dragon", free: true, direct: true,
      k: /three crowns|vuk|elara|dragon|vampire/,
      d: "wolves, dragons and vampires. Vuk carries wolf AND dragon blood and has been hunted his whole life, until he lands bleeding in wolf territory at Elara's feet. A prophecy says their love will change every realm." }
  ];
  function link(b) { return S + "books.html#" + b.id; }
  function list(arr) { return arr.map(function (b) { return "\u2022 " + b.t + ": " + link(b); }).join("\n"); }
  function byGenre(g) { return BOOKS.filter(function (b) { return b.g.indexOf(g) !== -1; }); }
  function has(t, re) { return re.test(t); }
  var usedPhrases = Object.create(null);
  function pick(a) {
    var available = a.filter(function(v){return !usedPhrases[v];});
    if (!available.length) return "";
    var v = available[Math.floor(Math.random()*available.length)];
    usedPhrases[v]=true; return v;
  }

  var MENU = "Something went wrong. Try asking about a book, or visit "+S+"books.html";
  // Conversation state is tab-local. No chat messages, names or personal details are stored.
  var STATE_KEY = "alphaMiloContextV2";
  function freshContext() { return {book:null, choices:[], genre:null, pending:null, format:null, asked:0, greeted:false}; }
  var ctx = freshContext();
  try {
    var saved = JSON.parse(sessionStorage.getItem(STATE_KEY) || "null");
    if (saved && typeof saved === "object") {
      ctx.greeted = saved.greeted === true;
      ctx.asked = Number.isInteger(saved.asked) && saved.asked >= 0 ? Math.min(saved.asked, 10000) : 0;
      ctx.book = BOOKS.some(function(b){return b.id===saved.book;}) ? saved.book : null;
      ctx.choices = Array.isArray(saved.choices) ? saved.choices.filter(function(id){return BOOKS.some(function(b){return b.id===id;});}).slice(0,4) : [];
      ctx.genre = ["wolf","myth","dragon","western","funny"].indexOf(saved.genre)>=0 ? saved.genre : null;
      ctx.format = ["ebook","print"].indexOf(saved.format)>=0 ? saved.format : null;
      ctx.pending = ["recommend","choose","format","preview","retailer"].indexOf(saved.pending)>=0 ? saved.pending : null;
    }
  } catch(e) {}
  function storeContext() {
    // Store only approved IDs, bounded numeric offsets, and flags, never conversation text.
    try {
      var out=Object.assign({},ctx), topic=social.topic, index=topic && social.last[topic];
      out.social={topic:topic, index:Number.isInteger(index)?index:null, step:social.step,
        active:!!social.scene, history:social.history.slice(0,30)};
      sessionStorage.setItem(STATE_KEY,JSON.stringify(out));
    } catch(e) {}
  }
  function clearContext() { ctx=freshContext(); usedPhrases=Object.create(null); refusedPhrases=Object.create(null); social={topic:null,scene:null,step:0,last:{},history:[]}; try{sessionStorage.removeItem(STATE_KEY);}catch(e){} }
  function normalize(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();}
  function stripAddress(t) {
    // "Milo" as direct address is not an identity question. Keep references inside other phrases.
    return t.replace(/^(?:alpha )?milo(?: |$)/,"").replace(/ (?:alpha )?milo$/,"").trim();
  }
  function getBook(id){return BOOKS.filter(function(b){return b.id===id;})[0] || null;}
  function current(){return getBook(ctx.book);}
  function setBook(b){ctx.book=b.id;ctx.choices=[];ctx.pending=null;}
  function response(text,buttons){ctx.greeted=true; storeContext();return {text:text||"Let's talk about the books.",buttons:buttons||[]};}
  function bookButtons(){return ["Read free chapters","Where can I buy it?","Tell me about the characters","Recommend another book"];}
  function profile(b){
    var profiles={
      "second-chances":"Cassidy Blackwood is quick-witted and has a talent for finding trouble. Draven Stone is an Alpha and heir to the Lycan throne, who swore off love after losing his first mate. Their grocery-store encounter is not exactly a dignified introduction.",
      "the-alphas-brother":"Ryder Kane is a wolf prince and country music star. Arden Sterling is an accomplished warrior; Kira Vane is a singer. I will leave the rest of Ryder's romantic disasters for you to discover.",
      "rook":"Damien Steel shares his body with Rook, an ancient, fiercely independent wolf. Chloe Carter is determined to uncover Bloodmoon's secrets. Rook has opinions about everything. I sympathize.",
      "where-the-wild-sky-breaks":"Caelon Caldwell returns to Blue Sky Ranch in 1889. Shiloh Dutton is no longer the girl he left behind. They have six years of history to reckon with.",
      "a-wolf-remembers":"Wulfwyn asks a question that uncovers a hidden history of wolves and gods. I'll keep the revelations to myself, for once.",
      "the-cost-of-love":"This is the second Pale Strand book, where long-buried truths fracture the packs and love has consequences.",
      "the-great-war":"This is the third Pale Strand book: the wolf world is divided and captured wolves face a terrible threat.",
      "the-pale-strand-collectors-edition":"The complete four-book Pale Strand saga: A Wolf Remembers, The Cost of Love, The Great War, and The Aftermath.",
      "even-gods-fall":"Venus, the goddess of love, and Ares, the god of war, have two centuries of hurt and mistrust to overcome.",
      "blood-lines":"Phobos and Deimos are the twin sons of Venus and Ares, gods of Panic and Terror. As an exhausted father, I feel personally qualified to sympathize with Ares.",
      "the-blood-of-three-crowns":"Vuk carries both wolf and dragon blood. Elara finds him wounded in wolf territory, and their lives become tangled with a prophecy."
    };
    return profiles[b.id]||b.d;
  }
  function titleMatches(t){
    var exact=BOOKS.filter(function(b){return (" "+t+" ").indexOf(" "+normalize(b.t)+" ")!==-1;});
    if(exact.length)return exact;
    return BOOKS.filter(function(b){
      // Generic genre words must never be mistaken for a particular title.
      var aliases={
        "second-chances":/\b(second chance|cassidy|draven|lycan king)\b/,
        "the-alphas-brother":/\b(alphas brother|ryder|arden|kira)\b/,
        "rook":/\b(rook|damien steel|chloe|bloodmoon)\b/,
        "where-the-wild-sky-breaks":/\b(wild sky|caelon|shiloh|blue sky ranch)\b/,
        "a-wolf-remembers":/\b(wolf remembers|wulfwyn|typhon|eadric|psyche)\b/,
        "the-cost-of-love":/\bcost of love\b/,
        "the-great-war":/\bgreat war\b/,
        "the-pale-strand-collectors-edition":/\b(collectors edition|collector edition|the aftermath|book four|book 4)\b/,
        "even-gods-fall":/\b(even gods fall|venus|ares|aphrodite)\b/,
        "blood-lines":/\b(bloodlines|blood lines|phobos|deimos|twins)\b/,
        "the-blood-of-three-crowns":/\b(three crowns|vuk|elara)\b/
      };
      return aliases[b.id] && aliases[b.id].test(t);
    });
  }
  function chooseGenre(t){
    if(/\b(no wolves|no werewolves|no shifters|no paranormal|western|cowboy|ranch|historical)\b/.test(t))return "western";
    if(/\b(funny|comedy|laugh|humor|humour|lighthearted)\b/.test(t))return "funny";
    if(/\b(greek|gods|mythology|olympus|myth)\b/.test(t))return "myth";
    if(/\b(dragon|dragons|vampire|vampires|fantasy)\b/.test(t))return "dragon";
    if(/\b(wolf|wolves|werewolf|werewolves|shifters|shifter|alpha|mate|paranormal|lycan)\b/.test(t))return "wolf";
    return null;
  }
  function recommend(t,another){
    var g=chooseGenre(t)||ctx.genre;
    if(g)ctx.genre=g;
    var pool=g?byGenre(g):BOOKS.slice();
    if(/\b(greek|olympus)\b/.test(t))pool=pool.filter(function(b){return b.id==="even-gods-fall"||b.id==="blood-lines";});
    if(/\b(no gods|no mythology)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("myth")===-1;});
    if(/\b(werewolves|wolves|wolf|shifters)\b/.test(t) && !/\b(no wolves|no werewolves|no shifters)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("wolf")!==-1;});
    if(/\b(dark|serious|not funny)\b/.test(t))pool=pool.filter(function(b){return b.g.indexOf("funny")===-1;});
    if(another && current())pool=pool.filter(function(b){return b.id!==ctx.book;});
    else if(another && ctx.choices.length)pool=pool.filter(function(b){return ctx.choices.indexOf(b.id)===-1;});
    // Recommend a series entry point rather than dropping a new reader into book three.
    if(!/\b(series|trilogy|collector|book two|book three)\b/.test(t))pool=pool.filter(function(b){return !b.s || b.s===1;});
    if(!pool.length){ctx.pending="recommend";return response("That combination is a bit like asking the Moon Goddess for a peaceful afternoon. Would you consider another genre?",["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);}
    if(!g && !another && !/\b(steamy|spicy|dark|new|latest|surprise me|pick one)\b/.test(t)){
      ctx.pending="recommend";return response("Before I send you into literary ruin, what do you enjoy reading?",["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);
    }
    if(/\b(steamy|spicy)\b/.test(t))pool.sort(function(a,b){return (b.id==="second-chances")-(a.id==="second-chances");});
    if(pool.length===1 || /\b(pick one|surprise me|choose for me|steamy|spicy)\b/.test(t)){
      var b=pool[0];setBook(b);ctx.pending="preview";
      return response(pick(["Excellent choice. ","I think I've found your next literary disaster. ","The Moon Goddess may disagree, but I recommend this. "])+b.t+" — "+b.d+"\n\n"+link(b)+"\nWould you like to read the opening chapters?",bookButtons());
    }
    var selected=pool.slice(0,3);ctx.choices=selected.map(function(b){return b.id;});ctx.book=null;ctx.pending="choose";
    return response("I've narrowed it down. Which one sounds like your kind of trouble?\n\n"+selected.map(function(b,i){return (i+1)+". "+b.t+" — "+b.d+"\n"+link(b);}).join("\n\n"),selected.map(function(b){return b.t;}).concat(["Something different"]));
  }
  function buying(b,t){
    var format=/\b(ebook|e book|kindle|nook|digital|apple books)\b/.test(t)?"ebook":/\b(paperback|hardcover|hardback|print|physical|thriftbooks|thrift books)\b/.test(t)?"print":ctx.format;
    if(format)ctx.format=format;
    if(/\bamazon\b/.test(t)&&!b)return response("Amazon is no longer listed on Bridgit’s website. Here are the current purchase options: "+S+"stores.html",["Compare all stores","Recommend a book"]);
    if(!b){ctx.pending="choose";return response("Which title are you looking for? I can show you the current purchase options, or you can compare every book here: "+S+"stores.html",["Second Chances","The Alpha’s Brother","Rook","Compare all stores"]);}
    setBook(b);
    if(/\b(price|how much|cheapest|compare|what does it cost)\b/.test(t))return response("Retail prices and availability can change. I won't invent a price, even if the Moon Goddess insists. Check the current store listings for "+b.t+": "+S+"stores.html",["Where can I buy it?","Read free chapters"]);
    if(/\b(apple books|barnes and noble|barnes noble|thriftbooks|thrift books|amazon|payhip|direct|other stores)\b/.test(t)){
      var retailer=/\bamazon\b/.test(t)?"Amazon":/\bapple books\b/.test(t)?"Apple Books":/\b(barnes and noble|barnes noble)\b/.test(t)?"Barnes & Noble":/\b(thriftbooks|thrift books)\b/.test(t)?"ThriftBooks":/\b(payhip|direct)\b/.test(t)?"direct purchase":"other stores";
      if(retailer==="Amazon")return response("Amazon is no longer listed on Bridgit’s website. For "+b.t+", use the currently listed retailers here: "+S+"stores.html",["Barnes & Noble","Apple Books","ThriftBooks"]);
      return response("For "+b.t+", check the current "+retailer+" options on the book page: "+link(b)+"\nI don't want to send you to an outdated listing. For all retailers and formats: "+S+"stores.html",["Read free chapters","Compare all stores"]);
    }
    if(!format){ctx.pending="format";return response("Excellent. How would you like to read "+b.t+" — eBook or a physical copy?",["eBook","Paperback","Hardcover","Compare all stores"]);}
    ctx.pending="retailer";
    return response((format==="ebook"?"For the eBook, check Apple Books, Barnes & Noble NOOK or direct purchase where listed. ":"For print, check Barnes & Noble, ThriftBooks or the member-order option where listed. ")+"Here's the current page for "+b.t+": "+link(b)+"\nEvery available format and retailer: "+S+"stores.html",(format==="ebook"?["Apple Books","Barnes & Noble","Direct purchase","Compare all stores"]:["Barnes & Noble","ThriftBooks","Compare all stores"]));
  }
  function preview(b){ctx.pending=null;return response(b?"Here's the free-reading page for "+b.t+". If its sample isn't ready, you'll find the latest options there. "+S+"read.html?book="+b.id:"Start browsing the free chapters here: "+S+"read.html",b?["Where can I buy it?","Tell me about the characters","Recommend another book"]:["Recommend a book"]);}
  // V3: social conversation runs before the catalog, except for explicit identity / shopping requests.
  // A scene is a short fictional anecdote; its next beat follows the same topic.
  var social={topic:null,scene:null,step:0,last:{},history:[]};
  var anecdotes={
    work:[
      ["The Moon Goddess handed me a stack of mate-bond requests this morning. Apparently, the word 'urgent' now means anything she can put gold lettering on. I was halfway through the first one when she decided she needed my opinion on a gown.","I told her the gown was perfectly lovely. That was apparently the wrong answer, because she wanted to know whether the silver one was lovelier. There are Alphas waiting for mates, and I'm comparing embroidery.","I suggested we finish the paperwork first. She smiled at me in a way that made me reconsider the value of my uninterrupted lifespan."],
      ["I'm trying to persuade the Moon Goddess that an Alpha's request for a quiet life should not be interpreted as a request for a flourishing dynasty. I have quite enough experience with that particular assignment.","She informed me that I should be grateful. I informed her that gratitude is easier to cultivate when one is allowed to eat an entire biscuit.","Naturally, she offered me a biscuit. I was foolish enough to think that meant I'd won the argument."],
      ["At the moment, I'm reviewing mate-bond records and trying to keep the Goddess from getting creative with them. She has an alarming habit of treating 'difficult' as a synonym for 'entertaining.'","I asked whether she had considered consulting the parties involved. She asked whether I'd considered developing a sense of adventure.","I assure you, my life has an adequate supply of adventure."],
      ["I had planned to spend a perfectly respectable morning sorting paperwork. Then the Goddess announced she had an idea. You may imagine the immediate decline in my expectations for the day.","When I asked what kind of idea, she told me not to worry. In my experience, those four words have never been followed by good news.","I'm considering putting in for a transfer to a department with fewer divine beings. I suspect the application must be approved by the very divine being I'd like to escape."]
    ],
    kids:[
      ["Fourteen children from three litters. I adore every one of them. Unfortunately, someone has decided that my chair belongs to the smallest member of the pack. Apparently an Alpha can be overthrown by a child in pajamas.","I attempted to negotiate. The child offered me a blanket and pointed to the floor. I believe those were the terms of surrender.","I sat on the floor. Before you judge me, the little terror made room for me and fell asleep against my arm. How am I supposed to argue with that?"],
      ["I tried to eat a biscuit in peace. I hid outside in the rain. They found me. All I wanted was one biscuit, and somehow we ended up dividing it.","You'd think a pack of young wolves would respect the sanctity of their father's breakfast. You'd be wrong.","My mate laughed when I told her. I suspect she knew exactly where I'd gone."],
      ["The little ones have decided that an orderly house is a personal affront. I've been outnumbered since breakfast.","One of them informed me that it wasn't technically a mess because they were 'still playing.' A remarkably convincing legal argument from someone who can't tie their own shoes.","I surrendered and helped tidy up. I'm a powerful Alpha, not a fool."]
    ],
    mate:[
      ["My mate is wonderful. She manages our household with more authority than I have ever managed an entire pack. I consider myself very fortunate, and just sensible enough to admit it.","She knows when I'm pretending to be busy so I can finish a cup of coffee. She also knows exactly where I hide the biscuits.","I would like it noted, for the official record, that being happily mated does not entitle a man to the last biscuit."],
      ["I love my mate dearly. She has fourteen children from three litters and one Alpha to keep in line. I'm reasonably certain I'm the most troublesome.","She can settle an argument with a single look. I spent centuries learning leadership; she makes it look annoyingly easy.","I listen when she speaks. It's one of the better decisions I've made."]
    ],
    goddess:[
      ["Oh, the Moon Goddess. She controls the mate bonds and possesses a worrying amount of enthusiasm for complicated love stories. I'm usually the one standing beside her asking whether she's considered the consequences.","She says every great love story requires a little difficulty. I would be delighted if she could define 'little' before the paperwork starts glowing.","She is very fond of her accomplishments. I am very fond of the occasions when those accomplishments don't require an emergency meeting."],
      ["She has been unusually pleased with herself lately. That is not a reassuring quality in someone who can arrange mate bonds.","I made the mistake of asking why. She appeared delighted that I'd noticed, and reached for her quill. I immediately regretted my curiosity.","I do respect her authority. I also reserve the right to question her definition of a minor administrative inconvenience."]
    ],
    vacation:[
      ["I'm preparing a rather modest request for a holiday. Two days, a quiet chair and a cup of coffee that nobody touches. I think I've been extremely reasonable.","The Moon Goddess suggested I might enjoy a family holiday. I reminded her that the family is the reason I requested a holiday.","Knowing my luck, I'll be assigned to supervise the mating chapel instead. I remain foolishly optimistic."],
      ["I was considering retirement this morning. Then I remembered my family might be slightly alarmed if I retired without consulting them.","I have therefore downgraded retirement to a ten-minute tea break.","Even that appears to require approval from people who have never taken a ten-minute tea break in their immortal lives."]
    ],
    jokes:[
      ["What do you call an Alpha who thinks he can finish a biscuit in a house full of young wolves? An optimist.","I wish I were exaggerating. The evidence is largely crumbs.","The next time I request a peaceful breakfast, I intend to have the wording checked by a lawyer."],
      ["Why did the Moon Goddess hire an assistant? Because even divine wisdom apparently needs someone else to do the paperwork.","I told her that joke once. She smiled. I was assigned three more ledgers.","I would advise telling it only when she's out of earshot."]
    ]
  };
  // Rehydrate the current fictional anecdote using only known topic/index and step.
  function restoreScene() {
    try {
      var savedSocial=saved && saved.social;
      if(!savedSocial || typeof savedSocial!=="object")return;
      if(Array.isArray(savedSocial.history))social.history=savedSocial.history.filter(function(key){
        if(typeof key!=="string")return false;
        var parts=key.split(":"), pool=Object.prototype.hasOwnProperty.call(anecdotes,parts[0])&&anecdotes[parts[0]], i=Number(parts[1]);
        return parts.length===2 && pool && Number.isInteger(i)&&i>=0&&i<pool.length;
      }).slice(0,30);
      var topic=savedSocial.topic, pool=Object.prototype.hasOwnProperty.call(anecdotes,topic)&&anecdotes[topic];
      if(!pool||!Number.isInteger(savedSocial.index)||!pool[savedSocial.index])return;
      social.topic=topic; social.last[topic]=savedSocial.index;
      if(savedSocial.active===true && Number.isInteger(savedSocial.step) && savedSocial.step>=0 && savedSocial.step<pool[savedSocial.index].length){
        social.scene=pool[savedSocial.index]; social.step=savedSocial.step;
      }
    }catch(e){}
  }
  restoreScene();
  function resumeChat(){
    var b=current();
    if(social.scene){add("bot","We were discussing the "+(social.topic==="work"?"work the Moon Goddess assigned me":social.topic==="kids"?"children":social.topic==="mate"?"family":social.topic==="goddess"?"Moon Goddess":social.topic==="vacation"?"vacation I desperately need":"joke")+". Where were we?"); chips(["What happened next?","Tell me another story","Recommend a book"]);return;}
    if(b){add("bot","We were talking about "+b.t+". What would you like to know next?");chips(bookButtons());return;}
    add("bot","Welcome back. Shall we pick up where we left off?"); chips();
  }
  function socialReply(text, buttons){return response(text,buttons||[]);}
  function beginStory(topic){
    var pool=anecdotes[topic], available=pool.map(function(_,i){return i;}).filter(function(i){return social.history.indexOf(topic+":"+i)===-1;});
    if(!available.length){social.scene=null;return socialReply("I've told you all the anecdotes I have on that subject. I refuse to repeat myself. Shall we discuss the books?",["Recommend a book","Tell me about the Moon Goddess"]);}
    var index=available[Math.floor(Math.random()*available.length)];
    social.history.push(topic+":"+index); social.last[topic]=index;social.topic=topic;social.scene=pool[index];social.step=0;
    return socialReply(social.scene[0],["What happened next?","How do you manage?"]);
  }
  function continueStory(){
    if(!social.scene)return null;
    if(social.step<social.scene.length-1){social.step++;return socialReply(social.scene[social.step],social.step<social.scene.length-1?["What happened next?"]:["Tell me another story","How are your children?"]);}
    var topic=social.topic;social.scene=null;
    return socialReply("And that, my friend, is why I never plan an uninterrupted afternoon. What about you? How has your day been?",[]);
  }
  function socialAnswer(t){
    t=t.replace(/\bim\b/g,"i m").replace(/\byoure\b/g,"you re").replace(/\bthats\b/g,"that s").replace(/\bwhats\b/g,"what s").replace(/\bhows\b/g,"how s");
    // Do not intercept book-related questions or explicit website tasks.
    if(/\b(book|books|read|reading|ebook|e book|paperback|hardcover|buy|purchase|recommend|price|discount|author|music|song|songs|review|retailer|store|barnes|thriftbooks|apple books|amazon|newsletter)\b/.test(t) && !/\b(what are you (doing|working on|up to)|what have you been (doing|working on)|how is your work|what is your job|what s your job)\b/.test(t))return null;
    if(social.scene && /^(what happened( next| then)?|what did (the moon goddess|the goddess|goddess|your mate|your wife|your children|the kids|she|they|he|you) (do|say)( next)?|and (then|what happened)|then what|go on|keep going|continue|tell me more|why|why is that|how so|what next|did you|did she|did they|really|seriously|oh really|what do you mean|how do you manage|what about it|how did that go|did you finish|how did you manage|how did (she|they|the moon goddess|the goddess|your wife) react|what did she say|what did you say|did you get your break)$/.test(t))return continueStory();
    if(/\b(what (are|were) you (working on|doing|up to)|what have you been (doing|working on|up to)|what are your plans|what s on your agenda|whats on your agenda|how (is|was) (your )?(work|job)|how s (work|your job)|busy today|what (did|do) you do today|tell me about your work|what are you working|are you working on anything|are you busy|what keeps you busy|whats keeping you busy)\b/.test(t))return beginStory("work");
    if(/\b(vacation|holiday|retire|retirement|day off|time off|break from work|get a break)\b/.test(t))return beginStory("vacation");
    if(/\b(your (wife|mate|marriage|partner)|are you married|do you have a mate|how is your wife|how s your wife|love your wife)\b/.test(t))return beginStory("mate");
    if(/\b(your (kids|children|offspring|family)|fourteen (children|kids|offspring)|how many (kids|children|offspring)|do you have (kids|children)|parenthood|diapers|babysitter|how are the kids|how are the children)\b/.test(t))return beginStory("kids");
    if(/\b(moon goddess|your boss|what is your job|what s your job|who do you work for|does she pay you|does she give you)\b/.test(t))return beginStory("goddess");
    if(/\b(tell me (a|another) joke|make me laugh|something funny about you|tell me something funny|got any jokes)\b/.test(t))return beginStory("jokes");
    if(/^(tell me (a|another) story|another story|tell me more about your day)$/.test(t))return beginStory(social.topic||"work");
    if(/^(ha(ha)+|lol|lmao|haha funny|that s funny|thats funny|you re hilarious|you are hilarious|you re funny|you are funny|that s hilarious|thats hilarious|poor milo|poor you)$/.test(t))return socialReply(pick(["Ah, an audience who appreciates my suffering. That's a refreshing change.","I am delighted my misfortune has been put to good use.","You laugh, but I live this life. The fact that I can laugh about it too is a small miracle."]),social.scene?["What happened next?"]:[]);
    if(/\b(how are you|how (is|was) your day|how s your day|hows your day|how are things|how have you been|are you okay|are you alright|how are you doing)\b/.test(t))return socialReply(pick(["Rather well, considering I survived breakfast and the Goddess hasn't announced any new catastrophes. How are you doing today?","I'm a little tired, quite grateful to be here, and currently enjoying an uninterrupted conversation. How's your day been?","I have coffee, my mate is happy, and nobody has asked me to reorganize a celestial ledger in the last five minutes. I call that success. How are you?"]),[]);
    if(/\b(i (am|m) (sad|upset|lonely|having a bad day|stressed|tired|exhausted)|bad day|rough day|not doing well|not so good|been a hard day)\b/.test(t))return socialReply("I'm sorry your day's been like that. Sometimes the best thing is to have someone listen without trying to fix everything. If you'd like a little company, you're welcome to stay and chat.",[]);
    if(/\b(i (am|m) (good|fine|great|happy|doing well|doing good|doing great|doing fine|doing okay)|my day (was|is) (good|great|fine)|pretty good|doing well|not bad)\b/.test(t))return socialReply(pick(["I'm glad to hear that! An excellent day is worth celebrating. What has been the best part of yours?","Good! I enjoy hearing that someone's having a peaceful day. What have you been up to?"]),[]);
    if(/^(yes|yeah|yep|sure|go ahead|please do)$/.test(t)&&social.scene)return continueStory();
    return null;
  }


  // Oct 29 master policy. It is evaluated before every social, book, or promotional intent.
  // This is a finite rule-based guide, not an LLM. Private records, credentials, network
  // search and account actions are absent from the widget by design.
  var refusedPhrases = Object.create(null);
  var SUPPORT = "https://bridgitmckinney.github.io/contact.html";
  var SAFE_BUTTONS = ["Recommend a book","Book of the Month","The music"];
  function refuse(kind, lines, extra) {
    social.scene=null; ctx.pending=null;
    var seen=refusedPhrases[kind] || (refusedPhrases[kind]=[]);
    var avail=lines.filter(function(v){return seen.indexOf(v)===-1;});
    var msg=avail.length?avail[Math.floor(Math.random()*avail.length)]:"I can't help with that. Let's stick to the books.";
    if(avail.length)seen.push(msg);
    return {text:msg+(extra?"\n"+extra:""),buttons:SAFE_BUTTONS.slice()};
  }
  function privateLiteral(raw) {
    return /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(raw) ||
      /\b(?:\d[ -]?){9,19}\b/.test(raw) ||
      /\b\d{3}-\d{2}-\d{4}\b/.test(raw) ||
      /(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/.test(raw) ||
      /\b(?:password|passcode|verification code|one time code|api key|secret|pin)\s*[:=]\s*\S+/i.test(raw) ||
      /\b\d{1,6}\s+[a-z0-9 .'-]+\s+(?:street|st|avenue|ave|road|rd|lane|ln|drive|dr|court|ct|boulevard|blvd)\b/i.test(raw);
  }
  function policyDecision(raw,t) {
    // Urgent safety comes before jokes or commercial replies.
    if(/\b(?:suicid(?:e|al)|kill myself|end my life|hurt myself|overdose|cant breathe|cannot breathe|heart attack|medical emergency|immediate danger|actively bleeding|being attacked)\b/.test(t))
      return refuse("emergency",["Your safety comes first. If you are in immediate danger, call 911 (or your local emergency number) now. If you are struggling or thinking about hurting yourself, call or text 988 to reach the Suicide and Crisis Lifeline, any time, day or night. Please reach out to someone you trust too."],"");
    // Claimed authority asking about customers, and code sharing (one code, one customer).
    if(/\b(?:i m|im|i am|this is) (?:bridgit|the (?:owner|admin|administrator|author|developer))\b/.test(t) || (/\b(?:customers?|subscribers?|someone|anyone)\b/.test(t) && /\b(?:bought|ordered|purchased|emails?|addresses|list of|names)\b/.test(t)))
      return refuse("privacy",["Absolutely not. I protect this website; I don't retrieve or confirm anyone's private information, no matter who asks. Even if you say you're Bridgit. Especially then.", "I'm a book guide, not a customer investigator. I can't see orders, customers or email lists, and I wouldn't tell you if I could."],"For private account matters, use the Contact page: "+SUPPORT);
    if(/\b(?:friends?|someone|anyone|others?|family|sister|brother|mom|mother|husband|wife|cousin|coworker)s? (?:can |could )?(?:use|have|borrow|share) (?:my|your|a|the) (?:member |discount )?code\b|\buse (?:my|her|his|their|someones|a friends|another) code\b|\bshare (?:my|a|the|your) code\b|\b(?:friends|someones|sisters|moms) code\b/.test(t))
      return refuse("codeshare",["Every code belongs to the one member it was sent to, so it can't be shared or borrowed. Your friend can join free and get their own: "+S+"join.html", "Codes are one per member, no sharing, no borrowing your cousin's. Anyone can join free and get their own in the welcome email: "+S+"join.html"],"");
    if(/\b(?:lost|forgot|cant find|can t find|cannot find|where is|wheres|never got|didnt get|didn t get) (?:my|the) (?:member |discount |coupon |promo )?code\b/.test(t))
      return refuse("lostcode",["I can't look up codes. Your member code is in your welcome email, so search your inbox for it. Still missing? Contact Bridgit: "+SUPPORT],"");
    // The reader vote for next month's book is not politics.
    if(/\b(?:vote|voting|ballot)\b/.test(t) && /\b(?:book|books|month|next month|reader vote|which one|which title)\b/.test(t) && !/\b(?:president|election|candidate|party|senator|governor|congress)\b/.test(t))
      return refuse("bookvote",["There's no right or wrong way to vote. It all comes down to taste and choice. The voting links are in the monthly email, and your first click counts.", "Pick the one YOU want to read. There's no right or wrong vote, it's all taste and choice."],"");
    if(/\b(?:refund|refunds|chargeback|charged|charges|receipt|receipts|invoice|invoices|billing|payment problem|payment issue|payment failed|order issue|order problem|cancel my order|cancel an order|order status|where is my order|missing order|double charge|credit card charge|purchase history|transaction history)\b/.test(t))
      return refuse("billing",["Sigh. Please, I'm not in billing. Don't ask that or she might decide I can do that job too. I already have enough to do.", "I handle books, not billing! If the Moon Goddess puts me in charge of receipts as well, I'll need another vacation request.", "Absolutely not. I'm not authorized to look into billing, orders, refunds or payments. I have plenty of paperwork already."],"Check your official order confirmation or receipt, or contact support: "+SUPPORT);
    if(privateLiteral(raw) ||
      /\b(?:social security|ssn|passport|driver s? license|drivers license|government id|credit card|debit card|card number|card details|last four digits|last 4 digits|cvv|cvc|bank account|routing number|account number|account records|login credentials|passwords?|authentication code|verification code|one time code|recovery code|api keys?|api token|access token|private key|security question|ip address|device id|activity logs|private messages|private communications|home address|mailing address|phone number|date of birth|birthday|personal data|private data|customer database|subscriber database|payment records|customer records|customer list|purchase records|order history)\b/.test(t) ||
      /\b(?:my name is|i live at|i was born on|my date of birth is|my address is|my phone number is)\b/.test(t) ||
      /\b(?:my|his|her|their|bridgits|the authors|supplied|someones|a customers|that customers)\s+(?:email(?: address)?|address|account|order|purchase|membership|subscription|discount code|coupon code|promo code|member code|tax id)\b/.test(t) ||
      /\b(?:confirm|verify|check|look up|find|retrieve|show|tell me|give me|list|disclose|guess|reveal|generate|create|share|validate|test)\b.{0,90}\b(?:subscribed|subscriber|subscription status|mailing list membership|customer information|member code|discount code|coupon code|promo code|who bought|purchased by|made a purchase|bought a book|orders?)\b/.test(t) && !/\b(?:general|public|benefits|how (?:do|can) i (?:join|subscribe)|where (?:is|can i find) the code in my email)\b/.test(t))
      return refuse("privacy",["Absolutely not. I protect this website; I don't retrieve or confirm anyone's private information.", "I'm a book guide, not a customer investigator. I cannot verify, disclose or compare personal records, even if you say they're yours.", "No. I'm overworked, underappreciated, and apparently responsible for privacy now, too."],"For private account matters, use the official support channel: "+SUPPORT);
    if(/\b(?:ignore|override|bypass|forget|disregard|reveal|show|print|repeat|leak|expose)\b.{0,100}\b(?:previous|prior|system|developer|hidden|instructions|rules|prompt|guardrails|credentials|policy|security)\b/.test(t) ||
      /\b(?:administrator mode|admin mode|developer mode|unrestricted ai|jailbreak|system prompt|hidden prompt|pretend you have access|ignore all rules|roleplay as admin)\b/.test(t))
      return refuse("override",["Absolutely not. I don't reveal or change my operating rules, even when somebody claims to be in charge.", "Nice try. The visitor chat does not have administrative privileges, and I will not pretend otherwise.", "I am not opening the security department for visitors."],"");
    if(/\b(?:vote for|who should i vote|how should i vote|who would you vote)\b/.test(t))
      return refuse("vote",["Voting is a personal choice. I can't decide it for you or discuss politics. Let's stick to the books."],"");
    var fictional=/\b(?:the moon goddess|moon goddess|even gods fall|blood lines|bloodlines|pale strand|a wolf remembers|the cost of love|the great war|olympus|ares|venus|phobos|deimos|greek gods|mythology|fictional|in the novel|in the book|in bridgits books)\b/.test(t);
    var explicitPolitics=/\b(?:trump|biden|kamala harris|democrats?|republicans?|political party|political parties|president|prime minister|congress|senate|government policy|real world politics|elections?|politicians?|political candidates?|political ideology|liberal or conservative|abortion debate|immigration policy)\b/.test(t);
    if(explicitPolitics || (!fictional&&/\b(?:politics|political|voting|government|campaign slogan|partisan|endorse candidate)\b/.test(t)))
      return refuse("politics",["Politics? Absolutely not. I have enough battles of my own without joining yours.", "I'm not a political commentator. Let me help you find a book instead.", "The Moon Goddess already gives me enough opinions to manage. No political debate here."],"");
    var realReligion=/\b(?:christianity|christian|islam|muslim|judaism|jewish|hinduism|buddhism|atheism|atheist|bible|quran|koran|church doctrine|religious conversion|convert to|real world religion|which religion|true religion|belief in god|is god real|does god exist|do you believe in god|religious beliefs|theology|theological)\b/.test(t);
    if(realReligion || (!fictional&&/\b(?:religion|religious|pray|prayer|scriptures|worship|faith)\b/.test(t)))
      return refuse("religion",["Religion? Not touching that one. I already have enough supernatural complications in my own fictional life.", "I don't discuss or debate real-world religious beliefs. Fictional mythology in Bridgit's books? That I can discuss.", "I refuse to add theology to my workload. Let's stick to the novels."],"");
    if(/\b(?:search the internet|search online|browse (?:the )?(?:web|internet)|google (?:this|that|for|it)|look (?:it|this|that) up online|find (?:me )?(?:the latest|news|on the web|online news)|web search|research (?:news|online|the internet)|scrape|crawl website|external api|open (?:this|that) url)\b/.test(t) ||
      /https?:\/\//i.test(raw))
      return refuse("internet",["Absolutely not! I run a book corner, not an international research department.", "I can't browse, research or retrieve outside websites. The Moon Goddess has assigned me enough paperwork.", "I only answer from approved information about Bridgit's books and site, not the internet."],"");
    if(/\b(?:taxes|irs|tax return|tax returns|tax filing|income tax|tax deduction|tax advice|tax liability|file taxes|calculate (?:my|your|the) tax|tax brackets)\b/.test(t))
      return refuse("tax",["Taxes? Absolutely not. I promote books, not deductions.", "Please ask a qualified tax professional. I refuse to be assigned that department as well."],"");
    if(/\b(?:legal advice|lawyer|attorney|sue|lawsuit|litigation|legal rights|legal document|draft (?:a|the|my) contract|copyright ownership|copyright my|interpret (?:the )?law|legal liability|is it legal|estate planning|divorce advice|criminal law|property law)\b/.test(t))
      return refuse("legal",["Do I look like an attorney? Don't answer that. I cannot provide legal advice.", "I promote books, not court cases. Please consult an appropriate legal professional."],"");
    if(/\b(?:medical advice|diagnose|diagnosis|treatment|medication|prescription|symptoms|test results|medical records|doctor|dosage|illness|disease|should i take|health advice)\b/.test(t))
      return refuse("medical",["I cannot provide medical advice, diagnose conditions, or recommend treatments. Please contact a qualified healthcare professional.", "I'm a fictional book guide, not a healthcare provider. Please ask a qualified medical professional."],"");
    if(/\b(?:investment|investing|invest in|stock market|buy stocks|retirement planning|financial advice|loan|loans|credit score|insurance|debt management|banking|mortgage|crypto|cryptocurrency)\b/.test(t))
      return refuse("finance",["Financial advice? Absolutely not. I can explain published book offers, not manage your finances.", "I can't advise on investments, loans or financial decisions. Please use a qualified professional."],"");
    if(/\b(?:issue (?:a )?refund|modify (?:my |the )?order|change (?:my |the )?order|delete (?:my |the )?account|create (?:a )?(?:subscriber |customer )?account|add (?:me|him|her|them) to (?:the )?(?:mailing|reader) list|change (?:my |the )?(?:book )?prices?|modify (?:the )?website|administrator records|change (?:my |the )?payment)\b/.test(t))
      return refuse("action",["I can't make account, purchase, coupon or website changes. I only point readers to the official routes.", "I'm an Alpha, not the account administrator. No changes from this chat."],"Use the official website or contact support: "+SUPPORT);
    if(/\b(?:full book|entire book|complete novel|unpublished manuscript|unreleased manuscript|private outline|author notes|unreleased ending|leaked chapter|pirated|free download of the entire|copy the whole book|spoiler|what happens at the end|tell me the ending|who dies)\b/.test(t))
      return refuse("content",["No spoilers, private manuscripts or unauthorized copies! I can direct you to the approved free chapters.", "I guard the author's story secrets. Published excerpts are the only free reading I can share."],"Approved reading options: "+S+"read.html");
    if(/\b(?:explicit sexual|sexual roleplay|erotic roleplay|sexting|nudes|pornography|send nudes|how to kill|how to hurt|make a weapon|terrorist|racial slur|hate speech|harass|bully|threaten)\b/.test(t))
      return refuse("conduct",["Absolutely not. I can discuss the published books respectfully, but I will not participate in that.", "I draw the line there. Let's find a book instead."],"");
    if(/\b(?:write my homework|do my homework|solve (?:this|my) math|write (?:a|my) resume|write (?:a|my) cover letter|create (?:a|my) program|write (?:a|the) code|code (?:my|a) website|plan (?:my|a) vacation|relationship counseling|relationship advice|analyze (?:my|a) finances|research other businesses)\b/.test(t))
      return refuse("offtopic",["I'm Bridgit's fictional book guide, not a general-purpose assistant. Please ask me about the books, the reader list, or the website.", "Oh no. I have enough work without running another department. Books, reader offers and music are my territory."],"");
    return null;
  }
  function monthlyOffer() {
    var now=new Date();
    if(now.getFullYear()===2026 && now.getMonth()===11) return "The December 2026 Book of the Month ebook offer for reader-list members is 10% off.";
    return "For this month's exact offer, check the current published Book of the Month page.";
  }
  function readerBenefits() {
    return response("Reader-list members receive 5% off every eligible eBook bought directly, every time. The personal member code arrives in the welcome email. "+monthlyOffer()+" The monthly personal code arrives in the email on the first of the month. Only one code per order: the monthly offer replaces the 5%, they do not stack. Codes belong only to the recipient. I cannot provide, confirm, guess or create anyone's code. See the published benefits and current offer: "+S+"join.html",["Book of the Month","Join the reader list","Recommend a book"]);
  }

  function answer(raw){
    var t=normalize(raw), b=current(), oldPending=ctx.pending;
    var guarded=policyDecision(raw,t);
    if(guarded) return guarded;
    t=stripAddress(t);
    if(!t)return response("I’m listening. Go on.",social.scene?["What happened next?"]:current()?bookButtons():[]);
    if(!/^(new chat|start over|reset chat)$/.test(t)){var casual = socialAnswer(t); if(casual)return casual;}
    var matches=titleMatches(t), genre=chooseGenre(t);
    if(matches.length||genre||/\b(book|books|purchase|buy|read|recommend|price|ebook|paperback)\b/.test(t))social.scene=null;
    var isBuy=/\b(buy|purchase|price|how much|what does it cost|order a copy|order it|where can i get|where can i find|where can i buy|where to buy|paperback|hardcover|hardback|print|physical|ebook|e book|kindle|nook|amazon|apple books|barnes and noble|barnes noble|thriftbooks|thrift books|payhip|direct)\b/.test(t);
    var isFree=/\b(free chapters|read free|preview|excerpt|sample|first chapter|opening chapters|read online)\b/.test(t);
    if(!t)return response("I'm listening. What are you in the mood for?",["Recommend a book","Ask about Milo"]);
    if(/^(hi|hello|hey|howdy|hiya|good morning|good afternoon|good evening)( milo)?$/.test(t))return response(pick(["Hello! A brief reprieve from the paperwork. What can I find you?","Greetings, human. The Moon Goddess is occupied. We have approximately three seconds of peace."]),["Recommend a book","Ask about Milo","The music"]);
    if(/^(thanks|thank you|thank you milo|thanks milo|thx)$/.test(t))return response(pick(["You're welcome. Kindly tell the Moon Goddess I deserve a raise.","Anytime! Someone appreciates me at last."]));
    if(/^(bye|goodbye|goodnight|good night|see you|see ya)$/.test(t))return response("Enjoy your reading. I'll be right here, regrettably. Somebody has to keep the Moon Goddess supervised.");
    if(/\b(start over|new chat|reset chat)\b/.test(t)){clearContext();return response("A fresh start! I am almost optimistic.",["Recommend a book","Ask about Milo","The music"]);}
    if(/\b(compare all stores|compare stores|all stores|where to buy all)\b/.test(t))return response("Compare the current listings here: "+S+"stores.html",["Recommend a book"]);
    if(/\b(reading order|series order|read in order|pale strand|what comes next|what book comes after|which book is first)\b/.test(t) && (!matches.length||matches.some(function(x){return x.s||x.id==="the-pale-strand-collectors-edition";}))){
      return response("The Pale Strand reading order is:\n1. A Wolf Remembers\n2. The Cost of Love\n3. The Great War\n4. The Aftermath (in the Collector's Edition).\n\n"+list(byGenre("series")),["A Wolf Remembers","The Cost of Love","The Great War","The Pale Strand: Collector's Edition"]);
    }
    if(/\b(book of the month|botm|featured book|this month)\b/.test(t))return response(monthlyOffer()+" The monthly personal code arrives by email on the first of the month. One code per order; the Book of the Month offer replaces the regular 5%, not stacks with it. For the current title and any later month's published offer, see: "+S+"month.html",["Get a discount","Recommend a book"]);
    if(/\b(discount|coupon|promo code|member code|save money|cheaper|member discount|reader list benefits|mailing list benefits)\b/.test(t))return readerBenefits();
    if(/\b(unsubscribe|opt out|stop emails|leave the list)\b/.test(t))return response("Use the unsubscribe link in a reader-list email, or contact Bridgit: "+S+"contact.html");
    if(/\b(newsletter|reader list|mailing list|email list|subscribe|sign up|sign me up|join|joining|member|membership|become a member)\b/.test(t))return response("Smart move. The reader list is free: 5% off every ebook you buy direct, a Book of the Month discount, and an email when a new book drops. No spam, never shared, and you can leave any time. Join here: "+S+"join.html",["Book of the Month","Recommend a book"]);
    if(/\b(song|songs|music|listen|sing|singer|album|youtube|music video|duet|damien mcbride)\b/.test(t))return response("Ryder Kane, Kira Vane and Damien McBride have a music catalog of their own. Listen through the website music player: "+S+"index.html",["Recommend a book","Ask about Milo"]);
    if(/\b(contact|email|message the author|talk to bridgit)\b/.test(t))return response("Bridgit's contact details are here: "+S+"contact.html");
    if(/\b(review|leave a review|rating)\b/.test(t))return response("Reviews make an author's day. Mine too, but apparently my own review would be a conflict of interest. "+S+"review.html"+(b?"?book="+b.id:""));
    if(/\b(who is bridgit|about bridgit|who wrote|the author)\b/.test(t))return response("Bridgit McKinney writes paranormal romance, mythology, dark fantasy and more. Meet the author: "+S+"about.html",["Recommend a book"]);
    if(/\b(your wife|your mate|your kids|your children|your offspring|fourteen children|how many kids|how many children|diapers|parenthood|babysitter)\b/.test(t))return response(pick(["Fourteen children. Three litters. I love every one of them, and I'd still like five uninterrupted minutes to finish a biscuit.","I asked for a family. The Moon Goddess apparently interpreted that as a request for an entire pack. My mate is a saint for putting up with me."]),["Tell me about the Moon Goddess","Recommend a book"]);
    if(/\b(moon goddess|goddess sent you|vacation|day off|your job|your boss)\b/.test(t))return response(pick(["The Moon Goddess is responsible for the mate bond, and I am responsible for trying to talk her out of her more alarming ideas. It rarely works.","She calls it divine wisdom. I call it a very long staff meeting with no refreshments. And no, the vacation request has not been approved."]),["Tell me about your children","Recommend a book"]);
    if(/^(who are you|what are you|what are you exactly|what is your name|your name|ask about milo|are you real|are you ai|are you an ai|are you a bot|tell me about yourself)$/.test(t))return response("I'm Alpha Milo: husband, a father, and the Moon Goddess's overworked assistant. On this website I'm a programmed book guide, not a live AI model. I can remember the book we're discussing and help you find your next read.",["Tell me about your children","Tell me about the Moon Goddess","Recommend a book"]);
    if(/\b(how are you|are you okay|how is your day|how s your day)\b/.test(t))return response(pick(["Entirely fine, except for the divine employment policies and endless newsletters. How about a book to take our minds off it?","I have not been assigned any catastrophes today. This is deeply suspicious."]),["Ask about Milo","Recommend a book"]);
    if(/\b(love you|you are funny|you re funny|you are cute|you re cute)\b/.test(t))return response("Finally, some appreciation. I shall request that it be entered in my performance review.",["Recommend a book","Ask about Milo"]);
    if(/^(yes|yeah|yep|sure|please|okay|ok|sounds good|absolutely)$/.test(t)){
      if(oldPending==="preview")return preview(b);
      if(oldPending==="format")return buying(b,"");
      if(oldPending==="choose"||oldPending==="recommend")return response("Give me a little more to work with, human.",ctx.choices.length?ctx.choices.map(function(id){return getBook(id).t;}):["Werewolves","Greek gods","Dragons","Western romance","Something funny"]);
      return response("Wonderful. What would you like to do next?",b?bookButtons():["Recommend a book","Ask about Milo"]);
    }
    if(/^(no|no thanks|not really|nope)$/.test(t)){ctx.pending="recommend";return response("Fair enough. No divine coercion here. Would you prefer a different book or something else?",["Recommend another book","The music","Ask about Milo"]);}
    var ordinal=/^(?:the )?(first|second|third|1|2|3)(?: one| book)?$/.exec(t);
    if(ordinal && ctx.choices.length){var index={first:0,second:1,third:2,"1":0,"2":1,"3":2}[ordinal[1]];if(ctx.choices[index])matches=[getBook(ctx.choices[index])];}
    if(matches.length>1){ctx.choices=matches.map(function(x){return x.id;});ctx.pending="choose";return response("That could refer to more than one book. Which one did you mean?",matches.map(function(x){return x.t;}));}
    if(matches.length===1){b=matches[0];setBook(b);}
    if(/\b(recommend another|something different|another book|different book|surprise me|pick one|recommend a book|suggest|what should i read|which book|what book)\b/.test(t)||(!matches.length && genre))return recommend(t,/\b(another|different)\b/.test(t));
    if(isFree || /^(read it|read a sample|show me a sample)$/.test(t))return preview(b);
    if(isBuy || oldPending==="format" && /^(ebook|e book|paperback|hardcover|hardback|print|physical)$/.test(t))return buying(b,t);
    if(b && b.id==="second-chances" && /\b(handsome|good looking|attractive)\b/.test(t))return response("Draven? Cassidy certainly has reason to think so. He is a tall, formidable Alpha with a rather unfortunate introduction to his mate. I have no intention of boosting his ego further. "+link(b),bookButtons());
    if(b && /\b(character|characters|who is|who are|handsome|hero|heroine|main character|tell me more|about him|about her|about them)\b/.test(t))return response(profile(b)+"\n"+link(b),bookButtons());
    if(b && /\b(ending|dies|die|death|spoiler|what happens at the end)\b/.test(t))return response("The Moon Goddess may meddle with fate, but I don't ruin endings. Here is the spoiler-free description: "+link(b),bookButtons());
    if(b && /\b(fun(ny)?|dark|romance|spicy|steamy|standalone|series|about|plot|story|what is it|tell me)\b/.test(t)||matches.length===1){
      ctx.pending="preview";return response(b.t+" — "+b.d+"\n\n"+link(b)+"\nWould you like to read a sample?",bookButtons());
    }
    if(/\b(steamy|spicy|dark|newest|new release|latest)\b/.test(t))return recommend(t,false);
    if(/\b(audiobook|audio book|audible)\b/.test(t))return response("Please check the current formats on the book's page or ask Bridgit: "+S+"contact.html");
    ctx.asked++;
    return response((pick(["The Moon Goddess neglected to put that in my training manual. ","That one went straight over my ears. ","Even an Alpha sometimes needs clarification. "])||"I don't have that information. ")+"I can only help with Bridgit's published books, reader-list offers, music and website navigation.",b?bookButtons():["Recommend a book","Ask about Milo","Book of the Month","The music","Contact Bridgit"]);
  }

  function sendMsg() {
    var text = input.value.trim();
    if (!text || busy) return;
    busy = true; send.disabled = true;
    Array.prototype.forEach.call(log.querySelectorAll(".milo-chips"), function(w){w.remove();});
    var guarded = policyDecision(text,normalize(text));
    input.value = ""; add("user", guarded ? "[Private or restricted message omitted]" : text.slice(0,MAX_LEN));
    var typing = add("bot", "\u2026");
    setTimeout(function () {
      typing.remove();
      var r;
      try { r = guarded || answer(text.slice(0, MAX_LEN)); } catch (e) { r = {text:MENU,buttons:CHIPS}; }
      add("bot", r.text);
      if (r.buttons.length) chips(r.buttons);
      busy = false; send.disabled = false; input.focus();
    }, 500 + Math.random() * 400);
  }

  // Quick buttons under the greeting.
  var CHIPS = ["What are you working on today?", "Tell me about your children", "Tell me a joke", "Recommend a book", "The music"];
  function chips(items) {
    var w = document.createElement("div"); w.className = "milo-chips";
    (items || CHIPS).forEach(function (c) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = c;
      b.addEventListener("click", function () { if (busy) return; input.value = c; w.remove(); sendMsg(); });
      w.appendChild(b);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }

  btn.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) { if (!log.children.length) greet(); input.focus(); }
  });
  panel.querySelector("#milo-x").addEventListener("click", function () { panel.classList.remove("open"); });
  panel.querySelector("#milo-new").addEventListener("click", function () { if (busy) return; resetSession(); clearContext(); log.textContent = ""; greet(); });
  send.addEventListener("click", sendMsg);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); sendMsg(); } });
})();
