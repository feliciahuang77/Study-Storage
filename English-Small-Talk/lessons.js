// Grammar Academy + Phrase Vault.
// Topics and lesson order were inspired by two grammar books Felicia uploaded
// ("Just Enough English Grammar Illustrated" and "Fluent English"); every explanation,
// example, dialogue and exercise here is original.

// ---------- hand-drawn style pictures (inline SVG) ----------
const INK = "#1b1310", PAR = "#efe2c4", EMB = "#ff7a29", FIRE = "#ffd36b", BLOOD = "#b8322a", OK = "#2f7d4a";
const svgWrap = (inner, h = 170) => `<svg viewBox="0 0 600 ${h}" class="lpic" role="img">${inner}</svg>`;
const txt = (x, y, s, size = 18, fill = INK, anchor = "middle", weight = 800) =>
  `<text x="${x}" y="${y}" font-family="Nunito, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

// timeline: items = [{type:"dot"|"span"|"arrow", x, x2, label, color}]
function timeline(items, nowLabel = "now") {
  let s = `<line x1="30" y1="100" x2="570" y2="100" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M560 90 L578 100 L560 110" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${txt(50, 140, "past", 16, "#6d5a45")}${txt(550, 140, "future", 16, "#6d5a45")}
    <line x1="400" y1="70" x2="400" y2="130" stroke="${BLOOD}" stroke-width="4" stroke-dasharray="6 5"/>${txt(400, 155, nowLabel, 16, BLOOD)}`;
  items.forEach(it => {
    const c = it.color || EMB;
    if (it.type === "dot") s += `<circle cx="${it.x}" cy="100" r="11" fill="${c}" stroke="${INK}" stroke-width="4"/>${txt(it.lx || it.x, it.ly || 60, it.label, 20)}`;
    if (it.type === "span") s += `<rect x="${it.x}" y="88" width="${it.x2 - it.x}" height="24" rx="12" fill="${c}" stroke="${INK}" stroke-width="4" opacity=".9"/>${txt(it.lx || (it.x + it.x2) / 2, it.ly || 60, it.label, 20)}`;
    if (it.type === "arrow") s += `<path d="M${it.x} 100 Q ${(it.x + it.x2) / 2} 30 ${it.x2} 92" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${it.x2 - 12} 84 L${it.x2} 94 L${it.x2 + 4} 80" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>${txt(it.lx || (it.x + it.x2) / 2, it.ly || 40, it.label, 20)}`;
  });
  return svgWrap(s);
}

const PICS = {
  nouns: svgWrap(`
    <g transform="translate(40,20)">${[0, 1, 2].map(i => `<circle cx="${40 + i * 55}" cy="70" r="24" fill="${BLOOD}" stroke="${INK}" stroke-width="4"/><path d="M${40 + i * 55} 46 q6 -14 16 -12" stroke="${INK}" stroke-width="4" fill="none"/>`).join("")}
    ${txt(95, 128, "3 apples ✓  (count them)", 17)}</g>
    <g transform="translate(340,10)"><path d="M40 40 L60 130 L140 130 L160 40 Z" fill="#cfe7f5" stroke="${INK}" stroke-width="4"/><path d="M47 70 L153 70 L141 128 L59 128 Z" fill="#5fa8d3"/>
    ${txt(100, 158, "some water ✓  (3 waters ✗)", 17)}</g>`),
  present: svgWrap(`${[0, 1, 2, 3, 4, 5, 6].map(i => `<g transform="translate(${30 + i * 80},30)"><rect width="64" height="70" rx="8" fill="${PAR}" stroke="${INK}" stroke-width="4"/>
    <rect width="64" height="18" rx="6" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(32, 52, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], 14)}${txt(32, 88, "☕", 20)}</g>`).join("")}
    ${txt(300, 150, "She drinks coffee every morning. → habits & facts", 18)}`),
  pastq: timeline([{ type: "span", x: 60, x2: 260, label: "I used to play piano", ly: 72, lx: 160, color: FIRE }, { type: "dot", x: 330, label: "Did you go?", ly: 34, color: EMB }]),
  perfect: timeline([{ type: "dot", x: 120, label: "came 2 weeks ago", ly: 34, lx: 150, color: FIRE }, { type: "span", x: 140, x2: 400, label: "I've been here for 2 weeks", ly: 74, lx: 280, color: EMB }]),
  future: timeline([{ type: "arrow", x: 400, x2: 470, label: "going to = a plan", lx: 400, ly: 24, color: EMB }, { type: "dot", x: 530, label: "will", lx: 530, ly: 68, color: FIRE }]),
  preps: svgWrap(`
    <g transform="translate(20,20)"><rect x="10" y="40" width="90" height="70" fill="${PAR}" stroke="${INK}" stroke-width="4"/><circle cx="55" cy="80" r="14" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(55, 135, "in", 22)}</g>
    <g transform="translate(160,20)"><rect x="10" y="60" width="90" height="50" fill="${PAR}" stroke="${INK}" stroke-width="4"/><circle cx="55" cy="44" r="14" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(55, 135, "on", 22)}</g>
    <g transform="translate(300,20)"><rect x="10" y="30" width="90" height="50" fill="${PAR}" stroke="${INK}" stroke-width="4"/><circle cx="55" cy="98" r="14" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(55, 135, "under", 22)}</g>
    <g transform="translate(440,20)"><rect x="40" y="40" width="60" height="70" fill="${PAR}" stroke="${INK}" stroke-width="4"/><path d="M-10 75 L30 75" stroke="${EMB}" stroke-width="6"/><path d="M22 65 L34 75 L22 85" fill="none" stroke="${EMB}" stroke-width="6"/>${txt(55, 135, "into", 22)}</g>`),
  modals: svgWrap(`
    ${[["must / have to", BLOOD, "100% necessary"], ["should", EMB, "good idea"], ["don't have to", OK, "not necessary"], ["mustn't", INK, "forbidden ✗"]].map(([w, c, d], i) =>
    `<g transform="translate(${15 + i * 147},25)"><rect width="135" height="80" rx="14" fill="${c}" stroke="${INK}" stroke-width="4"/>${txt(67, 46, w, 16, "#fff")}<rect x="60" y="80" width="14" height="40" fill="#6b4a32" stroke="${INK}" stroke-width="3"/>${txt(67, 145, d, 14)}</g>`).join("")}`),
  certainty: svgWrap(`
    <rect x="40" y="60" width="520" height="34" rx="17" fill="url(#cg)" stroke="${INK}" stroke-width="4"/>
    <defs><linearGradient id="cg"><stop offset="0" stop-color="#7a8aa0"/><stop offset=".5" stop-color="${FIRE}"/><stop offset="1" stop-color="${EMB}"/></linearGradient></defs>
    ${[[60, "can't be", "0%"], [200, "might / may", "~50%"], [340, "probably", "~70%"], [520, "must be", "~95%"]].map(([x, w, p]) => `<line x1="${x}" y1="52" x2="${x}" y2="102" stroke="${INK}" stroke-width="3"/>${txt(x, 40, w, 16)}${txt(x, 125, p, 15, "#6d5a45")}`).join("")}
    ${txt(300, 158, "How sure are you?", 17)}`),
  tags: svgWrap(`
    ${txt(140, 60, "It's cold today,", 22)}${txt(370, 60, "isn't it?", 22, BLOOD)}
    <path d="M330 80 Q 370 110 410 80" fill="none" stroke="${EMB}" stroke-width="5"/>${txt(370, 125, "↘ voice goes down = I'm sure, just chatting", 15)}
    ${txt(140, 160, "+ sentence → − tag", 15, "#6d5a45")}${txt(420, 160, "− sentence → + tag", 15, "#6d5a45")}`),
  adjadv: svgWrap(`
    <g transform="translate(40,20)"><circle cx="60" cy="60" r="40" fill="${FIRE}" stroke="${INK}" stroke-width="4"/><circle cx="46" cy="52" r="5" fill="${INK}"/><circle cx="74" cy="52" r="5" fill="${INK}"/><path d="M42 74 Q60 90 78 74" fill="none" stroke="${INK}" stroke-width="4"/>
    ${txt(60, 130, "a good dancer", 18)}${txt(60, 152, "adjective + noun", 14, "#6d5a45")}</g>
    <g transform="translate(330,20)"><path d="M30 100 q30 -80 60 0 q30 -80 60 0" fill="none" stroke="${EMB}" stroke-width="6" stroke-linecap="round"/>
    ${txt(90, 130, "She dances well", 18)}${txt(90, 152, "verb + adverb", 14, "#6d5a45")}</g>`),
  phrasal: svgWrap(`
    <g transform="translate(70,40)"><rect width="150" height="64" rx="10" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(75, 42, "look", 26)}</g>
    ${txt(255, 85, "+", 34)}
    <g transform="translate(290,40)"><rect width="120" height="64" rx="10" fill="${FIRE}" stroke="${INK}" stroke-width="4"/>${txt(60, 42, "after", 26)}</g>
    ${txt(445, 85, "=", 34)}${txt(510, 82, "take care of", 18)}
    ${txt(300, 150, "verb + small word = a new meaning", 16, "#6d5a45")}`),
  idioms: svgWrap(`
    <g transform="translate(60,20)"><path d="M20 110 L90 20 L160 110 Z" fill="${FIRE}" stroke="${INK}" stroke-width="4"/><path d="M40 85 h100" stroke="${INK}" stroke-width="3"/>${txt(90, 140, "a piece of cake", 17)}</g>
    <g transform="translate(330,20)"><rect x="20" y="30" width="150" height="80" fill="#cfe7f5" stroke="${INK}" stroke-width="4"/><path d="M20 70 l40 -30 l30 25 l30 -20 l50 25" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M60 110 l10 -16 l10 16 z" fill="${EMB}" stroke="${INK}" stroke-width="3"/>${txt(95, 140, "break the ice", 17)}</g>`),
  speech: svgWrap(`
    ${[["want to", "wanna"], ["going to", "gonna"], ["got to", "gotta"], ["what do you", "whaddya"]].map(([a, b], i) =>
    `<g transform="translate(${15 + i * 147},30)"><rect width="135" height="40" rx="10" fill="${PAR}" stroke="${INK}" stroke-width="4"/>${txt(67, 27, a, 16)}
      <path d="M67 74 v26" stroke="${EMB}" stroke-width="5"/><path d="M58 92 l9 10 l9 -10" fill="none" stroke="${EMB}" stroke-width="5"/>
      <rect y="106" width="135" height="40" rx="20" fill="${EMB}" stroke="${INK}" stroke-width="4"/>${txt(67, 133, b, 17)}</g>`).join("")}`, 180)
};

