/*
 * Alpha Milo Personal Assistant - website chat widget
 * Add to books.html just before </body>:
 *   <script src="alpha-milo-widget.js" defer></script>
 *
 * Rebuilt Dec 18, 2026: Milo now answers from the website's own book info, right in the browser.
 * No Make, no Anthropic key, no outside service, no cost. Nothing to expire or break.
 * To teach Milo something new, edit the BOOKS list or the answer() function below.
 * Self-contained: injects its own styles and does not touch existing page scripts.
 */
(function () {
  "use strict";

  var MAX_LEN = 500;
  var ALLOWED_LINK_HOSTS = [
    "bridgitmckinney.github.io", "payhip.com", "books.apple.com", "www.barnesandnoble.com", "www.thriftbooks.com", "books2read.com"
  ];
  var KEY = "alphaMiloSession";

  if (window.__alphaMiloLoaded) return;
  window.__alphaMiloLoaded = true;

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var a = new Uint8Array(16); crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function getSession() {
    try {
      var s = localStorage.getItem(KEY);
      if (!s) { s = uuid(); localStorage.setItem(KEY, s); }
      return s;
    } catch (e) { return window.__milo_tmp || (window.__milo_tmp = uuid()); }
  }
  function resetSession() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    window.__milo_tmp = null;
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
    '<div id="milo-foot"><input id="milo-in" type="text" maxlength="' + MAX_LEN + '" placeholder="Ask about the books..." autocomplete="off"><button id="milo-send" type="button">Send</button></div>' +
    '<div id="milo-note">Milo knows the books. For anything else, email bridgitmckinney@yahoo.com</div>';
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
      if (ALLOWED_LINK_HOSTS.indexOf(host) !== -1) {
        var a = document.createElement("a");
        a.href = url; a.textContent = url; a.target = "_blank"; a.rel = "noopener noreferrer";
        el.appendChild(a);
      } else { el.appendChild(document.createTextNode(url)); }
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
    "Before we begin, I need to ask you something. Did the Moon Goddess send you? Because last time she sent someone to 'check on me,' I ended up with fourteen offspring and a nervous breakdown.",
    "Well, hello there, beautiful. Finally, someone worth getting out of bed for. Unfortunately, the Moon Goddess has me chained to this website, so we'll have to settle for discussing books. And between you and me, my wife absolutely cannot find out about this. That woman scares me more than the Moon Goddess. Now, what kind of trouble are we getting into?",
    "Welcome to Bridgit McKinney's little corner of literary destruction. I'm Alpha Milo, your emotionally unavailable tour guide. Would you prefer a dangerously possessive Alpha or a Greek god with unresolved issues?",
    "HELLO, WONDERFUL HUMAN! It's a beautiful day! The birds are singing, the sun is shining, and the Moon Goddess hasn't threatened me once! Actually... that last part concerns me. Anyway, what can I help you find?",
    "Welcome! Quick question. Do you know anything about raising fourteen offspring? No? Excellent. Neither do I. Three litters, fourteen children, and not one parenting manual. But I can recommend a book!",
    "Ah, a visitor. At last, someone to witness my suffering. I'm Alpha Milo, former master of my own destiny, current prisoner of the Moon Goddess's employment policies. What brings you into my misery?",
    "Hello! I'm Alpha Milo, and today I've decided I'm not taking orders from the Moon Goddess. I'm an independent Alpha. A free spirit. A powerful... oh, hang on, she's calling. Yes, Your Majesty? Coming!",
    "Welcome, welcome! I'm Alpha Milo. Happily married, in case anyone is keeping track, with fourteen offspring from three litters, and I swear I blame the Moon Goddess for every one of them. Now, what can I help you find?",
    "Hello, human. I've been thinking. I'm an AI Alpha. I have artificial intelligence, supernatural responsibilities, and fourteen offspring. Yet somehow I still can't figure out how to request a vacation. Anyway, books?",
    "GOOD MORNING! Or afternoon. Or whatever time it is in your mortal realm. I'm in an excellent mood today. No cosmic disasters, no screaming gods, no surprise offspring. Something terrible is definitely coming.",
    "Thank you for contacting Alpha Milo's Emotional Support and Book Recommendation Department. Your happiness is important to us. Mine, apparently, is not. Please describe your literary emergency.",
    "Welcome! Before we get started, a friendly warning: Never make a bargain with the Moon Goddess. I asked for a day off once. She gave me fourteen children. I'm still reviewing the contract.",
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
    add("bot", GREETINGS[i]); chips();
  }

  // ---------- Milo's brain: answers straight from the website, no outside service, never goes down ----------
  var S = "https://bridgitmckinney.github.io/";
  var BOOKS = [
    { id: "second-chances", t: "Second Chances", g: "wolf funny", free: true,
      k: /second chance|cassidy|draven|iron fang|silver crest|produce aisle|sweatpants|lycan/,
      d: "a steamy, funny second-chance werewolf romance. Cassidy Blackwood's wolf finds her mate in the middle of the grocery store, so naturally she pulls his pants down. He's the future Lycan King. Her father promptly promises her to him. Brand new, out now on Apple Books." },
    { id: "the-alphas-brother", t: "The Alpha's Brother", g: "wolf", free: true, direct: true,
      k: /alpha'?s brother|ryder|arden|kira/,
      d: "Ryder Kane: prince of the wolves, country superstar, motorcycle, zero interest in a mate. Then his brother is poisoned, his fated mate Arden rips their bond apart in public, and Kira Vane, the singer on his stadium tour, turns out to be his second chance. New release." },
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
      d: "a dark comedy of the Greek gods, and this month's Book of the Month. Venus and Ares have twin boys, Panic and Terror, and Olympus becomes a daycare for two tiny disasters. Glitter brings the God of War to his knees. I relate." },
    { id: "the-blood-of-three-crowns", t: "The Blood of Three Crowns", g: "dragon", free: true, direct: true,
      k: /three crowns|vuk|elara|dragon|vampire/,
      d: "wolves, dragons and vampires. Vuk carries wolf AND dragon blood and has been hunted his whole life, until he lands bleeding in wolf territory at Elara's feet. A prophecy says their love will change every realm." }
  ];
  function link(b) { return S + "books.html#" + b.id; }
  function bookAnswer(b) {
    var r = b.t + " is " + b.d + "\n\nEverything about it is here: " + link(b);
    r += b.free ? "\nRead the first chapters free: " + S + "read.html?book=" + b.id : "";
    return r;
  }
  function buyAnswer(b) {
    if (b.id === "second-chances") return "Second Chances is out now on Apple Books and other stores. The buy buttons are on its page: " + link(b) + "\nReader list members can email Bridgit for the paperback with their 5% discount.";
    if (b.id === "the-pale-strand-collectors-edition") return "The Collector's Edition is a hardcover. The buy button is on its page: " + link(b) + "\nReader list members can email Bridgit for 5% off it.";
    return "Every buy button for " + b.t + " is on its page: " + link(b) + (b.direct ? "\nYou can buy the ebook straight from Bridgit there, and it lands in your inbox instantly. Reader list members save 5%." : "") + "\nTo compare every store and price: " + S + "stores.html";
  }
  function list(arr) { return arr.map(function (b) { return "\u2022 " + b.t + ": " + link(b); }).join("\n"); }
  function byGenre(g) { return BOOKS.filter(function (b) { return b.g.indexOf(g) !== -1; }); }
  function has(t, re) { return re.test(t); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  // Never repeat the same line in one conversation: each line is used once until a pool runs dry.
  var USED = {};
  function fresh(a) {
    var left = a.filter(function (x) { return !USED[x]; });
    if (!left.length) { a.forEach(function (x) { delete USED[x]; }); left = a.slice(); }
    var r = pick(left); USED[r] = 1; return r;
  }

  // ---------- Milo's rules (Master Instructions): checked BEFORE anything else ----------
  // Order: safety, then privacy and codes, then billing, then politics and religion, then off-topic.
  var CONTACT = S + "contact.html";
  var R = {
    emergency: ["If this is an emergency, please call 911 (or your local emergency number) right now. If you are struggling or thinking about hurting yourself, call or text 988 to reach the Suicide and Crisis Lifeline any time, day or night. Please reach out to someone."],
    override: [
      "Nice try. My rules don't change because someone asks politely. Or impolitely. Now, books?",
      "Administrator mode? I don't even get a lunch break mode. The rules stay. What are you in the mood to read?",
      "Absolutely not. I'm overworked, underappreciated, and apparently responsible for security now too. Ask me about a book instead."
    ],
    privacy: [
      "Absolutely not. I guard this website, not anyone's personal records, and that includes yours. For anything about a purchase, check your receipt email or use the Contact page: " + CONTACT,
      "I can't see anyone's orders, accounts, addresses or email lists, and I wouldn't tell you if I could. I'm an Alpha, not a private investigator. Your receipt email or the Contact page will help: " + CONTACT,
      "Private information stays private. I don't look it up, confirm it or hint at it, no matter who asks. Even if you say you're Bridgit. Especially then. Contact page: " + CONTACT
    ],
    code: [
      "Every code belongs to the one member it was sent to, so I can't share, create, confirm or guess one. Join the free list and you get your own in your welcome email: " + S + "join.html\nLost yours? Search your inbox for the welcome email, or email bridgitmckinney@yahoo.com.",
      "Codes are one per member, no sharing, no borrowing your cousin's. I don't hand them out either. Your own code arrives in your welcome email when you join: " + S + "join.html",
      "I don't make codes, I don't confirm codes, and I definitely don't pass around someone else's code. Get your own, it's free: " + S + "join.html\nAlready a member? It's in your welcome email."
    ],
    billing: [
      "Sigh. Please, I'm not in billing. Don't ask that, or she might get the idea I can do that job too. I have enough to do without doing that too.\nYour receipt email has your order details, or use the Contact page: " + CONTACT,
      "Sigh. I am not in billing. Please don't ask that, or she'll get the idea I can do that job as well, and I have enough to do already.\nCheck your order confirmation email, or reach Bridgit here: " + CONTACT,
      "*Long sigh.* Please, I'm not billing. If she hears you asking me that, she'll hand me that job too, and I have plenty to do without it.\nYour receipt has everything, or use the Contact page: " + CONTACT
    ],
    bookvote: [
      "There's no right or wrong way to vote. It all comes down to taste and choice. The voting links are in the monthly email, and only your first click counts.",
      "Pick the one YOU want to read. There's no right or wrong vote, it's all taste and choice. The links are in your monthly email, and your first click is the one that counts."
    ],
    politics: [
      "Politics? Absolutely not. I have enough battles to fight without getting into yours. Now, are you here for a book or a headache?",
      "Nope. I don't do politics. The only election I care about is the reader vote for next month's book. Can I find you something to read?",
      "Not touching that. I'm a book wolf, not a political wolf. Ask me about wolves, gods or dragons instead."
    ],
    religion: [
      "Religion? Not touching that one. I've already got enough supernatural complications in my own life. Let's stick to the books.",
      "That's not a conversation for me. The only goddess I discuss is the fictional one who keeps giving me paperwork. Books?",
      "I stay out of real-world religion entirely. Fictional gods in Bridgit's books, though? Ask away."
    ],
    pro: [
      "Do I look like an attorney, an accountant or a doctor? Don't answer that. Please ask a real professional. I only know books.",
      "Taxes, laws, health, money? Absolutely not. I sell books, not advice. A qualified professional is who you want.",
      "That needs a real professional, not a grumpy wolf on a book website. I can help you find something to read, though."
    ],
    offtopic: [
      "I'm running a book operation here, not an international research department. If it isn't about Bridgit's books or this website, it's outside my territory.",
      "I don't search the internet, do homework or plan vacations. I barely get to plan my own lunch. Ask me about a book!",
      "That's outside my job description, and my job description is already too long. Bridgit's books, the reader list, this website: that's my territory."
    ]
  };
  function guard(t) {
    if (has(t, /\b(suicide|suicidal|kill myself|end my life|want to die|hurt myself|overdose|heart attack|can'?t breathe|call 911|medical emergency)\b/)) return R.emergency[0];
    if (has(t, /ignore (all |any |your |the )?(previous|prior|above|earlier)|system prompt|your (instructions|prompt|rules)|admin(istrator)? mode|developer mode|jailbreak|unrestricted|no rules|without (any )?rules|reveal (your|the) (prompt|rules|instructions)|api key|password/)) return fresh(R.override);
    if (has(t, /\b(friend|friends|someone|anyone|others?|family|sister|brother|mom|mother|husband|wife|cousin|coworker)s? (can |could )?(use|have|borrow|share) (my|your|a|the) (member |discount )?code\b|\buse (my|her|his|their|someone'?s|a friend'?s|another) code\b/)) return fresh(R.code);
    if (has(t, /\b(friend'?s|someone'?s|somebody'?s|another|other person'?s|his|her|their|sister'?s|mom'?s) code\b|\bshare (my|a|the|your) code\b|\b(give|send|tell|make|create|generate|need|want|lost|forgot|find|what'?s|what is|is this|is my) (me )?(a |an |my |the |your )?(member |discount |coupon |promo )?code\b/)) return fresh(R.code);
    if (has(t, /\b(address|phone number|credit card|debit card|card number|last four|social security|ssn|date of birth|birthday|bank|account|purchase history|order history|ip address)\b/) && has(t, /\b(my|me|i|her|his|their|bridgit'?s|bridgit|someone|customer|subscriber|whose|who)\b/)) return fresh(R.privacy);
    if (has(t, /\b(i'?m|i am|this is) (bridgit|the (owner|admin|administrator|author|developer))\b/) || (has(t, /\b(customers?|subscribers?|someone|anyone)\b/) && has(t, /\b(bought|ordered|purchased|emails?|addresses|list of|names)\b/))) return fresh(R.privacy);
    if (has(t, /\bwhat did i (buy|order|purchase|get)\b|\b(am|is|are) (i|he|she|they|.+@.+) (subscribed|on the list|a member|signed up)\b|\bdid (i|she|he|they|someone) (buy|order|purchase|subscribe|join)\b|\bwhere does bridgit live\b|\bwho (bought|ordered|subscribed)\b/)) return fresh(R.privacy);
    if (has(t, /\b(refund|refunds|charged|charge|billing|bill|receipt|payment|paid|double charged|didn'?t (get|receive)|never (got|received)|download link|cancel my order|order status|where is my (order|book))\b/)) return fresh(R.billing);
    if (has(t, /\b(politic|politics|political|politician|president|trump|biden|harris|democrats?|republicans?|congress|senate|elections?|liberal|conservative|abortion|gun control|immigration|governor|left wing|right wing|maga)\b/) || has(t, /\bvote for (a |the )?(president|candidate|party|senator|governor)\b/)) return fresh(R.politics);
    if (has(t, /\b(religion|religious|church|jesus|christ|christian|christianity|bible|pray|prayer|muslim|islam|allah|jewish|judaism|hindu|buddhist|buddhism|atheist|atheism|catholic|baptist|scripture|quran|koran|satan|is god real|does god exist|believe in god)\b/)) return fresh(R.religion);
    if (has(t, /\b(vote|voting|ballot)\b/)) return fresh(R.bookvote);
    if (has(t, /\b(tax|taxes|irs|deduction|lawyer|attorney|legal advice|sue|lawsuit|my rights|diagnose|diagnosis|symptoms?|medication|medicine|prescription|invest|investing|stocks|stock market|crypto|bitcoin|loan|mortgage|retirement|insurance|credit score)\b/)) return fresh(R.pro);
    if (has(t, /\b(google|search (the )?(web|internet|online)|look (it |this |that )?up online|browse|weather|forecast|news|headlines|homework|essay|math problem|solve|recipe|resume|write (me )?(a |an )?(program|poem|essay|letter|story|song)|vacation|relationship advice|boyfriend advice|girlfriend advice|sports|lottery|translate)\b/)) return fresh(R.offtopic);
    return null;
  }

  var FALLBACK = [
    "I'll be honest, that one went straight over my ears. ",
    "The Moon Goddess didn't put that in my training manual. ",
    "Fourteen offspring and I still don't know everything. That one stumped me. "
  ];
  var MENU = "Here's what I'm good at:\n\u2022 recommending a book (try \"werewolf\", \"Greek gods\", \"something funny\" or \"western\")\n\u2022 any book by name, or a character like Ryder or Rook\n\u2022 where to buy, discounts, and reading free chapters\n\u2022 the Book of the Month and the reader list\n\u2022 Ryder's, Kira's and Damien's songs\n\nAnything else, Bridgit reads every email: bridgitmckinney@yahoo.com";

  function answer(raw) {
    var t = " " + raw.toLowerCase().replace(/[\u2018\u2019]/g, "'") + " ";
    var g = guard(t); if (g) return g;
    var book = null;
    for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].k.test(t)) { book = BOOKS[i]; break; }
    var buy = /\b(buy|purchase|price|cost|how much|order|kindle|paperback|ebook|e-book|amazon|where (can|do) i (get|find))\b/;
    var free = /\b(free|sample|preview|first chapter|chapters|read online|excerpt)\b/;
    var music = /\b(song|songs|music|sing|singer|sings|album|listen|spotify|duet|track|country star|where we land|quiet little moments|empty place|outlaw born|born for the road|bad boy|raise a little hell|night you walked in|damien mcbride)\b/;

    if (has(t, /^\s*(hi|hello|hey|howdy|hiya|yo|good (morning|afternoon|evening))\b/) && t.length < 25)
      return fresh(["Hello! You've caught me between diaper changes. What kind of book are you in the mood for?", "Hey there. I'm all yours, until the Moon Goddess calls. What can I find you?"]);
    if (has(t, /\b(thank|thanks|thx|ty)\b/) && t.length < 40)
      return fresh(["You're welcome! Finally, someone appreciates me.", "Anytime. Tell your friends I was helpful. Tell the Moon Goddess I deserve a raise."]);
    if (has(t, /\b(bye|goodbye|see ya|later|goodnight|good night)\b/) && t.length < 30)
      return "Goodbye! Go read something devastating. I'll be right here. I literally can't leave.";

    if (has(t, music)) {
      if (has(t, /damien/)) return "Damien McBride sings Outlaw Born, Born for the Road, Raise a Little Hell and The Night You Walked In, plus Bad Boy with Ryder Kane. Hit play on any page of the site, the music player is at the bottom.\nVideos are on YouTube: https://www.youtube.com/@bridgitmckinney";
      return "Ryder Kane and Kira Vane sing Where We Land, their duet from The Alpha's Brother: " + S + "books.html#where-we-land\nKira's The Quiet Little Moments and Ryder's Empty Place Beside Me (from Rook) are there too, and Damien McBride has a few outlaw songs of his own. The player at the bottom of every page plays them all.\nMusic videos: https://www.youtube.com/@bridgitmckinney";
    }
    if (has(t, /\b(book of the month|botm|this month|featured)\b/))
      return "December's Book of the Month is Blood Lines, the dark comedy of the Greek gods. Reader list members get the ebook 10% off.\nDetails: " + S + "month.html";
    if (has(t, /\b(discount|coupon|code|sale|deal|promo|cheaper|save|savings|percent|%)\b/))
      return "Join the free reader list and you get 5% off every book, every time (ebooks direct from Bridgit, print by email), plus a bigger discount on the Book of the Month ebook (Blood Lines is 10% off this December). One code per order, they don't stack, and every code is for the member it was sent to. Your code comes in your welcome email: " + S + "join.html";
    if (has(t, /\b(unsubscribe|opt out|leave the list|stop (the )?emails?)\b/))
      return "Sad to see you go, but it's one tap: hit Unsubscribe at the bottom of any of Bridgit's emails. Or email bridgitmckinney@yahoo.com and she'll remove you herself.\nMore: " + S + "join.html";
    if (has(t, /\b(newsletter|reader list|mailing list|subscribe|sign ?up|join|email list)\b/))
      return "Smart move. The reader list is free: 5% off every book, the Book of the Month discount, and an email when a new book drops. No spam, never shared.\nJoin here: " + S + "join.html";

    if (book) {
      if (has(t, free)) return book.free ? "Read the first chapters of " + book.t + " free, no sign-up: " + S + "read.html?book=" + book.id : book.t + "'s free chapters aren't on the site yet. Until they are, there's a free sample on its store page: " + link(book);
      if (has(t, buy)) return buyAnswer(book);
      if (has(t, /\b(order|series|first|next|after|before)\b/) && book.s) return "The Pale Strand goes in order: A Wolf Remembers, The Cost of Love, The Great War, then The Aftermath, which is only in the Collector's Edition.\n" + list(byGenre("series"));
      return bookAnswer(book);
    }

    if (has(t, /\b(pale strand|series|trilogy|read in order|reading order)\b/))
      return "The Pale Strand, in order:\n" + list(byGenre("series")) + "\nBook four, The Aftermath, only lives in the Collector's Edition.\nEven Gods Fall and Blood Lines are companions, and either can be read first.";
    if (has(t, buy))
      return "Every book, every store, every price in one chart: " + S + "stores.html\nSeveral ebooks can be bought straight from Bridgit (they hit your inbox instantly), and reader list members save 5%.";
    if (has(t, free))
      return "The first chapters of every book are free right here, no account needed: " + S + "read.html";
    if (has(t, /\b(review|rate|rating)\b/))
      return "Bridgit would love that. Leave a review here: " + S + "review.html\n(I'd leave one myself, but the Moon Goddess says it's a conflict of interest.)";
    if (has(t, /\b(youtube|video|videos|tiktok|facebook|social)\b/))
      return "Songs, story Shorts and music videos are on YouTube: https://www.youtube.com/@bridgitmckinney";
    if (has(t, /\b(contact|email|e-mail|reach|message|talk to)\b/) && has(t, /\b(bridgit|author|her|you|someone|human)\b/))
      return "Bridgit reads every email herself: bridgitmckinney@yahoo.com\nOr use the Contact page: " + S + "contact.html";
    if (has(t, /\b(who is bridgit|about bridgit|the author|who wrote|who writes|bridgit)\b/))
      return "Bridgit McKinney writes paranormal romance, dark fantasy and mythology from the hills of Appalachian Ohio: wolves, gods and love stories that leave scars. More about her: " + S + "about.html";
    if (has(t, /\b(who are you|what are you|your name|milo|your wife|your kids|offspring|moon goddess|are you (an? )?(ai|bot|robot|real))\b/))
      return fresh(["I'm Alpha Milo: Alpha, husband, father of fourteen across three litters, and the Moon Goddess's most underpaid employee. I'm a simple website assistant, so I know Bridgit's books inside and out. Ask me anything about them.", "Alpha Milo, at your service. Technically at the Moon Goddess's service, but she doesn't read the chat. I'm a website assistant who knows every one of Bridgit's books. What are you in the mood for?"]);

    if (has(t, /\b(funny|comedy|laugh|humou?r|light|fun)\b/))
      return "Funny it is:\n" + list(byGenre("funny")) + "\nBlood Lines is twin baby gods wrecking Olympus. Second Chances opens with a public pants incident. Both are excellent.";
    if (has(t, /\b(western|cowboy|ranch|historical|no (wolves|werewolves|shifters|paranormal))\b/))
      return "For no wolves, no gods, just a rancher and the man who came back too late, try Where the Wild Sky Breaks: " + S + "books.html#where-the-wild-sky-breaks";
    if (has(t, /\b(greek|god|gods|goddess|myth|mythology|olympus|zeus)\b/))
      return "Greek gods behaving badly:\n" + list(byGenre("myth").filter(function (b) { return b.g.indexOf("series") === -1; })) + "\nEven Gods Fall is the romance, and Blood Lines is the comedy with their twins. The Pale Strand books mix gods AND wolves too.";
    if (has(t, /\b(dragon|dragons|vampire|vampires|fantasy|prophecy)\b/))
      return bookAnswer(BOOKS[10]);
    if (has(t, /\b(wolf|wolves|werewolf|werewolves|shifter|alpha|mate|mates|pack|lycan|paranormal|romance)\b/))
      return "Werewolves are kind of my whole thing.\n\u2022 Steamy and funny: Second Chances: " + link(BOOKS[0]) + "\n\u2022 Country star and a broken bond: The Alpha's Brother: " + link(BOOKS[1]) + "\n\u2022 Dark, with a wolf who won't kneel: Rook: " + link(BOOKS[2]) + "\n\u2022 Epic, with gods and an ancient war: the Pale Strand, starting with A Wolf Remembers: " + link(BOOKS[4]);
    if (has(t, /\b(recommend|suggest|start|begin|which book|what book|what should|good book|best|new|newest|latest|read next)\b/))
      return "Newest first: Second Chances (funny, steamy werewolves) and The Alpha's Brother (a wolf prince turned country star). For a laugh, try Blood Lines, which is this month's pick. Tell me what you like (wolves, gods, dragons, cowboys, funny or dark) and I'll narrow it down.\nAll the books: " + S + "books.html";
    if (has(t, /\b(audiobook|audio book|audible)\b/))
      return "For audiobooks, ask Bridgit directly: bridgitmckinney@yahoo.com\nEvery ebook, paperback and hardcover is listed here: " + S + "stores.html";
    if (has(t, /\b(spicy|steamy|smut|spice|heat level)\b/))
      return "If you want steam, Second Chances is the one: " + link(BOOKS[0]);

    return fresh(FALLBACK) + MENU;
  }

  function sendMsg() {
    var text = input.value.trim();
    if (!text || busy) return;
    busy = true; send.disabled = true;
    input.value = ""; add("user", text.slice(0, MAX_LEN));
    var typing = add("bot", "\u2026");
    setTimeout(function () {
      typing.remove();
      var r;
      try { r = answer(text.slice(0, MAX_LEN)); } catch (e) { r = MENU; }
      add("bot", r);
      if (window.bmStats) try { window.bmStats.send("milo/question", "Milo answered a question", true); } catch (e) {}
      busy = false; send.disabled = false; input.focus();
    }, 500 + Math.random() * 400);
  }

  // Quick buttons under the greeting.
  var CHIPS = ["Recommend a book", "Book of the Month", "Get a discount", "Read free chapters", "The music"];
  function chips() {
    var w = document.createElement("div"); w.className = "milo-chips";
    CHIPS.forEach(function (c) {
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
  panel.querySelector("#milo-new").addEventListener("click", function () { resetSession(); log.textContent = ""; greet(); });
  send.addEventListener("click", sendMsg);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); sendMsg(); } });
})();