// ---------- lessons ----------
const LESSONS = [
  {
    id: "g-nouns", kind: "grammar", emoji: "🍎", title: "Countable nouns & articles", color: "#e2543a", pic: "nouns",
    intro: "a / an / the / some / any, many vs much: the small words that make you sound natural.",
    lesson: [
      ["Can you count it?", "<b>Countable</b> nouns have a plural: <i>one apple, two apples</i>. <b>Uncountable</b> nouns don't: <i>water, money, advice, information, furniture, gossip</i>."],
      ["a / an", "Use <b>a/an</b> with one countable thing you mention for the first time: <i>I bought <b>a</b> phone. It's <b>an</b> e-bike.</i> (an before a vowel <b>sound</b>: an hour, a university)"],
      ["the", "Use <b>the</b> when we both know which one: <i>I bought a phone. <b>The</b> phone was cheap.</i> No 'the' for things in general: <i>I love <s>the</s> nature.</i>"],
      ["some / any", "<b>some</b> in positive sentences and offers, <b>any</b> in questions and negatives: <i>Would you like <b>some</b> tea? I don't have <b>any</b> brothers.</i>"],
      ["many / much / a lot of", "<b>many</b> + countable, <b>much</b> + uncountable (mostly questions & negatives), <b>a lot of</b> works for both: <i>How <b>many</b> hours? Not <b>much</b> money. <b>A lot of</b> gossip.</i>"]
    ],
    dialogue: [
      ["Anna", "Hi! Can I get you something to drink?"],
      ["Felicia", "Yes, please. Do you have any juice?"],
      ["Anna", "Sorry, we don't have any juice. But there's some water and some tea."],
      ["Felicia", "A cup of tea would be great, thanks."],
      ["Anna", "How much sugar do you take?"],
      ["Felicia", "No sugar, thanks. I'm trying not to eat too much sugar."],
      ["Anna", "Good idea. Oh, and I bought a cake this morning. The cake is in the kitchen if you want some!"]
    ],
    corrections: [
      ["Can you give me an advice?", "Can you give me some advice? / a piece of advice", "advice is uncountable."],
      ["I have many informations.", "I have a lot of information.", "information has no plural."],
      ["I like the nature.", "I like nature.", "No 'the' for things in general."],
      ["I need an university degree.", "I need a university degree.", "university starts with a /j/ sound → a."],
      ["Do you have some brothers?", "Do you have any brothers?", "Questions usually use any."],
      ["How much people came?", "How many people came?", "people is countable → many."]
    ],
    phrases: [["a piece of advice", "Let me give you a piece of advice."], ["a cup of tea / a glass of water", "Use containers to count uncountable things."], ["a bit of", "I speak a bit of German."]],
    discuss: ["How much coffee do you drink a day?", "Can you give me some advice about living in Germany?", "Do you have any hobbies you want to start?", "How many languages can you speak a little bit?"],
    exercises: [
      { t: "mc", q: "Can you give me ___ advice?", o: ["some", "an", "many"], ex: "advice is uncountable → some advice / a piece of advice." },
      { t: "mc", q: "I bought ___ e-bike last week.", o: ["an", "a", "the"], ex: "an before a vowel sound: an e-bike." },
      { t: "mc", q: "We need ___ information about the flight.", o: ["more", "many", "an"], ex: "information is uncountable." },
      { t: "mc", q: "Do you have ___ plans for the weekend?", o: ["any", "some", "a"], ex: "Questions → any." },
      { t: "mc", q: "How ___ money do you spend on food?", o: ["much", "many", "lot"], ex: "money is uncountable → much." },
      { t: "mc", q: "I'm ___ university student.", o: ["a", "an", "—"], ex: "university starts with a /j/ sound → a." },
      { t: "fill", q: "I bought a cake. ___ cake was delicious.", a: ["the"], ex: "Second mention → the." },
      { t: "mc", q: "There ___ a lot of furniture in the flat.", o: ["is", "are", "were many"], ex: "furniture is uncountable → is." },
      { t: "order", a: "Would you like some tea?", ex: "Offers use some, even in questions." },
      { t: "mc", q: "I love ___ music, especially jazz.", o: ["—", "the", "a"], ex: "Things in general → no article." }
    ]
  },
  {
    id: "g-present", kind: "grammar", emoji: "☕", title: "Present simple & questions", color: "#d98c2b", pic: "present",
    intro: "Habits, facts and routines, plus how to ask and answer about them.",
    lesson: [
      ["When?", "Use the present simple for <b>habits, routines and facts</b>: <i>I drink coffee every morning. Cottbus is in Brandenburg.</i>"],
      ["He / she / it + s", "Add <b>-s</b> with he/she/it: <i>she work<b>s</b>, he watch<b>es</b>, it stud<b>ies</b></i>. Say it! /s/ works, /z/ plays, /ɪz/ watches."],
      ["Negatives", "<b>don't / doesn't + base verb</b>: <i>I <b>don't</b> cook much. She <b>doesn't</b> like <s>likes</s> spiders.</i>"],
      ["Questions", "<b>Do / Does + subject + base verb?</b> <i><b>Do</b> you live here? <b>Does</b> he speak German? Where <b>do</b> you work?</i>"],
      ["Frequency words", "Put <b>always, usually, often, sometimes, never</b> before the main verb but after <i>be</i>: <i>I <b>usually</b> walk. I'm <b>never</b> late.</i>"]
    ],
    dialogue: [
      ["Tom", "So what do you usually do on weekends?"],
      ["Felicia", "I usually sleep in on Saturday, and then I go to the market."],
      ["Tom", "Nice. Does your partner go with you?"],
      ["Felicia", "Sometimes. He doesn't like crowds, so he often stays home and plays games."],
      ["Tom", "Do you cook on Sundays?"],
      ["Felicia", "Not really. I never cook big meals. I usually use my pressure cooker!"]
    ],
    corrections: [
      ["She don't like spiders.", "She doesn't like spiders.", "he/she/it → doesn't."],
      ["Does he speaks German?", "Does he speak German?", "After does → base verb."],
      ["He watchs TV every evening.", "He watches TV every evening.", "-ch, -sh, -s, -x → add -es."],
      ["I go usually by bus.", "I usually go by bus.", "Frequency word before the main verb."],
      ["Where you work?", "Where do you work?", "Questions need do/does."]
    ],
    phrases: [["to sleep in", "I sleep in on Saturdays. (睡懒觉)"], ["once / twice a week", "I go to the gym twice a week."], ["every now and then", "= sometimes"]],
    discuss: ["What do you usually do on weekends?", "How often do you call your family?", "What does a normal day look like for you?", "Is there anything you never do?"],
    exercises: [
      { t: "mc", q: "She ___ like horror movies.", o: ["doesn't", "don't", "isn't"], ex: "she → doesn't + base verb." },
      { t: "mc", q: "___ your partner speak German?", o: ["Does", "Do", "Is"], ex: "he/she → Does." },
      { t: "fill", q: "My cat ___ (sleep) 16 hours a day.", a: ["sleeps"], ex: "it → sleeps." },
      { t: "mc", q: "He ___ TV every evening.", o: ["watches", "watchs", "watch"], ex: "-ch → -es." },
      { t: "mc", q: "Choose the correct order:", o: ["I usually go by bus.", "I go usually by bus.", "Usually I go by bus usually."], ex: "Frequency words go before the main verb." },
      { t: "order", a: "Where do you usually go shopping?", ex: "Question word + do + subject + verb." },
      { t: "mc", q: "Does he ___ in Berlin?", o: ["live", "lives", "living"], ex: "After does → base verb." },
      { t: "fill", q: "I ___ (not / eat) meat.", a: ["don't eat", "do not eat"], ex: "I → don't + verb." },
      { t: "mc", q: "I'm ___ late for class.", o: ["never", "never am", "am never be"], ex: "After be: I'm never late." }
    ]
  },
  {
    id: "g-past", kind: "grammar", emoji: "🎹", title: "Past simple, used to & would", color: "#b5651d", pic: "pastq",
    intro: "Telling stories about the past and talking about old habits.",
    lesson: [
      ["Finished past", "Use the past simple for finished actions: <i>I <b>moved</b> here in 2023. We <b>flew</b> via Istanbul.</i>"],
      ["Questions & negatives", "<b>did / didn't + base verb</b>: <i><b>Did</b> you <b>enjoy</b> <s>enjoyed</s> it? I <b>didn't go</b>.</i>"],
      ["used to", "<b>used to + verb</b> = an old habit or state that is not true now: <i>I <b>used to</b> watch F1. I <b>didn't use to</b> drink coffee.</i>"],
      ["would", "<b>would</b> can also describe repeated actions in the past (not states!): <i>Every summer we <b>would</b> visit my grandma.</i>"],
      ["-ed sounds", "/t/ walked, /d/ played, /ɪd/ wanted, needed. Only after t or d do you add a syllable!"]
    ],
    dialogue: [
      ["Mia", "Did you play any instruments when you were a kid?"],
      ["Felicia", "I used to take piano lessons, but only for a few months."],
      ["Mia", "Why did you stop?"],
      ["Felicia", "I didn't like practising! My teacher would always give me so much homework."],
      ["Mia", "Ha! I used to hate practising too. Did you play any sports?"],
      ["Felicia", "Not really. I used to ride my bike to school every day, though."]
    ],
    corrections: [
      ["Did you enjoyed the trip?", "Did you enjoy the trip?", "did + base verb."],
      ["I didn't went there.", "I didn't go there.", "didn't + base verb."],
      ["I use to play piano.", "I used to play piano.", "used to (past)."],
      ["Did you used to live there?", "Did you use to live there?", "Questions: did + use to."],
      ["I would have long hair as a child.", "I used to have long hair as a child.", "States (have, be, like) → used to, not would."]
    ],
    phrases: [["back then", "Back then, I didn't speak any English."], ["when I was a kid", "When I was a kid, I used to collect stickers."], ["for a while", "I played piano for a while."]],
    discuss: ["What did you use to do when you were a child?", "What did you do last weekend?", "Is there anything you used to hate but now love?", "What did your family always do on holidays?"],
    exercises: [
      { t: "mc", q: "___ you enjoy the party?", o: ["Did", "Do", "Were"], ex: "Past question → Did + base verb." },
      { t: "mc", q: "I didn't ___ to class yesterday.", o: ["go", "went", "gone"], ex: "didn't + base verb." },
      { t: "mc", q: "I ___ watch F1, but now I don't.", o: ["used to", "use to", "was use to"], ex: "used to = old habit." },
      { t: "mc", q: "Did you ___ live in Guangzhou?", o: ["use to", "used to", "using to"], ex: "did + use to." },
      { t: "mc", q: "As a child I ___ long hair.", o: ["used to have", "would have", "was having"], ex: "States → used to." },
      { t: "fill", q: "We ___ (fly) to Berlin via Istanbul.", a: ["flew"], ex: "fly – flew – flown." },
      { t: "mc", q: "How do you say the -ed in 'wanted'?", o: ["/ɪd/ (an extra syllable)", "/t/", "/d/"], ex: "After t or d → /ɪd/." },
      { t: "order", a: "What did you do last weekend?", ex: "What + did + you + do?" },
      { t: "mc", q: "Every summer we ___ visit our grandparents.", o: ["would", "would to", "were"], ex: "would + verb = repeated past action." }
    ]
  },
  {
    id: "g-perfect", kind: "grammar", emoji: "⏳", title: "Present perfect & for / since", color: "#ff7a29", pic: "perfect",
    intro: "Your favourite topic! Life experience, unfinished time, and 'How long have you…?'",
    lesson: [
      ["have + V3", "Form: <b>have / has + past participle</b>: <i>I've lived, she's been, we've seen.</i>"],
      ["Life experience", "No time given = experience: <i><b>Have</b> you <b>ever been</b> to Bali? I'<b>ve never tried</b> sushi.</i>"],
      ["Up to now", "Started in the past, still true: <i>We'<b>ve lived</b> together <b>since</b> 2023. I'<b>ve been</b> here <b>for</b> two weeks.</i> for + length, since + starting point."],
      ["Past simple = finished time", "With <b>ago, yesterday, last…, in July, when…</b> use past simple: <i>I came here two weeks <b>ago</b>.</i>"],
      ["Present perfect continuous", "For actions that have been going on: <i>I'<b>ve been learning</b> English <b>for</b> six months. How long <b>have</b> you <b>been waiting</b>?</i>"]
    ],
    dialogue: [
      ["Leo", "Hi! Are you new here? I haven't seen you before."],
      ["Felicia", "Kind of. I've been in Cottbus for about two months."],
      ["Leo", "Oh nice! Where did you live before?"],
      ["Felicia", "I lived in China. I came here with my partner. We've lived together since 2023."],
      ["Leo", "Have you ever been to Berlin?"],
      ["Felicia", "Yes, I went there last month. It was amazing!"],
      ["Leo", "How long have you been learning English?"],
      ["Felicia", "I've been taking classes since October."]
    ],
    corrections: [
      ["I live here since 2023.", "I've lived here since 2023.", "since → present perfect."],
      ["I've been to Thailand in July.", "I was in Thailand in July.", "in July → past simple."],
      ["I came here for 2 weeks ago.", "I came here 2 weeks ago.", "ago, no for."],
      ["How long are you here?", "How long have you been here?", "How long + present perfect."],
      ["I am learning English since October.", "I've been learning English since October.", "since + continuous action → present perfect continuous."]
    ],
    phrases: [["so far", "So far, I love it here."], ["recently / lately", "Have you seen any good movies lately?"], ["Have you ever…?", "The best small talk question!"]],
    discuss: ["How long have you lived in your city?", "What's the most interesting place you've ever been to?", "Have you tried any German food you liked?", "What have you been doing lately?"],
    exercises: [
      { t: "mc", q: "We ___ together since 2023.", o: ["'ve lived", "live", "lived"], ex: "since → present perfect." },
      { t: "mc", q: "I ___ to Berlin last month.", o: ["went", "'ve been", "have gone"], ex: "last month → past simple." },
      { t: "fill", q: "I've been here ___ two weeks.", a: ["for"], ex: "for + length of time." },
      { t: "fill", q: "I've been taking classes ___ October.", a: ["since"], ex: "since + starting point." },
      { t: "mc", q: "___ you ever tried German beer?", o: ["Have", "Did", "Do"], ex: "ever → present perfect." },
      { t: "mc", q: "How long ___ you been waiting?", o: ["have", "did", "are"], ex: "Present perfect continuous: have you been waiting." },
      { t: "mc", q: "I ___ that movie. It was great!", o: ["'ve seen", "seen", "'ve saw"], ex: "see – saw – seen." },
      { t: "order", a: "How long have you been learning English?", ex: "How long + have + you + been + -ing?" },
      { t: "mc", q: "She came to Germany two months ___.", o: ["ago", "since", "for"], ex: "ago → past simple." },
      { t: "mc", q: "I haven't finished my homework ___.", o: ["yet", "already", "since"], ex: "yet at the end of negatives and questions." }
    ]
  },
  {
    id: "g-future", kind: "grammar", emoji: "🔮", title: "Talking about the future", color: "#9b5de5", pic: "future",
    intro: "will, going to, and the present continuous for plans, plus in / on / at for time.",
    lesson: [
      ["going to", "A <b>plan</b> you already decided, or something you can see coming: <i>I'm <b>going to</b> visit Leipzig next week. Look at the clouds, it's <b>going to</b> rain.</i>"],
      ["will", "A decision <b>right now</b>, a promise, an offer, or a prediction: <i>It's cold. I'<b>ll</b> close the window. I'<b>ll</b> text you later!</i>"],
      ["Present continuous", "Fixed arrangements with a time and people: <i>I'<b>m meeting</b> Anna on Friday.</i>"],
      ["Present simple", "Timetables: <i>The train <b>leaves</b> at 8:15. Class <b>starts</b> at 9.</i>"],
      ["in / on / at", "<b>at</b> 3 pm, at the weekend · <b>on</b> Monday, on 5 May · <b>in</b> July, in 2027, in the morning, <b>in</b> two weeks (= two weeks from now)"]
    ],
    dialogue: [
      ["Sara", "What are you doing this weekend?"],
      ["Felicia", "I'm meeting a friend on Saturday. We're going to go on a bike tour."],
      ["Sara", "Sounds fun! What time are you leaving?"],
      ["Felicia", "At nine. The train leaves at 9:20."],
      ["Sara", "Oh, I think it'll rain on Saturday."],
      ["Felicia", "Really? Then I'll bring a raincoat!"]
    ],
    corrections: [
      ["I will meet Anna tomorrow, we planned it.", "I'm meeting Anna tomorrow. / I'm going to meet Anna tomorrow.", "Plans → going to / present continuous."],
      ["I go to call you later.", "I'll call you later.", "Promise → will."],
      ["See you in Monday!", "See you on Monday!", "on + day."],
      ["I'll see you at the July.", "I'll see you in July.", "in + month."],
      ["The class will start at 9 every day.", "The class starts at 9 every day.", "Timetables → present simple."]
    ],
    phrases: [["I'm looking forward to it!", "Use it for plans you're excited about."], ["Let's play it by ear.", "= decide later, without a fixed plan"], ["in a bit / in a while", "I'll be there in a bit."]],
    discuss: ["What are you doing this weekend?", "What are you going to do during the holidays?", "Where do you think you'll live in five years?", "Is there anything you're looking forward to?"],
    exercises: [
      { t: "mc", q: "We've bought the tickets. We ___ visit Prague.", o: ["are going to", "will", "go"], ex: "A plan you decided → going to." },
      { t: "mc", q: "\"The phone is ringing!\" \"I ___ get it.\"", o: ["'ll", "'m going to", "get"], ex: "Decision right now → will." },
      { t: "mc", q: "The train ___ at 9:20.", o: ["leaves", "will leaving", "is leave"], ex: "Timetable → present simple." },
      { t: "mc", q: "See you ___ Monday!", o: ["on", "in", "at"], ex: "on + day." },
      { t: "mc", q: "My birthday is ___ July.", o: ["in", "on", "at"], ex: "in + month." },
      { t: "mc", q: "Class starts ___ 9 o'clock.", o: ["at", "on", "in"], ex: "at + clock time." },
      { t: "fill", q: "I'm ___ (meet) Anna on Friday.", a: ["meeting"], ex: "Arrangement → present continuous." },
      { t: "order", a: "What are you doing this weekend?", ex: "Present continuous for plans." },
      { t: "mc", q: "I'll text you ___ an hour (= one hour from now).", o: ["in", "after", "at"], ex: "in + time = from now." }
    ]
  },
  {
    id: "g-preps", kind: "grammar", emoji: "📦", title: "Prepositions you need daily", color: "#2a9d8f", pic: "preps",
    intro: "in / on / at for places, movement words, and adjective + preposition pairs.",
    lesson: [
      ["Place", "<b>in</b> a box, in Cottbus, in the kitchen · <b>on</b> the table, on the bus, on the 2nd floor · <b>at</b> home, at work, at the station, at the party"],
      ["Movement", "go <b>to</b> work, get <b>into</b> a car, get <b>out of</b> a taxi, get <b>on / off</b> a bus or train, walk <b>through</b> the park, drive <b>past</b> the church"],
      ["Adjective + preposition", "interested <b>in</b> · afraid / scared <b>of</b> · good <b>at</b> · proud <b>of</b> · tired <b>of</b> · impressed <b>by</b> · married <b>to</b> · different <b>from</b>"],
      ["Verb + preposition", "listen <b>to</b> · wait <b>for</b> · depend <b>on</b> · agree <b>with</b> · talk <b>about</b> · belong <b>to</b> · arrive <b>in</b> a city / <b>at</b> a place"]
    ],
    dialogue: [
      ["Ben", "Where are you? I'm already at the café."],
      ["Felicia", "Sorry! I'm on the bus. I'll get off at the next stop."],
      ["Ben", "No problem. I'm sitting at the table by the window."],
      ["Felicia", "Great. I'm really interested in trying their cake, by the way!"],
      ["Ben", "Me too. I'm tired of waiting, so I ordered one for you already."],
      ["Felicia", "Haha, I agree with your decision!"]
    ],
    corrections: [
      ["I'm in the bus.", "I'm on the bus.", "on a bus / train / plane."],
      ["I'm good in English.", "I'm good at English.", "good at."],
      ["It depends of the weather.", "It depends on the weather.", "depend on."],
      ["We arrived to Berlin.", "We arrived in Berlin.", "arrive in a city / at a place."],
      ["I'm waiting the bus.", "I'm waiting for the bus.", "wait for."],
      ["She is married with a German.", "She is married to a German.", "married to."]
    ],
    phrases: [["by the window", "We sat by the window."], ["on time / in time", "on time = punctual, in time = not too late"], ["at the moment", "I'm busy at the moment."]],
    discuss: ["What are you good at?", "What are you interested in these days?", "What are you afraid of?", "What does your mood depend on?"],
    exercises: [
      { t: "mc", q: "I'm ___ the bus. See you soon!", o: ["on", "in", "at"], ex: "on a bus / train." },
      { t: "mc", q: "I'm not very good ___ cooking.", o: ["at", "in", "on"], ex: "good at." },
      { t: "mc", q: "We arrived ___ Berlin at night.", o: ["in", "to", "at"], ex: "arrive in a city." },
      { t: "mc", q: "I'm waiting ___ my friend.", o: ["for", "—", "to"], ex: "wait for someone." },
      { t: "mc", q: "She's married ___ a German guy.", o: ["to", "with", "by"], ex: "married to." },
      { t: "fill", q: "Get ___ the train at the next stop.", a: ["off"], ex: "get on / get off a train." },
      { t: "mc", q: "I'm ___ home tonight.", o: ["at", "in", "to"], ex: "at home (no 'the')." },
      { t: "mc", q: "I'm tired ___ waiting.", o: ["of", "from", "to"], ex: "tired of + -ing." },
      { t: "order", a: "What are you interested in?", ex: "The preposition stays at the end of the question." }
    ]
  },
  {
    id: "g-modals", kind: "grammar", emoji: "🪧", title: "Must, should & polite requests", color: "#c0392b", pic: "modals",
    intro: "Rules, advice, things you don't need to do, and asking politely.",
    lesson: [
      ["must / have to", "Necessary: <i>I <b>have to</b> renew my visa. You <b>must</b> wear a helmet.</i> (have to is more common in speech)"],
      ["should", "Advice: <i>You <b>should</b> try the Spreewald pickles! You <b>shouldn't</b> drink coffee at night.</i>"],
      ["don't have to vs mustn't", "<b>don't have to</b> = not necessary (you can if you want). <b>mustn't</b> = forbidden. <i>You <b>don't have to</b> come. You <b>mustn't</b> smoke here.</i>"],
      ["Polite requests", "<b>Could you…? Would you mind + -ing? Do you mind if I…? Can I…?</b> <i>Could you help me? Would you mind opening the window?</i>"],
      ["No 'to'!", "Modals + base verb: <i>You should <s>to</s> go. I can <s>to</s> swim.</i> (but: have <b>to</b>, ought <b>to</b>)"]
    ],
    dialogue: [
      ["Klaus", "Hi, can I help you?"],
      ["Felicia", "Yes, please. Could you tell me where the post office is?"],
      ["Klaus", "Sure. It's on the next street. But you have to hurry, it closes at six."],
      ["Felicia", "Oh no! Do I have to bring my passport to pick up a parcel?"],
      ["Klaus", "Yes, you must show an ID. And you should bring the little card they left you."],
      ["Felicia", "Thanks! Would you mind writing the street name down for me?"],
      ["Klaus", "Not at all. Here you go!"]
    ],
    corrections: [
      ["You should to try it.", "You should try it.", "Modal + base verb, no 'to'."],
      ["You mustn't come if you're busy.", "You don't have to come if you're busy.", "Not necessary → don't have to."],
      ["Would you mind to open the window?", "Would you mind opening the window?", "mind + -ing."],
      ["I must to go now.", "I have to go now. / I must go now.", "must + base verb."],
      ["Can you to help me?", "Could you help me?", "Could you + verb (more polite)."]
    ],
    phrases: [["Not at all.", "Polite answer to 'Would you mind…?' = No problem."], ["I'd better go.", "= I should go now."], ["You'd better not…", "a strong warning"]],
    discuss: ["What do you have to do this week?", "What advice would you give to someone moving to Germany?", "What don't you have to do on weekends that you do on weekdays?", "What are some rules in your home?"],
    exercises: [
      { t: "mc", q: "You ___ try the local food. It's great!", o: ["should", "should to", "must to"], ex: "Advice → should + base verb." },
      { t: "mc", q: "It's optional. You ___ come.", o: ["don't have to", "mustn't", "shouldn't to"], ex: "Not necessary → don't have to." },
      { t: "mc", q: "You ___ smoke in the train. It's forbidden.", o: ["mustn't", "don't have to", "haven't to"], ex: "Forbidden → mustn't." },
      { t: "mc", q: "Would you mind ___ the window?", o: ["opening", "to open", "open"], ex: "mind + -ing." },
      { t: "mc", q: "\"Would you mind helping me?\" Polite yes:", o: ["Not at all!", "Yes, I mind!", "No, thanks."], ex: "'Not at all' = I don't mind = yes, I'll help." },
      { t: "fill", q: "I ___ to renew my visa next month. (necessary)", a: ["have", "need"], ex: "have to / need to." },
      { t: "order", a: "Could you tell me where the station is?", ex: "Polite question: no question word order after 'Could you tell me…'." },
      { t: "mc", q: "I ___ go now, my bus is coming.", o: ["have to", "must to", "should to"], ex: "have to + verb." },
      { t: "mc", q: "Most polite:", o: ["Could you possibly help me?", "Help me.", "You help me?"], ex: "Could you (possibly)…? is very polite." }
    ]
  },
  {
    id: "g-certainty", kind: "grammar", emoji: "🕵️", title: "Guessing: might, must, can't", color: "#5e60ce", pic: "certainty",
    intro: "How sure are you? Use modals to guess like a native speaker.",
    lesson: [
      ["Almost sure: must", "<i>She's been working all day. She <b>must be</b> tired.</i>"],
      ["Maybe: might / may / could", "<i>Take an umbrella. It <b>might</b> rain. He <b>could be</b> at home.</i>"],
      ["Sure it's not: can't", "<i>That <b>can't be</b> Anna, she's in China!</i> (not <s>mustn't be</s>)"],
      ["About the past", "<b>must have / might have / can't have + V3</b>: <i>I can't find my keys. I <b>must have left</b> them at work. He's late, he <b>might have missed</b> the bus.</i>"]
    ],
    dialogue: [
      ["Jonas", "Whose bag is this? It's been here all morning."],
      ["Felicia", "It might be Lena's. She was sitting here yesterday."],
      ["Jonas", "It can't be hers. Lena's bag is red."],
      ["Felicia", "Hmm, there's a German textbook inside. It must be someone from our class."],
      ["Jonas", "Maybe it's Tom's? He must have forgotten it after class."],
      ["Felicia", "Let's text him. He might be looking for it right now!"]
    ],
    corrections: [
      ["That mustn't be true!", "That can't be true!", "Sure it's not → can't."],
      ["He maybe is at home.", "He might be at home. / Maybe he's at home.", "might + be, or maybe at the start."],
      ["She must to be tired.", "She must be tired.", "No 'to' after must."],
      ["I must forget my keys.", "I must have forgotten my keys.", "Past guess → must have + V3."]
    ],
    phrases: [["I bet…", "I bet she's tired. (= I'm sure)"], ["No way!", "That can't be true!"], ["It's hard to say.", "when you're not sure"]],
    discuss: ["Look around you. Guess what your neighbours might be doing right now.", "Why might someone learn English?", "Where might you live in ten years?"],
    exercises: [
      { t: "mc", q: "She's been working for 12 hours. She ___ be exhausted.", o: ["must", "can't", "mustn't"], ex: "Almost sure → must." },
      { t: "mc", q: "That ___ be Anna. She's in China right now!", o: ["can't", "mustn't", "must"], ex: "Sure it's NOT → can't." },
      { t: "mc", q: "Take an umbrella. It ___ rain later.", o: ["might", "must", "can't"], ex: "Maybe → might." },
      { t: "mc", q: "I can't find my phone. I ___ left it on the bus.", o: ["must have", "must", "can't have"], ex: "Past guess → must have + V3." },
      { t: "mc", q: "He ___ at home, but I'm not sure.", o: ["could be", "must to be", "maybe is"], ex: "could / might be = maybe." },
      { t: "fill", q: "She didn't answer. She ___ have been asleep. (maybe)", a: ["might", "may", "could"], ex: "might have + V3 = maybe in the past." },
      { t: "order", a: "It must be someone from our class.", ex: "must be = almost sure." },
      { t: "mc", q: "He passed the exam without studying? That ___ be true!", o: ["can't", "mustn't", "doesn't"], ex: "can't be true = impossible." }
    ]
  },
  {
    id: "g-tags", kind: "grammar", emoji: "🌴", title: "Tag questions & reported speech", color: "#e9c46a", pic: "tags",
    intro: "isn't it? / don't you? to keep a chat going, and how to tell people what someone said.",
    lesson: [
      ["Tag questions", "Positive sentence → negative tag, negative → positive: <i>It's lovely, <b>isn't it</b>? You don't eat meat, <b>do you</b>? You've been here before, <b>haven't you</b>?</i>"],
      ["Use the helper verb", "Copy the helper (be/have/can/will/do): <i>She <b>likes</b> jazz, <b>doesn't</b> she? You <b>can</b> swim, <b>can't</b> you? I'm late, <b>aren't I</b>?</i>"],
      ["Voice", "↘ voice goes down = you expect a yes (small talk). ↗ voice goes up = a real question."],
      ["Reported speech", "Tell what someone said, one tense back: <i>\"I'm tired.\" → She said she <b>was</b> tired. \"I'll call you.\" → He said he <b>would</b> call me.</i>"],
      ["Reported questions", "No question word order: <i>\"Where do you live?\" → She asked where I <b>lived</b> <s>did I live</s>.</i>"]
    ],
    dialogue: [
      ["Emma", "Beautiful day, isn't it?"],
      ["Felicia", "It really is! You walk here every morning, don't you?"],
      ["Emma", "I do. You haven't been in Cottbus long, have you?"],
      ["Felicia", "No, just a few months. My teacher said the park was nice, so I came to see."],
      ["Emma", "She was right, wasn't she?"],
      ["Felicia", "Definitely. She also asked if I had tried the local pastries. I haven't yet!"]
    ],
    corrections: [
      ["It's cold, isn't?", "It's cold, isn't it?", "Tag = helper + pronoun."],
      ["You like coffee, isn't it?", "You like coffee, don't you?", "Copy the helper: like → don't."],
      ["She said she is tired.", "She said she was tired.", "Reported speech: one tense back."],
      ["He asked me where do I live.", "He asked me where I lived.", "No question order in reported questions."],
      ["I'm late, amn't I?", "I'm late, aren't I?", "Special case: aren't I."]
    ],
    phrases: [["isn't it?", "the classic weather tag"], ["She told me that…", "tell + person, say + (that)"], ["He mentioned that…", "a softer way to report"]],
    discuss: ["Make three tag questions about the weather today.", "What did your teacher say in the last class?", "Tell me something a friend told you recently."],
    exercises: [
      { t: "mc", q: "It's a beautiful day, ___?", o: ["isn't it", "is it", "doesn't it"], ex: "+ sentence → − tag." },
      { t: "mc", q: "You don't eat meat, ___?", o: ["do you", "don't you", "are you"], ex: "− sentence → + tag." },
      { t: "mc", q: "She likes jazz, ___?", o: ["doesn't she", "isn't she", "does she"], ex: "likes → doesn't." },
      { t: "mc", q: "You've been to Berlin, ___?", o: ["haven't you", "didn't you", "aren't you"], ex: "have → haven't." },
      { t: "mc", q: "I'm late, ___?", o: ["aren't I", "amn't I", "isn't it"], ex: "Special: aren't I." },
      { t: "mc", q: "\"I'm tired.\" → She said she ___ tired.", o: ["was", "is", "has"], ex: "One tense back: am → was." },
      { t: "mc", q: "\"I'll call you.\" → He said he ___ call me.", o: ["would", "will", "shall"], ex: "will → would." },
      { t: "mc", q: "\"Where do you live?\" → She asked me where ___.", o: ["I lived", "did I live", "do I live"], ex: "Normal word order in reported questions." },
      { t: "fill", q: "You can swim, ___ you?", a: ["can't"], ex: "can → can't." }
    ]
  },
  {
    id: "g-adj", kind: "grammar", emoji: "💃", title: "Adjectives, adverbs & comparing", color: "#f4a261", pic: "adjadv",
    intro: "good vs well, -ed vs -ing feelings, and better / the best / as … as.",
    lesson: [
      ["Adjective or adverb?", "Adjectives describe <b>nouns</b>: <i>a <b>quick</b> trip</i>. Adverbs describe <b>verbs</b>: <i>I adapted <b>quickly</b></i>. good → <b>well</b>!"],
      ["-ed or -ing?", "<b>-ed</b> = how you feel, <b>-ing</b> = what causes it: <i>I'm <b>bored</b>. The movie is <b>boring</b>. I'm <b>interested</b>. It's <b>interesting</b>.</i>"],
      ["Comparatives", "Short: cheap → cheap<b>er</b>, big → bigg<b>er</b>, easy → eas<b>ier</b>. Long: <b>more</b> interesting. Irregular: good → <b>better</b>, bad → <b>worse</b>, far → <b>further</b>."],
      ["Superlatives", "<b>the</b> cheap<b>est</b>, <b>the most</b> beautiful, <b>the best</b>, <b>the worst</b> + often present perfect: <i>the best movie I've <b>ever</b> seen</i>"],
      ["as … as", "<i>Cottbus isn't <b>as big as</b> Berlin. My English is getting <b>better and better</b>!</i>"]
    ],
    dialogue: [
      ["Max", "How was the dance class?"],
      ["Felicia", "Honestly, I was a bit embarrassed. Everyone danced really well!"],
      ["Max", "Come on, I'm sure you're a better dancer than you think."],
      ["Felicia", "Maybe. It was the most exciting class I've ever taken, though."],
      ["Max", "See? You weren't bored at all!"],
      ["Felicia", "No, it wasn't boring. And it's cheaper than the gym!"]
    ],
    corrections: [
      ["I can good dance.", "I can dance well.", "verb + well."],
      ["I'm boring in class.", "I'm bored in class.", "-ed = your feeling."],
      ["Wrestling is gooder than UFC.", "Wrestling is better than UFC.", "good → better."],
      ["Berlin is more big than Cottbus.", "Berlin is bigger than Cottbus.", "Short adjectives → -er."],
      ["It's the most best movie.", "It's the best movie.", "Don't double: best already means 'most good'."],
      ["She drives very careful.", "She drives very carefully.", "verb + adverb."]
    ],
    phrases: [["better and better", "My English is getting better and better!"], ["by far the best", "It's by far the best café in town."], ["not as … as", "It's not as cold as yesterday."]],
    discuss: ["What's the most interesting place you've ever visited?", "Is life in Germany cheaper or more expensive than in China?", "What makes you bored? What makes you excited?", "What do you do well?"],
    exercises: [
      { t: "mc", q: "I adapted really ___.", o: ["quickly", "quick", "quicker"], ex: "verb + adverb." },
      { t: "mc", q: "The lecture was so long. I was ___.", o: ["bored", "boring", "bore"], ex: "Your feeling → -ed." },
      { t: "mc", q: "The movie was really ___.", o: ["interesting", "interested", "interest"], ex: "What causes the feeling → -ing." },
      { t: "mc", q: "Berlin is ___ than Cottbus.", o: ["bigger", "more big", "biger"], ex: "big → bigger (double g)." },
      { t: "mc", q: "It's ___ movie I've ever seen.", o: ["the best", "the most best", "the better"], ex: "good → the best." },
      { t: "fill", q: "Cottbus isn't as big ___ Berlin.", a: ["as"], ex: "as … as." },
      { t: "mc", q: "She speaks English very ___.", o: ["well", "good", "goodly"], ex: "good → well." },
      { t: "mc", q: "Today is ___ than yesterday. (bad)", o: ["worse", "badder", "more bad"], ex: "bad → worse → the worst." },
      { t: "order", a: "My English is getting better and better.", ex: "comparative + and + comparative = changing." }
    ]
  },
  // ----- Phrase Vault -----
  {
    id: "p-phrasal", kind: "phrase", emoji: "🧩", title: "Phrasal verbs: everyday", color: "#ff9f1c", pic: "phrasal",
    intro: "pick, turn, look, get: little words that change the meaning.",
    lesson: [
      ["What are they?", "A phrasal verb = verb + small word (up, on, off, after…). Together they have a new meaning: <i>look <b>after</b> = take care of</i>."],
      ["pick", "<b>pick up</b> (lift / collect someone / learn naturally): <i>I'll pick you up at 7. I picked up some German.</i> · <b>pick out</b> = choose"],
      ["turn", "<b>turn on / off</b> (lights, TV) · <b>turn up / down</b> (volume; also: turn down an offer = say no) · <b>turn out</b> = the result was: <i>It turned out fine.</i>"],
      ["look", "<b>look for</b> = search · <b>look after</b> = take care of · <b>look up</b> = find information · <b>look forward to + -ing</b> = be excited about"],
      ["get", "<b>get up</b> · <b>get on / off</b> (bus) · <b>get along with</b> = like each other · <b>get over</b> = recover from (jet lag, a cold)"]
    ],
    dialogue: [
      ["Lisa", "Hey, can you pick me up from the station tomorrow?"],
      ["Felicia", "Sure! What time does your train get in?"],
      ["Lisa", "Around six. Also, could you look after my plants next week?"],
      ["Felicia", "No problem. Are you going away?"],
      ["Lisa", "Yes, I'm visiting my parents. I'm really looking forward to seeing them."],
      ["Felicia", "That's lovely. I hope you get over your jet lag quickly when you come back!"]
    ],
    corrections: [
      ["I look forward to see you.", "I look forward to seeing you.", "look forward to + -ing."],
      ["Can you pick up me?", "Can you pick me up?", "Pronouns go in the middle: pick me up."],
      ["Please open the light.", "Please turn on the light.", "turn on / switch on lights and devices."],
      ["I'm searching my keys.", "I'm looking for my keys.", "look for = search for."],
      ["I get along well to my sister.", "I get along well with my sister.", "get along with."]
    ],
    phrases: [["pick up", "collect someone / learn naturally"], ["turn down", "lower the volume / say no to an offer"], ["look after", "take care of"], ["look up", "find information (in a dictionary / online)"], ["get over", "recover from"], ["turn out", "end up / the result was"]],
    discuss: ["Who looks after you when you're sick?", "What are you looking forward to this month?", "How long did it take you to get over jet lag?", "Have you picked up any German words?"],
    exercises: [
      { t: "mc", q: "I'll ___ you up at the station at 7.", o: ["pick", "take", "turn"], ex: "pick someone up = collect them." },
      { t: "mc", q: "Can you ___ the music down? I'm studying.", o: ["turn", "look", "get"], ex: "turn down = lower the volume." },
      { t: "mc", q: "I'm looking ___ my phone. Have you seen it?", o: ["for", "after", "up"], ex: "look for = search." },
      { t: "mc", q: "I'm looking forward to ___ you!", o: ["seeing", "see", "saw"], ex: "to + -ing here." },
      { t: "mc", q: "Can you look ___ my cat this weekend?", o: ["after", "for", "over"], ex: "look after = take care of." },
      { t: "mc", q: "Correct word order:", o: ["Can you pick me up?", "Can you pick up me?", "Can you me pick up?"], ex: "Pronoun in the middle." },
      { t: "mc", q: "It took me a week to get ___ my cold.", o: ["over", "up", "on"], ex: "get over = recover." },
      { t: "fill", q: "I didn't know the word, so I looked it ___.", a: ["up"], ex: "look something up." },
      { t: "mc", q: "I was nervous, but the party turned ___ great.", o: ["out", "up", "on"], ex: "turn out = the result was." },
      { t: "order", a: "I get along really well with my sister.", ex: "get along with someone." }
    ]
  },
  {
    id: "p-social", kind: "phrase", emoji: "🍻", title: "Phrasal verbs: social life", color: "#06d6a0", pic: "phrasal",
    intro: "hang out, catch up, run into, come up with: the verbs of friendship and plans.",
    lesson: [
      ["Meeting people", "<b>hang out</b> = spend free time together · <b>catch up</b> = talk about what's new · <b>run into / bump into</b> = meet by chance · <b>show up</b> = arrive (often late or unexpected)"],
      ["Plans", "<b>come up with</b> = think of (an idea) · <b>put off</b> = postpone · <b>call off</b> = cancel · <b>work out</b> = solve / exercise / go well"],
      ["Money", "<b>pay back</b> = return money · <b>pay off</b> = finish paying / bring good results: <i>All that practice paid off!</i>"],
      ["Keep", "<b>keep up with</b> = stay at the same level · <b>keep in touch</b> = stay in contact · <b>keep going</b> = don't stop"]
    ],
    dialogue: [
      ["Nina", "Felicia! I didn't expect to run into you here!"],
      ["Felicia", "Nina! What a surprise! We should catch up. How have you been?"],
      ["Nina", "Busy! Hey, do you want to hang out on Friday?"],
      ["Felicia", "I'd love to. But didn't we call off the last plan because of rain?"],
      ["Nina", "True! Let's come up with a plan B this time. Maybe a board game café?"],
      ["Felicia", "Perfect. And I still have to pay you back for the coffee last time!"]
    ],
    corrections: [
      ["Let's hang out together us.", "Let's hang out.", "hang out already means together."],
      ["I met by chance my teacher.", "I ran into my teacher.", "run into = meet by chance."],
      ["We canceled off the party.", "We called off the party.", "call off = cancel."],
      ["He came up an idea.", "He came up with an idea.", "come up with."],
      ["I will give back you the money.", "I'll pay you back.", "pay someone back."]
    ],
    phrases: [["hang out", "spend free time together"], ["catch up", "talk about what's new"], ["run into", "meet by chance"], ["call off", "cancel"], ["put off", "postpone"], ["come up with", "think of an idea"], ["pay back", "return money"], ["keep in touch", "stay in contact"]],
    discuss: ["Where do you like to hang out with friends?", "Who did you last run into by chance?", "What's something you keep putting off?", "How do you keep in touch with friends in China?"],
    exercises: [
      { t: "mc", q: "I ___ into my teacher at the supermarket!", o: ["ran", "came", "got"], ex: "run into = meet by chance." },
      { t: "mc", q: "Let's ___ out this weekend!", o: ["hang", "call", "pay"], ex: "hang out = spend time together." },
      { t: "mc", q: "It's raining, so they called ___ the picnic.", o: ["off", "out", "up"], ex: "call off = cancel." },
      { t: "mc", q: "We haven't talked for ages. Let's catch ___!", o: ["up", "on", "out"], ex: "catch up = talk about what's new." },
      { t: "mc", q: "She came up ___ a great idea.", o: ["with", "to", "—"], ex: "come up with." },
      { t: "mc", q: "Can I pay you ___ tomorrow?", o: ["back", "off", "out"], ex: "pay back = return money." },
      { t: "mc", q: "All my practice finally paid ___!", o: ["off", "back", "up"], ex: "pay off = bring good results." },
      { t: "fill", q: "I keep putting ___ my homework.", a: ["off"], ex: "put off = postpone." },
      { t: "order", a: "Let's keep in touch!", ex: "A friendly goodbye." },
      { t: "mc", q: "He never shows ___ on time.", o: ["up", "off", "in"], ex: "show up = arrive." }
    ]
  },
  {
    id: "p-idioms", kind: "phrase", emoji: "🎭", title: "Idioms for small talk", color: "#ef476f", pic: "idioms",
    intro: "Colourful expressions that make your English sound alive.",
    lesson: [
      ["Easy & hard", "<b>a piece of cake</b> = very easy · <b>easier said than done</b> = harder than it sounds · <b>learn the ropes</b> = learn how things work"],
      ["Feelings", "<b>under the weather</b> = a bit sick · <b>on cloud nine</b> = extremely happy · <b>over the moon</b> = very happy · <b>at the end of my rope</b> = can't take any more"],
      ["Social", "<b>break the ice</b> = start a conversation · <b>hit it off</b> = like each other immediately · <b>keep in touch</b> · <b>it's on me</b> = I'll pay"],
      ["Money & time", "<b>cost an arm and a leg</b> = very expensive · <b>shop till you drop</b> · <b>in the red / in the black</b> = losing / making money · <b>call it a day</b> = stop working"],
      ["See you!", "<b>See you later / Take care / Catch you later / Talk soon</b>: all friendly goodbyes. 'See you later' doesn't promise you'll really meet later!"]
    ],
    dialogue: [
      ["Paul", "So how did you and Lena meet?"],
      ["Felicia", "At a language café. I was nervous, but she told a joke to break the ice."],
      ["Paul", "And you hit it off right away?"],
      ["Felicia", "Totally! Now we go shopping together. Last time we shopped till we dropped."],
      ["Paul", "Haha. Was it expensive?"],
      ["Felicia", "The boots cost an arm and a leg, but I'm over the moon with them!"],
      ["Paul", "Well, the coffee is on me today."],
      ["Felicia", "Thanks! Let's call it a day after this, I'm a bit under the weather."]
    ],
    corrections: [
      ["The test was a cake.", "The test was a piece of cake.", "The whole idiom: a piece of cake."],
      ["I'm under the rain today (sick).", "I'm under the weather today.", "under the weather = a bit sick."],
      ["It cost an arm and two legs.", "It cost an arm and a leg.", "Idioms are fixed. Don't change them!"],
      ["Let's break the ice cream.", "Let's break the ice.", "break the ice = start a conversation."],
      ["I'm on cloud ten!", "I'm on cloud nine!", "Fixed number: nine."]
    ],
    phrases: [["a piece of cake", "very easy"], ["break the ice", "start a conversation"], ["hit it off", "like each other right away"], ["under the weather", "a bit sick"], ["on cloud nine", "extremely happy"], ["cost an arm and a leg", "very expensive"], ["call it a day", "stop for today"], ["It's on me.", "I'll pay."]],
    discuss: ["How do you break the ice with new people?", "What's something that was a piece of cake for you?", "When were you last on cloud nine?", "What costs an arm and a leg in Germany?"],
    exercises: [
      { t: "mc", q: "The test was so easy, a real ___.", o: ["piece of cake", "cake piece", "cup of tea"], ex: "a piece of cake = very easy." },
      { t: "mc", q: "I'm feeling a bit ___ today. I think I have a cold.", o: ["under the weather", "on cloud nine", "over the moon"], ex: "under the weather = a bit sick." },
      { t: "mc", q: "To start a conversation with strangers, you ___.", o: ["break the ice", "hit the road", "call it a day"], ex: "break the ice." },
      { t: "mc", q: "We met and ___ immediately. Now we're best friends.", o: ["hit it off", "broke it off", "called it off"], ex: "hit it off = like each other right away." },
      { t: "mc", q: "That bag cost ___!", o: ["an arm and a leg", "a leg and a foot", "a hand and an arm"], ex: "cost an arm and a leg = very expensive." },
      { t: "mc", q: "\"I got the job!\" She's ___.", o: ["over the moon", "under the weather", "in the red"], ex: "over the moon = very happy." },
      { t: "mc", q: "We've worked for 10 hours. Let's call it a ___.", o: ["day", "night", "time"], ex: "call it a day = stop for today." },
      { t: "mc", q: "\"Put your wallet away. It's ___ me.\"", o: ["on", "for", "by"], ex: "It's on me = I'll pay." },
      { t: "fill", q: "Speaking perfectly is easier said ___ done.", a: ["than"], ex: "easier said than done." }
    ]
  },
  {
    id: "p-speech", kind: "phrase", emoji: "🗣️", title: "Natural speech: sounds & linking", color: "#118ab2", pic: "speech",
    intro: "gonna, wanna, linking words together, and the -s / -ed endings. Listen and repeat!",
    lesson: [
      ["Reductions", "In fast speech: <b>going to → gonna</b>, <b>want to → wanna</b>, <b>got to → gotta</b>, <b>kind of → kinda</b>, <b>what do you → whaddya</b>. Understand them; write the full form in emails."],
      ["Linking", "Consonant + vowel join: <i>pick‿it‿up</i> sounds like 'pi-ki-tup'. <i>an‿apple</i>, <i>turn‿off</i>."],
      ["-s endings", "/s/ after p, t, k, f: <i>works, cats</i> · /z/ after other sounds: <i>plays, dogs</i> · /ɪz/ after s, z, sh, ch, x: <i>watches, buses</i>"],
      ["-ed endings", "/t/ after p, k, s, sh, ch, f: <i>walked</i> · /d/ after voiced sounds: <i>played</i> · /ɪd/ only after t / d: <i>wanted, needed</i>"],
      ["Tricky sounds", "<b>ship /ɪ/</b> vs <b>sheep /iː/</b>, <b>live</b> vs <b>leave</b>, <b>breath</b> (noun) vs <b>breathe</b> (verb), <b>dough</b> rhymes with <b>go</b>"]
    ],
    dialogue: [
      ["Jake", "Whaddya wanna do tonight?"],
      ["Felicia", "I dunno. I'm kinda tired. Maybe watch a movie?"],
      ["Jake", "Sounds good. I'm gonna make some popcorn."],
      ["Felicia", "Great! I gotta finish my homework first, though."],
      ["Jake", "No worries. Pick it up whenever you're ready."]
    ],
    corrections: [
      ["I wanna to go.", "I wanna go. / I want to go.", "wanna already includes 'to'."],
      ["I'm gonna to call you.", "I'm gonna call you.", "gonna = going to."],
      ["Dear Professor, I wanna ask…", "Dear Professor, I would like to ask…", "Reductions are for speaking, not formal emails."],
      ["wanted said /wɒntd/", "wanted /ˈwɒn.tɪd/", "After t → add /ɪd/."],
      ["I can't breath.", "I can't breathe.", "breathe /briːð/ is the verb."]
    ],
    phrases: [["gonna", "going to"], ["wanna", "want to"], ["gotta", "got to / have to"], ["kinda", "kind of"], ["dunno", "don't know"], ["whaddya", "what do you"], ["lemme", "let me"], ["gimme", "give me"]],
    discuss: ["Say three sentences with gonna about your weekend.", "Which English sounds are hardest for you?", "Do people in your language also shorten words when they speak fast?"],
    exercises: [
      { t: "mc", q: "\"I'm gonna call you\" means…", o: ["I'm going to call you", "I'm gone to call you", "I'm calling you now"], ex: "gonna = going to." },
      { t: "mc", q: "\"Whaddya wanna eat?\" =", o: ["What do you want to eat?", "What did you eat?", "What would you eat?"], ex: "whaddya = what do you, wanna = want to." },
      { t: "mc", q: "Which is wrong?", o: ["I wanna to go.", "I wanna go.", "I want to go."], ex: "wanna already includes 'to'." },
      { t: "mc", q: "How does 'watches' end?", o: ["/ɪz/", "/s/", "/z/"], ex: "After ch → /ɪz/ (an extra syllable)." },
      { t: "mc", q: "How does 'walked' end?", o: ["/t/", "/d/", "/ɪd/"], ex: "After k → /t/." },
      { t: "mc", q: "How does 'needed' end?", o: ["/ɪd/", "/t/", "/d/"], ex: "After d → /ɪd/." },
      { t: "mc", q: "In a formal email, write…", o: ["I would like to ask", "I wanna ask", "lemme ask"], ex: "Reductions are for speaking." },
      { t: "mc", q: "'Dough' rhymes with…", o: ["go", "cow", "tough"], ex: "dough /doʊ/." },
      { t: "fill", q: "gotta = got ___", a: ["to"], ex: "gotta = got to (have to)." }
    ]
  }
].map(l => Object.assign({ models: [] }, l));

TOPICS.forEach(t => { if (!t.kind) t.kind = "talk"; });
TOPICS.push(...LESSONS);
