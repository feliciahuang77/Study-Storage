// All content comes from Felicia's class correction notes.
// Extra discussion questions are adapted from esldiscussions.com.
// Exercise types: mc (multiple choice, first option is correct), fill (type the missing word), order (tap words into a sentence)

const TOPICS = [
  {
    id: "starters", emoji: "💬", title: "Small talk starters", color: "#ff6b6b",
    intro: "The questions you need every day: in class, at the bus stop, in the kitchen.",
    corrections: [
      ["How it is your day?", "How's your day going? / How's your day been?", "Question word + is/has + subject."],
      ["What you did at the weekend?", "What did you do at the weekend?", "Past questions need did + base verb."],
      ["Where do you from?", "Where are you from?", "'from' has no verb, so use be."],
      ["Have you did this?", "Have you done this yet?", "have + past participle (do – did – done)."],
      ["What you will do?", "What are you going to do?", "Plans: be going to + verb."]
    ],
    phrases: [
      ["你做过这个了吗？", "Have you done this yet? / Have you already done this?"],
      ["你从哪里来？", "Where are you from? (country) / Where have you just come from? (place)"],
      ["你要到哪去？", "Where are you going? / Where are you headed?"],
      ["你准备做什么？", "What are you going to do? / What are your plans?"],
      ["你做了什么？", "What did you do (at the weekend / yesterday)?"],
      ["你今天怎么样？", "How's your day going? / How's your day been?"],
      ["你要去上课吗？", "Are you going to class?"],
      ["要多久？", "How long does it take?"]
    ],
    models: [
      { q: "How's your day going?", a: "Pretty good, thanks! I had class this morning. Our class goes until 1 PM, so now I'm free. How about you?", zh: "还不错，谢谢！早上上课，课到下午一点，现在有空了。你呢？" },
      { q: "Where are you from?", a: "I'm from China, from the south. I moved to Germany recently, and now I live in Cottbus.", zh: "我来自中国南方，最近搬到德国，现在住在科特布斯。" }
    ],
    discuss: [
      "How's your week been so far?",
      "What did you do last weekend?",
      "What are you going to do after class?",
      "Have you done anything fun recently?",
      "How long have you lived here?",
      "What's the best thing about living in your city?",
      "Have you tried any new cafés or restaurants lately?",
      "Are you doing anything special this weekend?"
    ],
    exercises: [
      { t: "mc", q: "Translate: 你做过这个了吗？", o: ["Have you done this yet?", "Did you do this already yet?", "Have you did this?"], ex: "Present perfect: have + done. 'yet' goes at the end of questions." },
      { t: "mc", q: "Translate: 你从哪里来？", o: ["Where are you from?", "Where do you from?", "Where you are from?"], ex: "Where + are + you + from?" },
      { t: "mc", q: "Translate: 你要到哪去？", o: ["Where are you going?", "Where you go?", "Where do you going?"], ex: "Right now / plans → present continuous: are you going." },
      { t: "mc", q: "Translate: 你准备做什么？", o: ["What are you going to do?", "What you will do?", "What do you prepare do?"], ex: "Plans → be going to + verb." },
      { t: "mc", q: "Fix it: \"How it is your day?\"", o: ["How's your day going?", "How it is your day?", "How is going your day?"], ex: "Question word + verb + subject: How is your day going?" },
      { t: "order", a: "What did you do at the weekend?", ex: "What + did + you + base verb." },
      { t: "order", a: "Are you going to class?", ex: "Be-questions: put are before you." },
      { t: "fill", q: "___ you been here long?", a: ["have"], ex: "Have you been...? = present perfect (from the past until now)." },
      { t: "mc", q: "Someone asks: \"How long have you lived in Cottbus?\" Best answer:", o: ["For two weeks. / Since November.", "Two weeks ago.", "I live here since November."], ex: "How long have you...? → answer with for or since." },
      { t: "mc", q: "Ask about LAST weekend:", o: ["What did you do last weekend?", "What have you done last weekend?", "What you did last weekend?"], ex: "'last weekend' is finished time → past simple." },
      { t: "fill", q: "How long does it ___ to get to the station?", a: ["take"], ex: "How long does it take...? It takes about 10 minutes." }
    ]
  },
  {
    id: "moving", emoji: "✈️", title: "Moving to Germany", color: "#4d96ff",
    intro: "Introducing yourself, your flight, your trip and your new apartment.",
    corrections: [
      ["We live together since 2023.", "We've lived together since 2023.", "since + a point in time → present perfect."],
      ["...after I went to German.", "...after I went to Germany.", "Germany = the country. German = the language / the people."],
      ["I success to get apartment now.", "I managed to get an apartment. / I was able to get an apartment.", "'success' is a noun. You can also say: I succeeded in getting an apartment."],
      ["Electricity motorbike", "e-bike / e-motorbike", "Short and natural: an e-bike."],
      ["Let me tell you about a little myself.", "Let me tell you a little bit about myself.", "Fixed phrase: tell you a little bit about myself."],
      ["to fly straight", "to fly direct / to take a direct flight", "No stops = direct."],
      ["I came here for 2 weeks ago.", "I came here 2 weeks ago. / I've been here for 2 weeks.", "ago → past simple, never with 'for'. for → present perfect."],
      ["waiting time between flights", "a transit / a layover", "We had a four-hour transit in Istanbul."],
      ["to fly over Frankfurt", "to fly via Frankfurt / through Frankfurt", "'over' means high in the sky above it."],
      ["He gives me money to study in German.", "He gives me money to study in Germany.", "Country name: Germany."],
      ["The flight take about 18 hours.", "The flight took about 18 hours.", "Telling a story → past simple."],
      ["I adapt it really quick.", "I adapted really quickly.", "Verb → adverb: quickly."],
      ["I start to worried about...", "I started to worry about... / I started worrying about...", "to + base verb, or verb + -ing."]
    ],
    phrases: [
      ["fly – flew – flown", "I flew to Berlin. I've never flown business class."],
      ["How long does it take?", "It takes about 3 hours."],
      ["a direct flight", "There are no direct flights from Guangzhou to Berlin."],
      ["a transit / layover", "We had a four-hour layover in Istanbul."],
      ["jet lag", "I got over my jet lag really quickly."],
      ["to manage to do something", "I finally managed to find an apartment."]
    ],
    models: [
      { q: "How did you get to Germany?", a: "First we drove to Guangzhou airport, which took about three hours. The whole trip took about 18 hours, and we had a four-hour transit in Istanbul. I visited the pet relief area for my cat there.", zh: "先开车去广州机场，大概三小时。飞行大概18小时，在土耳其机场转机4小时，还去了宠物厕所给我的猫。" },
      { q: "Did you have jet lag?", a: "Not really. I adapted really quickly, but I was very tired after the long journey. After that I started to worry about renting an apartment in Cottbus. It wasn't easy, but I finally managed to get one!", zh: "倒时差很快，但长途旅行后很累。之后开始担心在科特布斯租房，不容易，但最后租到了。" },
      { q: "Tell me a little bit about yourself.", a: "Let me tell you a little bit about myself. I'm from China, and I came to Germany a little while ago. My partner and I have lived together since 2023, and we live in Cottbus now with our cat.", zh: "介绍一下自己" }
    ],
    discuss: [
      "What's the longest flight you've ever taken?",
      "Do you prefer direct flights or a stopover somewhere new?",
      "What was the hardest thing about moving to a new country?",
      "How long did it take you to get over jet lag?",
      "What surprised you most when you arrived?",
      "What's the best place you've ever been to?",
      "Is it better to travel or to arrive?",
      "What do you miss most about home?"
    ],
    exercises: [
      { t: "fill", q: "We ___ (live) together since 2023.", a: ["'ve lived", "have lived"], ex: "since 2023 → present perfect: have lived." },
      { t: "mc", q: "Choose the correct sentence:", o: ["I came here 2 weeks ago.", "I came here for 2 weeks ago.", "I've come here 2 weeks ago."], ex: "ago → past simple, and no 'for'." },
      { t: "fill", q: "I've been here ___ 2 weeks.", a: ["for"], ex: "for + a length of time." },
      { t: "mc", q: "We flew to Berlin ___ Frankfurt (we changed planes there).", o: ["via", "over", "by"], ex: "via / through = you stopped there." },
      { t: "mc", q: "fly – flew – ___", o: ["flown", "flied", "flewed"], ex: "Irregular: fly, flew, flown." },
      { t: "order", a: "How long does the flight take?", ex: "How long does it take? is a super useful question." },
      { t: "mc", q: "There are no stops. It's a ___ flight.", o: ["direct", "straight", "fast"], ex: "a direct flight / to fly direct." },
      { t: "fill", q: "It wasn't easy, but I finally ___ (manage) to get an apartment.", a: ["managed"], ex: "manage to + verb = succeed after trying." },
      { t: "mc", q: "I live in ___, but I don't speak ___ very well yet.", o: ["Germany / German", "German / Germany", "German / German"], ex: "Country: Germany. Language: German." },
      { t: "mc", q: "After the long journey I adapted really ___.", o: ["quickly", "quick", "quicker"], ex: "Describe a verb with an adverb: quickly." },
      { t: "order", a: "Let me tell you a little bit about myself.", ex: "A perfect way to start introducing yourself." },
      { t: "mc", q: "The flight ___ about 18 hours. (story about last month)", o: ["took", "take", "has taken"], ex: "Finished story → past simple." },
      { t: "mc", q: "We had a four-hour ___ in Istanbul.", o: ["layover", "waiting time", "stopping"], ex: "layover / transit = time between two flights." }
    ]
  },
  {
    id: "family", emoji: "👨‍👩‍👧", title: "Family & daily life", color: "#6bcb77",
    intro: "Family size, siblings, friends and everyday routines.",
    corrections: [
      ["They cannot have another children.", "They cannot have another child.", "another + singular noun."],
      ["to meet with someone every weeks", "to meet someone every week", "every + singular noun."],
      ["I tried to contact every friends.", "I tried to contact every friend.", "every + singular noun."],
      ["We are more common in many issues.", "We have a lot in common.", "Fixed phrase: have (a lot) in common."],
      ["We have 6 relatives in family.", "We are a family of 6. / There are 6 of us in my family.", "Natural ways to give family size."],
      ["She's in a 3-child family.", "She has two siblings.", "siblings = brothers and sisters."],
      ["We don't have many chance to lose money.", "We don't lose much cash.", "money / cash are uncountable → much."],
      ["All my money online.", "All my money is online.", "Don't forget the verb!"],
      ["I just bought the phone for few months.", "I'd just bought the phone a few months before.", "a few months before / ago."],
      ["I had visit the museum...", "I went to the museum...", "Simple story → past simple."],
      ["I get down in Leipzig.", "I get off in Leipzig.", "get on / get off a train or bus."],
      ["They drove me to school with their car.", "They drove me to school.", "'drove' already means by car."],
      ["Have you ever traveled Bali?", "Have you ever traveled to Bali?", "travel to a place."]
    ],
    phrases: [
      ["Do you have any brothers or sisters?", "Yes, I have one older brother. / No, I'm an only child."],
      ["How many people are there in your family?", "There are 4 of us."],
      ["Our class goes until 1 PM.", "= Our class finishes at 1 PM."],
      ["Are you going to class?", "Yeah, see you there!"],
      ["to get along with someone", "I get along really well with my sister."]
    ],
    models: [
      { q: "How big is your family?", a: "There are 4 of us in my family: my parents, my brother and me. We're really close, and I call my parents every week.", zh: "我家有四口人。" }
    ],
    discuss: [
      "Do you have any brothers or sisters?",
      "How often do you have big family get-togethers?",
      "Do you get on well with all of your family members?",
      "Do you prefer spending time with your family or friends?",
      "How important is your family to you?",
      "Is there a black sheep in your family?",
      "When do you need your family most?",
      "How far back do you know your family tree?"
    ],
    exercises: [
      { t: "mc", q: "There are 6 people in my family. We are ___", o: ["a family of 6", "6 relatives in family", "a 6-family"], ex: "We are a family of 6. / There are 6 of us." },
      { t: "fill", q: "I call my parents every ___ (week).", a: ["week"], ex: "every + singular." },
      { t: "mc", q: "You want to know about siblings. Ask:", o: ["Do you have any brothers or sisters?", "Do you have brothers and sisters any?", "Have you any brother or sister?"], ex: "Do you have any + plural noun?" },
      { t: "mc", q: "We like the same things. We have a lot ___.", o: ["in common", "common", "of common"], ex: "have something in common." },
      { t: "mc", q: "I always get ___ the train in Leipzig.", o: ["off", "down", "out"], ex: "get on / get off trains, buses and planes." },
      { t: "mc", q: "Yesterday I ___ to the museum.", o: ["went", "had visit", "have gone"], ex: "yesterday → past simple." },
      { t: "order", a: "Have you ever traveled to Bali?", ex: "Have you ever + past participle? → life experience." },
      { t: "mc", q: "All my money ___ online.", o: ["is", "are", "be"], ex: "money is uncountable → is." },
      { t: "fill", q: "They can't have another ___ (child / children).", a: ["child"], ex: "another + singular." },
      { t: "mc", q: "She has a brother and a sister. She has two ___.", o: ["siblings", "sibling", "relatives family"], ex: "siblings = brothers and sisters." },
      { t: "mc", q: "We don't lose ___ cash.", o: ["much", "many", "a few"], ex: "cash is uncountable → much." }
    ]
  },
  {
    id: "food", emoji: "🥟", title: "Food & cooking", color: "#ffa62b",
    intro: "Your favorite food, cooking at home and trying new things.",
    corrections: [
      ["Maybe Saft...", "Maybe juice...", "Saft is German. In English: juice."],
      ["to pick up mushrooms in the forest", "to pick mushrooms in the forest / to go mushroom picking", "'pick up' = lift something from the floor."]
    ],
    phrases: [
      ["picky eater", "I'm not a picky eater. (我不挑食)"],
      ["pressure cooker", "I put everything in the pressure cooker. (高压锅)"],
      ["extractor hood", "The extractor hood here isn't strong enough. (油烟机)"],
      ["fried dumplings / potstickers", "They're amazing dipped in vinegar. (煎饺)"],
      ["chive filling", "I'd recommend chive and corn fillings. (韭菜馅)"],
      ["It's a hassle.", "Cooking is a hassle. (很麻烦)"],
      ["It's not worth it.", "It takes so long, it's not worth it. (不值得)"],
      ["to stir-fry", "You have to wash, chop and stir-fry everything. (炒)"]
    ],
    models: [
      { q: "Do you drink coffee?", a: "Yes, I love drinking coffee in the morning because it gives me more energy for the whole day.", zh: "我喜欢在早上喝咖啡，因为可以让我一天更有精神，有活力。" },
      { q: "What's your favorite Chinese food?", a: "Dumplings, especially fried dumplings! They taste amazing dipped in a little vinegar. I'd really recommend chive or corn fillings.", zh: "最喜欢的中餐是饺子，特别是煎饺，蘸点醋吃非常香，推荐韭菜和玉米馅的饺子。" },
      { q: "What's your favorite German food?", a: "Fries! With a little salt and pepper they're really tasty.", zh: "最喜欢的德国食物：薯条，加点盐和胡椒就很香。" },
      { q: "Do you like cooking?", a: "Not really, especially not Chinese food. It takes a lot of time because there are so many steps: you have to wash, chop and stir-fry everything. Also, the extractor hood here isn't strong enough, so it's not worth it. I usually make really quick dishes. I put all the ingredients in a pressure cooker and dinner is ready in about fifteen minutes. It's super convenient. I think most people don't love cooking because it's a hassle. I only cook when I'm with friends, so we can share food with different flavors.", zh: "不喜欢做中餐，因为做饭花费很多时间……我通常用高压锅，十几分钟就能吃上饭。只有跟朋友一起的时候会做饭。" },
      { q: "Are you a picky eater?", a: "No, I'm not picky at all. I love trying food from different countries with different flavors. Even if it doesn't taste good, it's still an interesting experience.", zh: "我不太挑食，我喜欢品尝不同国家，不同口味的食物，即使不好吃也很有趣。" },
      { q: "What's your favorite dish?", a: "Curry! It's really healthy, and you can cook lots of different ingredients in it and add loads of vegetables. It's delicious and really easy to make.", zh: "最喜欢的是curry，因为非常健康，可以加入大量蔬菜，制作非常简单。" }
    ],
    discuss: [
      "What's your favorite breakfast, lunch and dinner?",
      "Are you fussy or particular about the food you eat?",
      "Have your favorite kinds of food changed over the years?",
      "What national dishes from your country would you recommend to the world?",
      "What kinds of international cuisine do you like?",
      "Do you think your country's food is the best?",
      "Can you go without food for a whole day?",
      "What's the strangest food you've ever tried?"
    ],
    exercises: [
      { t: "mc", q: "I'm not a ___ eater. I'll try anything!", o: ["picky", "picking", "pick"], ex: "picky eater = 挑食的人." },
      { t: "fill", q: "Last autumn we went mushroom ___ in the forest.", a: ["picking"], ex: "go mushroom picking / pick mushrooms." },
      { t: "mc", q: "Fried dumplings taste amazing ___ in vinegar.", o: ["dipped", "dip", "dipping to"], ex: "dipped in = 蘸." },
      { t: "mc", q: "Chinese food takes so long to cook. It's not ___ it.", o: ["worth", "worthy", "value"], ex: "It's (not) worth it." },
      { t: "mc", q: "I put everything in the ___ cooker and dinner is ready in 15 minutes.", o: ["pressure", "press", "power"], ex: "pressure cooker = 高压锅." },
      { t: "order", a: "What's your favorite food?", ex: "A classic small talk opener." },
      { t: "mc", q: "Ask about cooking habits:", o: ["How often do you cook?", "How often you cook?", "How much often do you cook?"], ex: "How often + do + you + verb?" },
      { t: "fill", q: "Coffee gives me more ___ in the morning. (noun from 'energetic')", a: ["energy"], ex: "energy (noun), energetic (adjective)." },
      { t: "mc", q: "In English, 'Saft' is ___.", o: ["juice", "soft drink", "sauce"], ex: "Careful with German words sneaking in!" },
      { t: "mc", q: "Have you ever ___ German food?", o: ["tried", "try", "tryed"], ex: "have + past participle: tried." },
      { t: "mc", q: "Cooking is such a ___. (很麻烦)", o: ["hassle", "trouble work", "problem thing"], ex: "It's a hassle = it's annoying and takes effort." }
    ]
  },
  {
    id: "music", emoji: "🎵", title: "Music", color: "#c77dff",
    intro: "Music taste, instruments and concerts.",
    corrections: [
      ["I can't breath.", "I can't breathe.", "breath = noun, breathe = verb."],
      ["I can recall me...", "I can recall that...", "recall + something / recall that..."],
      ["It's not a repetitive from his other music?", "It's not the same as his other music, is it?", "the same as + question tag."],
      ["If you interested to music...", "If you're interested in music...", "be interested in."],
      ["I prefer to R&B.", "I prefer R&B. / I prefer listening to R&B.", "prefer + noun / prefer + -ing."]
    ],
    phrases: [
      ["I prefer X to Y.", "I prefer R&B to rock."],
      ["to be into something", "I'm really into K-pop at the moment."],
      ["a total beginner", "I'm a total beginner at piano."],
      ["What have you been listening to lately?", "Lately I've been listening to a lot of jazz."]
    ],
    models: [
      { q: "Do you play an instrument?", a: "Not really. I learned a little piano when I was a kid, maybe a few lessons over a few months, so I'm a total beginner.", zh: "小时候学过一点钢琴，可能几个月几节课，是很入门的水平。" }
    ],
    discuss: [
      "What kind of music do you like?",
      "How have your musical tastes changed since you were a kid?",
      "What music can change the way you feel?",
      "What's the best time and place to listen to music?",
      "What new music have you listened to recently?",
      "What artists would you like to see at a music festival?",
      "What do you think of the music your parents listen to?",
      "What would life be like without music?"
    ],
    exercises: [
      { t: "fill", q: "If you're interested ___ music, you should come to the festival.", a: ["in"], ex: "be interested in." },
      { t: "mc", q: "I prefer ___.", o: ["R&B", "to R&B", "for R&B"], ex: "prefer + noun, no 'to'." },
      { t: "mc", q: "It's not the same as his other music, ___?", o: ["is it", "isn't it", "does it"], ex: "Negative sentence → positive tag: is it?" },
      { t: "mc", q: "The room was so crowded I couldn't ___.", o: ["breathe", "breath", "breaths"], ex: "Verb: breathe /briːð/." },
      { t: "order", a: "What kind of music do you like?", ex: "What kind of + noun + do you like?" },
      { t: "mc", q: "I ___ a little piano when I was a kid.", o: ["learned", "have learned", "learn"], ex: "when I was a kid = finished time → past simple." },
      { t: "fill", q: "___ you ever been to a concert?", a: ["have"], ex: "Have you ever been...? = life experience." },
      { t: "mc", q: "Ask about recent music:", o: ["What have you been listening to lately?", "What did you listening lately?", "What you listen lately?"], ex: "lately → present perfect (continuous)." },
      { t: "mc", q: "I can ___ my first concert really clearly.", o: ["recall", "recall me", "recall to"], ex: "recall + something (no 'me')." }
    ]
  },
  {
    id: "sports", emoji: "⚽", title: "Sports", color: "#00c2a8",
    intro: "Watching sports, doing exercise and agreeing or disagreeing.",
    corrections: [
      ["I used to watch the Formula 1.", "I used to watch F1.", "No 'the' with F1."],
      ["Small cars (卡丁车)", "go-karts", "We went go-karting near Cottbus."],
      ["I was on these carts near Cottbus.", "I drove these go-karts near Cottbus.", "drive a go-kart."],
      ["It's wasting time.", "It's a waste of time. / It wastes my time.", "a waste of time."],
      ["Wrestling is good than UFC.", "Wrestling is better than UFC.", "good → better → the best."],
      ["...if we're enjoying winter sports", "...if we enjoy winter sports", "Likes and habits → present simple."],
      ["It was not so my favorite club.", "It wasn't really my favorite club.", "not really = 不太."],
      ["They are easy to find a job.", "It was easy for them to find jobs.", "It is easy for someone to do something."],
      ["I agree to you.", "I agree with you.", "agree with a person."],
      ["Egoistic", "egotistical / selfish", "selfish is the most common word."],
      ["You can search your interest group.", "You can find people who have the same interests / common interests.", "common interests."]
    ],
    phrases: [
      ["sport vs exercise", "Football is a sport. Going to the gym is exercise."],
      ["a medal", "She won a gold medal."],
      ["I used to...", "I used to watch F1 every weekend."],
      ["I agree with you. / I'm not so sure.", "Polite ways to agree and disagree."]
    ],
    models: [
      { q: "Do you like sports?", a: "I used to watch F1, but not anymore. Recently I drove go-karts near Cottbus, which was really fun! I'm not really into watching sports on TV, though.", zh: "以前看F1，最近在科特布斯附近玩了卡丁车。" }
    ],
    discuss: [
      "Do you do any sports or exercise?",
      "What sports are popular in your country?",
      "Have you ever been to a big sports event?",
      "What sport would you like to try?",
      "Is watching sport a waste of time?",
      "Do you prefer team sports or individual sports?",
      "Who's the most famous athlete from your country?",
      "Have you ever won a medal or a prize?"
    ],
    exercises: [
      { t: "mc", q: "I ___ watch F1, but I don't anymore.", o: ["used to", "use to", "was used"], ex: "used to = 以前常常." },
      { t: "mc", q: "I agree ___ you.", o: ["with", "to", "on"], ex: "agree with someone." },
      { t: "mc", q: "Wrestling is ___ than UFC.", o: ["better", "gooder", "more good"], ex: "good → better → best." },
      { t: "fill", q: "Scrolling TikTok all day is a ___ of time.", a: ["waste"], ex: "a waste of time." },
      { t: "mc", q: "卡丁车 in English is ___.", o: ["go-karts", "small cars", "mini racing"], ex: "go-karts / go-karting." },
      { t: "mc", q: "It was easy for them ___ jobs.", o: ["to find", "finding", "find"], ex: "It's easy for + person + to + verb." },
      { t: "mc", q: "Going for a jog is ___.", o: ["exercise", "a sport", "a medal"], ex: "Exercise = physical activity. A sport has rules / competitions." },
      { t: "order", a: "Do you do any sports?", ex: "do sports / do exercise." },
      { t: "mc", q: "He only thinks about himself. He's so ___.", o: ["selfish", "egoistic", "egoism"], ex: "selfish / egotistical." },
      { t: "mc", q: "You can find people who have ___.", o: ["common interests", "commons interests", "interest commons"], ex: "common interests = 共同爱好." },
      { t: "mc", q: "It wasn't ___ my favorite club.", o: ["really", "so", "very much"], ex: "not really = 不太." }
    ]
  },
  {
    id: "sleep", emoji: "😴", title: "Sleep & dreams", color: "#5e60ce",
    intro: "Sleeping habits, sleep problems and strange dreams.",
    corrections: [
      ["I like sleep very well.", "I like to sleep. / I really like sleeping.", "like + to verb / -ing."],
      ["How much hours do you sleep?", "How many hours do you sleep?", "hours are countable → many."],
      ["I don't have that much problems.", "I don't have that many problems.", "problems are countable → many."],
      ["I have a problem go to sleep.", "I have trouble falling asleep. / I have difficulty getting to sleep.", "fall asleep = 入睡."],
      ["...to watch a documentation", "...to watch a documentary", "documentary = 纪录片."],
      ["I couldn't good sleep.", "I couldn't sleep well.", "verb + well."],
      ["...so less conversation", "...so little conversation", "conversation here is uncountable → little."],
      ["I forgot what I dreaming.", "I forgot what I was dreaming. / I forgot my dream.", "was + -ing."],
      ["He can't sleep everywhere.", "He can't sleep anywhere.", "Negative → anywhere."],
      ["...to be in colors", "...to be in color", "dream in color."],
      ["She talk about her dreams.", "She talked about her dreams.", "Past → talked."],
      ["You couldn't able to open...", "You couldn't open... / You weren't able to open...", "couldn't OR wasn't able to, not both."]
    ],
    phrases: [
      ["a lucid dream", "a dream where you know you're dreaming (清醒梦)"],
      ["a nightmare", "a bad, scary dream"],
      ["a light / heavy sleeper", "I'm a light sleeper. Any noise wakes me up."],
      ["fall asleep / stay up late", "I usually fall asleep around midnight."]
    ],
    models: [
      { q: "Do you sleep well?", a: "Usually yes. I really like sleeping! But sometimes I have trouble falling asleep if I drink coffee too late.", zh: "我很喜欢睡觉，但如果咖啡喝太晚有时会难以入睡。" }
    ],
    discuss: [
      "Do you always get enough sleep?",
      "Have you ever had any problems sleeping?",
      "Can you sleep anywhere?",
      "Are you a heavy or light sleeper?",
      "What do you do when you can't sleep?",
      "Do you remember your dreams?",
      "Do you dream in color or in English?",
      "Have you ever had a lucid dream?",
      "Where's the strangest place you've ever slept?",
      "Do you believe dreams have a special meaning?"
    ],
    exercises: [
      { t: "mc", q: "How ___ hours do you sleep?", o: ["many", "much", "long"], ex: "Countable (hours) → many." },
      { t: "fill", q: "I have difficulty falling ___.", a: ["asleep"], ex: "fall asleep = 入睡." },
      { t: "mc", q: "I forgot what I ___.", o: ["was dreaming", "dreaming", "am dream"], ex: "Past continuous: was dreaming." },
      { t: "mc", q: "He can't sleep ___. He needs his own bed.", o: ["anywhere", "everywhere", "somewhere"], ex: "Negative sentence → anywhere." },
      { t: "mc", q: "I couldn't sleep ___ last night.", o: ["well", "good", "goodly"], ex: "sleep well (adverb)." },
      { t: "mc", q: "Last night I watched a ___ about whales.", o: ["documentary", "documentation", "document"], ex: "documentary = 纪录片." },
      { t: "mc", q: "Do you dream in ___?", o: ["color", "colors", "the colors"], ex: "in color (singular, no 'the')." },
      { t: "mc", q: "There was so ___ conversation at dinner.", o: ["little", "less", "few"], ex: "Uncountable → little." },
      { t: "mc", q: "I don't have that ___ problems.", o: ["many", "much", "lot"], ex: "Countable → many." },
      { t: "fill", q: "Yesterday she ___ (talk) about her dreams.", a: ["talked"], ex: "yesterday → past simple." },
      { t: "order", a: "Do you remember your dreams?", ex: "Do + you + verb?" },
      { t: "mc", q: "A dream where you know you're dreaming is a ___ dream.", o: ["lucid", "clear", "light"], ex: "lucid dream = 清醒梦." },
      { t: "mc", q: "I ___ open the door. It was locked.", o: ["couldn't", "couldn't able to", "wasn't able"], ex: "couldn't + verb, or wasn't able to + verb." }
    ]
  },
  {
    id: "travel", emoji: "🗺️", title: "Travel & fear", color: "#ff7eb6",
    intro: "Where you like to go, and what scares you.",
    corrections: [
      ["I like to travel cities.", "I like to travel to cities. / I like traveling around cities.", "travel to / around a place."],
      ["I like history cities.", "I like historical cities.", "Adjective: historical."],
      ["I prefer to nature.", "I prefer nature.", "prefer + noun."],
      ["I like natures.", "I like nature.", "nature is uncountable."],
      ["It was very interesting travel.", "It was a very interesting trip.", "a trip = one journey. travel = the general activity."],
      ["Everybody of us likes to...", "All of us like to...", "all of us."],
      ["I like to travel to mountain places.", "I like to travel to the mountains / mountainous regions.", ""],
      ["Every women like...", "Every woman likes...", "every + singular noun + singular verb."],
      ["We have a big trouble with...", "We have a big problem with... / We have lots of trouble with...", "trouble is uncountable."],
      ["to see so big spiders", "to see such big spiders / spiders that are so big", "such + adjective + noun."],
      ["If you stand in a high place it's scared.", "...it's scary.", "scary = makes you afraid. scared = how you feel."],
      ["When I dream horror dreams", "When I have nightmares", "nightmare = 噩梦."],
      ["I don't afraid to travel to...", "I'm not afraid to travel to...", "afraid is an adjective → be."],
      ["I don't have any scared.", "I don't have any fears. / I'm not scared of anything.", ""]
    ],
    phrases: [
      ["claustrophobia", "fear of closed spaces"],
      ["fear of heights", "I'm scared of heights."],
      ["to be afraid of / scared of", "I'm afraid of spiders."],
      ["Where's the best place you've ever been?", "Probably Bali. It was amazing!"]
    ],
    models: [
      { q: "What kind of trips do you like?", a: "I prefer nature. I love traveling to the mountains, but I also enjoy historical cities. My last trip was really interesting!", zh: "" }
    ],
    discuss: [
      "What's the best place you've ever been to?",
      "Where do you want to travel before you die?",
      "What are the good and bad things about traveling?",
      "Would you like to travel non-stop for a few years?",
      "What is your biggest fear?",
      "What were you afraid of as a child?",
      "Do you have any phobias?",
      "Do you like putting yourself in scary situations?",
      "Is travel an education?"
    ],
    exercises: [
      { t: "mc", q: "I like to travel ___ cities.", o: ["to", "—", "at"], ex: "travel to a place." },
      { t: "mc", q: "I love ___ cities like Dresden.", o: ["historical", "history", "histories"], ex: "Adjective form: historical." },
      { t: "mc", q: "I prefer ___.", o: ["nature", "to nature", "natures"], ex: "prefer + noun. nature has no plural." },
      { t: "mc", q: "It was a very interesting ___.", o: ["trip", "travel", "travels"], ex: "a trip (countable)." },
      { t: "mc", q: "Standing in a high place is ___.", o: ["scary", "scared", "scare"], ex: "Things are scary. People are scared." },
      { t: "fill", q: "I'm not ___ of spiders. (害怕)", a: ["afraid", "scared"], ex: "be afraid of / be scared of." },
      { t: "mc", q: "Every woman ___ chocolate. (just an example!)", o: ["likes", "like", "liking"], ex: "every + singular + -s." },
      { t: "mc", q: "I've never seen ___ big spiders!", o: ["such", "so", "too"], ex: "such + adjective + plural noun." },
      { t: "mc", q: "Fear of closed spaces is ___.", o: ["claustrophobia", "acrophobia", "arachnophobia"], ex: "acrophobia = heights, arachnophobia = spiders." },
      { t: "mc", q: "Bad dreams are called ___.", o: ["nightmares", "horror dreams", "scared dreams"], ex: "I have nightmares." },
      { t: "order", a: "What are you afraid of?", ex: "Preposition at the end: afraid of." },
      { t: "mc", q: "___ of us like hiking.", o: ["All", "Everybody", "Every"], ex: "all of us." },
      { t: "mc", q: "I ___ afraid to travel alone.", o: ["'m not", "don't", "not"], ex: "be + afraid." }
    ]
  },
  {
    id: "gossip", emoji: "🃏", title: "Gossip & games", color: "#f9c80e",
    intro: "Chatting about people, card games and board games.",
    corrections: [
      ["to make / do gossip", "to gossip", "gossip is the verb."],
      ["...because the absent of the people", "...because people aren't there", "Keep it simple!"],
      ["That is absolute negative.", "That is absolutely negative.", "adverb + adjective."],
      ["There were lots of gossips.", "There was a lot of gossip.", "gossip is uncountable."],
      ["Information from another people", "Information about other people", "another + singular, other + plural."],
      ["We don't really interested in...", "We aren't really interested in...", "be interested in."],
      ["Boarding game", "board game", "boarding = getting on a plane!"],
      ["We daily play card games.", "We play card games every day.", "Time phrases go at the end."],
      ["I have downloaded it 10 days before.", "I downloaded it 10 days ago.", "ago → past simple."],
      ["I playing it when I was child.", "I used to play it when I was a child.", "used to + verb, a child."]
    ],
    phrases: [
      ["to gossip with friends", "We gossip while playing cards."],
      ["juicy gossip", "Ooh, that's some juicy gossip!"],
      ["Whose turn is it?", "It's your turn!"],
      ["I used to play it when I was a child.", "Habits in the past."]
    ],
    models: [
      { q: "Do you play any games?", a: "Yes! I love playing card games with my friends. We gossip a lot while we play. I also downloaded a new game about 10 days ago, and I'm a bit addicted!", zh: "" }
    ],
    discuss: [
      "Are you a gossip?",
      "How quickly does gossip spread in your school or workplace?",
      "Are you interested in celebrity gossip?",
      "Why do people like gossip?",
      "What's the difference between gossip and a rumour?",
      "What games did you use to play as a child?",
      "Do you prefer board games, card games or video games?",
      "Have you downloaded any new games recently?"
    ],
    exercises: [
      { t: "mc", q: "We love to ___ while playing cards.", o: ["gossip", "make gossip", "do gossip"], ex: "gossip is a verb." },
      { t: "mc", q: "There ___ a lot of gossip.", o: ["was", "were", "are many"], ex: "gossip is uncountable → was." },
      { t: "mc", q: "I downloaded it 10 days ___.", o: ["ago", "before", "since"], ex: "ago → past simple." },
      { t: "mc", q: "I ___ play it when I was a child.", o: ["used to", "playing", "have played"], ex: "used to + verb = past habit." },
      { t: "mc", q: "We play card games ___.", o: ["every day", "daily play", "everyday play"], ex: "every day goes at the end." },
      { t: "fill", q: "That is ___ (absolute) negative.", a: ["absolutely"], ex: "adverb before an adjective." },
      { t: "mc", q: "We're not really interested ___ celebrity gossip.", o: ["in", "to", "on"], ex: "interested in." },
      { t: "mc", q: "Monopoly is a ___.", o: ["board game", "boarding game", "boardgaming"], ex: "board game = 桌游." },
      { t: "order", a: "Have you ever played this game?", ex: "Have you ever + past participle?" },
      { t: "mc", q: "I don't like information about ___ people.", o: ["other", "another", "others"], ex: "other + plural, another + singular." }
    ]
  },
  {
    id: "movies", emoji: "🎬", title: "Movies & series", color: "#ff5d8f",
    intro: "Films, series, cinema trips and your hidden talents.",
    corrections: [
      ["How do you feel this movie?", "How do you feel about this movie?", "feel about something."],
      ["...both of his movie", "...both of his movies", "both → plural."],
      ["I like whole series of Avengers.", "I like the whole Avengers series.", "the whole + noun."],
      ["When's the last time you've been to a cinema?", "When's the last time you went to the cinema?", "When...? → past simple."],
      ["We talk a lot about movies.", "We talked a lot about movies.", "Past → talked."],
      ["Every people in this world has a skill.", "Every person in this world has a skill.", "every + singular."],
      ["Sometimes when I alone...", "Sometimes when I'm alone, I sing.", "Don't forget be."],
      ["I can good dance.", "I can dance well. / I'm a good dancer.", "verb + well / good + noun."],
      ["I've been to Thailand in July.", "I was in Thailand in July.", "in July = finished time → past simple."],
      ["...to take help for a skill", "...to get help developing a skill", ""]
    ],
    phrases: [
      ["What's the best movie you've ever seen?", "Probably Spirited Away."],
      ["to binge-watch", "I binge-watched the whole series in a weekend."],
      ["to recommend", "Can you recommend a good series?"],
      ["How do you feel about...?", "I loved it! / It wasn't really my thing."]
    ],
    models: [
      { q: "What are you watching at the moment?", a: "I'm watching a series on Netflix. I've already watched three seasons! I like the whole Avengers series too. What about you?", zh: "" }
    ],
    discuss: [
      "What's the best movie you've ever seen?",
      "Do you prefer watching movies at the cinema or at home?",
      "What movie genre do you like best?",
      "When's the last time you went to the cinema?",
      "What series are you watching at the moment?",
      "Which movie would you like to live in?",
      "Who do you like watching movies with best?",
      "If you could make a movie, what would it be about?"
    ],
    exercises: [
      { t: "mc", q: "How do you feel ___ this movie?", o: ["about", "—", "for"], ex: "feel about something." },
      { t: "mc", q: "When's the last time you ___ to the cinema?", o: ["went", "'ve been", "go"], ex: "When...? → past simple." },
      { t: "mc", q: "I ___ in Thailand in July.", o: ["was", "'ve been", "have been"], ex: "in July = finished time → past simple." },
      { t: "fill", q: "Every ___ (people) has a skill.", a: ["person"], ex: "every + singular." },
      { t: "mc", q: "Sometimes when ___ alone, I sing.", o: ["I'm", "I", "me"], ex: "be + alone." },
      { t: "mc", q: "I can dance ___.", o: ["well", "good", "goodly"], ex: "verb + well." },
      { t: "mc", q: "I like both of his ___.", o: ["movies", "movie", "movie's"], ex: "both → plural." },
      { t: "mc", q: "I like ___ whole Avengers series.", o: ["the", "a", "—"], ex: "the whole + noun." },
      { t: "order", a: "What's the best movie you've ever seen?", ex: "superlative + present perfect + ever." },
      { t: "mc", q: "I ___ that movie three times. (life experience, no time given)", o: ["'ve seen", "saw", "see"], ex: "No finished time → present perfect." }
    ]
  },
  {
    id: "astrology", emoji: "🔮", title: "Astrology", color: "#7b2cbf",
    intro: "Star signs, horoscopes and fortune telling.",
    corrections: [],
    phrases: [
      ["star sign / zodiac sign", "What's your star sign? I'm a Leo."],
      ["horoscope", "Do you ever read your horoscope?"],
      ["astrology vs astronomy", "astrology = 占星术, astronomy = 天文学"],
      ["to believe in something", "Do you believe in astrology?"]
    ],
    models: [],
    discuss: [
      "Do you believe in astrology?",
      "What's your star sign?",
      "Do you ever read your horoscope?",
      "Do you know all the signs of the zodiac in English?",
      "What's the difference between astrology and astronomy?",
      "Would you like to know your future?",
      "Do you believe in other fortune telling, like palm reading?",
      "Does your star sign match your personality?"
    ],
    exercises: [
      { t: "mc", q: "What's your ___ sign?", o: ["star", "stars", "zodiac's"], ex: "star sign / zodiac sign." },
      { t: "mc", q: "Do you ___ astrology?", o: ["believe in", "believe to", "trust on"], ex: "believe in something." },
      { t: "mc", q: "The science of stars and planets is ___.", o: ["astronomy", "astrology", "astrologics"], ex: "astronomy = science, astrology = horoscopes." },
      { t: "order", a: "Have you ever read your horoscope?", ex: "Have you ever + past participle?" },
      { t: "mc", q: "I ___ my horoscope this morning.", o: ["read", "have read", "reading"], ex: "this morning (finished) → past simple. read /red/." }
    ]
  },
  {
    id: "texting", emoji: "📱", title: "Texting abbreviations", color: "#2ec4b6",
    intro: "Short forms people use in WhatsApp and text messages, with what they mean in Chinese. Use them with friends, not in emails to teachers!",
    corrections: [
      ["omw to home", "omw home", "home has no 'to': on my way home."],
      ["Thx you!", "Thx! / Thank you!", "thx already means thanks, so don't add 'you'."],
      ["Tbh I'm agree.", "Tbh, I agree.", "agree is a verb: no 'am'."],
      ["Idk where is it.", "Idk where it is.", "After 'I don't know where…', use normal word order: it is."],
      ["Wanna to come?", "Wanna come?", "wanna = want to, so no extra 'to'."],
      ["Ttyl, I will text you tomorrow later.", "Ttyl, I'll text you tomorrow.", "ttyl already means 'talk to you later'."]
    ],
    phrases: [
      ["btw", "by the way · 顺便说一下"],
      ["lol", "laughing out loud · 哈哈，笑死"],
      ["idk", "I don't know · 我不知道"],
      ["tbh", "to be honest · 说实话"],
      ["omw", "on my way · 在路上了"],
      ["brb", "be right back · 马上回来"],
      ["asap", "as soon as possible · 尽快"],
      ["imo", "in my opinion · 我觉得"],
      ["np", "no problem · 没问题"],
      ["ty / thx", "thank you / thanks · 谢谢"],
      ["pls / plz", "please · 请"],
      ["ttyl", "talk to you later · 回头聊"],
      ["fyi", "for your information · 告诉你一下"],
      ["jk", "just kidding · 开玩笑的"],
      ["nvm", "never mind · 算了，没事"],
      ["ikr", "I know, right? · 就是说啊！"],
      ["omg", "oh my god · 天哪"],
      ["rn", "right now · 现在"],
      ["tmr / tmrw", "tomorrow · 明天"],
      ["u / ur / r", "you / your, you're / are · 你 / 你的 / 是"],
      ["gonna / wanna", "going to / want to · 要做 / 想要"],
      ["hbu / wbu", "how about you? / what about you? · 你呢？"],
      ["ofc", "of course · 当然"],
      ["smth / sb", "something / somebody · 某事 / 某人"]
    ],
    models: [
      { q: "hey, where r u? 😅", a: "omw! brb in 5 min, the bus is late 🙈", zh: "在路上了！5分钟就到，公交车晚点了" },
      { q: "wanna grab coffee tmr?", a: "ofc! idk when my class ends tho, I'll text u asap", zh: "当然！不过我不知道几点下课，我尽快发消息给你" },
      { q: "how was the party? 🎉", a: "tbh it was a bit boring lol. hbu, did u have fun?", zh: "说实话有点无聊哈哈。你呢，玩得开心吗？" }
    ],
    discuss: [
      "Which abbreviations do you use most when you text?",
      "Do you use emojis a lot? Which ones?",
      "Do you prefer texting or calling? Why?",
      "Are there texting abbreviations in Chinese, like 'yyds' or '666'?",
      "When is it NOT okay to use abbreviations?",
      "Have you ever misunderstood a text message?",
      "Do older people in your family text differently from you?",
      "How quickly do you usually reply to messages?"
    ],
    exercises: [
      { t: "mc", q: "What does 'btw' mean?", o: ["by the way", "back to work", "before the weekend"], ex: "btw = by the way (顺便说一下)." },
      { t: "mc", q: "What does 'idk' mean?", o: ["I don't know", "I did know", "I'd like"], ex: "idk = I don't know." },
      { t: "mc", q: "What does 'tbh' mean?", o: ["to be honest", "to be here", "thanks, bye, hi"], ex: "tbh = to be honest (说实话)." },
      { t: "mc", q: "Your friend asks 'where r u?' You're on the bus. Reply:", o: ["omw!", "brb!", "nvm!"], ex: "omw = on my way. brb = be right back, nvm = never mind." },
      { t: "mc", q: "You need to leave the chat for 2 minutes. Write:", o: ["brb", "ttyl", "fyi"], ex: "brb = be right back. ttyl is for a longer break." },
      { t: "mc", q: "What does 'imo' mean?", o: ["in my opinion", "I miss you", "it's my order"], ex: "imo = in my opinion (我觉得)." },
      { t: "mc", q: "Someone says 'thx!' The best short reply is:", o: ["np!", "jk!", "omg!"], ex: "np = no problem." },
      { t: "mc", q: "'Can u send it asap?' means:", o: ["as soon as possible", "after school, a person", "always say a please"], ex: "asap = as soon as possible (尽快)." },
      { t: "mc", q: "Which one fits an email to your teacher?", o: ["Thank you, see you tomorrow.", "thx, cu tmr", "ty, ttyl"], ex: "Abbreviations are for friends; write full words in emails." },
      { t: "fill", q: "lol = laughing out ___", a: ["loud"], ex: "lol = laughing out loud (哈哈)." },
      { t: "fill", q: "ttyl = talk to you ___", a: ["later"], ex: "ttyl = talk to you later (回头聊)." },
      { t: "fill", q: "jk = just ___", a: ["kidding", "joking"], ex: "jk = just kidding (开玩笑的)." },
      { t: "fill", q: "nvm = never ___", a: ["mind"], ex: "nvm = never mind (算了)." },
      { t: "fill", q: "fyi = for your ___", a: ["information"], ex: "fyi = for your information." },
      { t: "order", a: "By the way, are you coming to class tomorrow?", ex: "btw → By the way. Write it out in full in formal messages." },
      { t: "order", a: "I don't know where it is.", ex: "idk → I don't know. Then normal word order: where it is." }
    ]
  },
  {
    id: "holiday", emoji: "🏕️", title: "Dates & holidays", color: "#ff8c42",
    intro: "Weekend trips, bike tours, campfires, holiday food and meeting someone in person.",
    corrections: [
      ["We drive with the car in the near of another village.", "We drive to other villages nearby.", "'drive' already means by car. other + plural: other villages. nearby = in the area."],
      ["To depend of the school season", "It depends on the school season.", "depend on (not of)."],
      ["To make a bike tour", "to go on a bike tour / to go for a bike ride", "go on a tour / a trip."],
      ["To learn about the kitchen of another region", "to learn about the cuisine of another region", "kitchen = the room. cuisine (/kwɪˈziːn/) = a style of food."],
      ["We are come together at the fire.", "We gather around the fire. / We come together around the fire.", "No 'are' before a normal verb."],
      ["Everyone will return his hometown.", "Everyone will return to their hometown.", "return to a place. 'their' for everyone."],
      ["I was very impressed from the dishes.", "I was very impressed by / with the dishes.", "impressed by / with."],
      ["At this point he don't meet her in real.", "At this point he hadn't met her in person.", "Before another past moment → past perfect: hadn't met."],
      ["To meet in personal", "to meet in person", "in person = face to face (见面)."]
    ],
    phrases: [
      ["dough /doʊ/", "Rhymes with 'go'. We made the dough for the dumplings. (面团)"],
      ["cuisine /kwɪˈziːn/", "I love Sichuan cuisine. (菜系)"],
      ["to go on a bike tour", "We went on a bike tour around the lake."],
      ["to gather around the fire", "In the evening we gathered around the campfire."],
      ["It depends on...", "It depends on the weather / the season."],
      ["to meet in person", "We chatted online for a month before we met in person."],
      ["Where did you go on holiday?", "We went to the Spreewald for a long weekend."]
    ],
    models: [
      { q: "What did you do on your last holiday?", a: "We went on a bike tour and drove to some small villages nearby. In the evening we all gathered around the fire. I also learned a lot about the local cuisine, and I was really impressed by the dishes!", zh: "" },
      { q: "When do people travel in China?", a: "It depends on the season. During Chinese New Year, everyone returns to their hometown, so trains are super crowded.", zh: "看季节。春节的时候大家都回老家，火车特别挤。" },
      { q: "How did they meet?", a: "They chatted online for months. At that point he hadn't met her in person yet, so the first date was really exciting!", zh: "" }
    ],
    discuss: [
      "What's the best holiday you've ever had?",
      "Do you prefer holidays in nature or in a city?",
      "Have you ever been on a bike tour?",
      "What local food have you tried on holiday that impressed you?",
      "What do people in your country do during the biggest holiday of the year?",
      "What's a good idea for a first date?",
      "Have you ever met an online friend in person?",
      "Do you prefer planning every detail of a trip or just going?",
      "Have you ever sat around a campfire? What did you do?"
    ],
    exercises: [
      { t: "mc", q: "It depends ___ the school season.", o: ["on", "of", "from"], ex: "depend on." },
      { t: "mc", q: "Last summer we went ___ a bike tour.", o: ["on", "to make", "for make"], ex: "go on a bike tour." },
      { t: "mc", q: "I love learning about the ___ of other regions. (菜系)", o: ["cuisine", "kitchen", "cooking room"], ex: "cuisine /kwɪˈziːn/ = a style of food." },
      { t: "mc", q: "In the evening we ___ around the fire.", o: ["gathered", "are come together", "were gather"], ex: "gather around the fire." },
      { t: "fill", q: "During Chinese New Year, everyone returns ___ their hometown.", a: ["to"], ex: "return to a place." },
      { t: "mc", q: "I was very impressed ___ the dishes.", o: ["by", "from", "of"], ex: "impressed by / with." },
      { t: "mc", q: "At that point, he ___ her in person yet.", o: ["hadn't met", "don't meet", "didn't meeting"], ex: "Past perfect: before another moment in the past." },
      { t: "fill", q: "We chatted online before we met in ___.", a: ["person"], ex: "meet in person = 见面." },
      { t: "mc", q: "We drove to some ___ villages nearby.", o: ["other", "others", "another"], ex: "other + plural noun (no -s on other)." },
      { t: "mc", q: "'Dough' sounds like…", o: ["go", "tough", "cow"], ex: "dough /doʊ/ rhymes with go, so, no." },
      { t: "order", a: "Where did you go on holiday?", ex: "Where + did + you + go?" },
      { t: "order", a: "Have you ever met an online friend in person?", ex: "Have you ever + past participle?" },
      { t: "mc", q: "Everyone will return to ___ hometown.", o: ["their", "his", "theirs"], ex: "Use 'their' after everyone / someone." }
    ]

  }
];

const CHEATSHEET = [
  {
    title: "⏰ Present perfect vs past simple", color: "#4d96ff",
    html: `<div class="two">
      <div><h4>Present perfect<br><small>have / has + past participle</small></h4>
      <ul><li><b>Life experience</b>: Have you <b>ever</b> been to Bali? I've <b>never</b> flown business class.</li>
      <li><b>From the past until now</b> with <b>since / for</b>: We've lived together <b>since</b> 2023. I've been here <b>for</b> 2 weeks.</li>
      <li><b>just / already / yet / lately</b>: Have you done this <b>yet</b>?</li></ul></div>
      <div><h4>Past simple<br><small>verb + -ed / irregular</small></h4>
      <ul><li><b>Finished time</b>: <b>ago, yesterday, last week, in July, when I was a child</b></li>
      <li>I came here 2 weeks <b>ago</b>. I <b>was</b> in Thailand in July.</li>
      <li><b>When</b>...? → When did you arrive? When's the last time you <b>went</b> to the cinema?</li>
      <li>Telling a story: The flight <b>took</b> 18 hours.</li></ul></div></div>
      <p class="rule">🚦 Golden rule: if you say <b>when</b> (a finished time), use past simple. Never <s>have + ago</s> and never <s>for ... ago</s>.</p>`
  },
  {
    title: "❓ Question patterns for small talk", color: "#ff6b6b",
    html: `<ul>
      <li><b>Do/Does + subject + verb?</b> Do you have any brothers or sisters?</li>
      <li><b>Did + subject + verb?</b> What did you do at the weekend?</li>
      <li><b>Be + subject?</b> Where are you from? Are you going to class?</li>
      <li><b>Have you ever + V3?</b> Have you ever tried German food?</li>
      <li><b>How long have you...?</b> How long have you lived here? → For 2 weeks. / Since May.</li>
      <li><b>How long does it take?</b> → It takes about 3 hours.</li>
      <li><b>How many</b> + countable (hours, people) / <b>How much</b> + uncountable (money, time)</li>
      <li><b>Question words + is + subject + -ing:</b> How's your day going?</li>
      <li><b>Question tags:</b> It's not the same, <b>is it</b>? It's cold today, <b>isn't it</b>?</li>
      <li><b>Bounce it back:</b> What about you? / How about you? / And you?</li></ul>`
  },
  {
    title: "1️⃣ every / another + singular", color: "#6bcb77",
    html: `<ul><li>every <b>week</b> (not weeks), every <b>friend</b>, every <b>person</b></li>
      <li>Every woman <b>likes</b>... (singular verb!)</li>
      <li>another <b>child</b> / other <b>people</b></li>
      <li>both of his <b>movies</b> → both = plural</li>
      <li>all of us (not <s>everybody of us</s>)</li></ul>`
  },
  {
    title: "🧮 Many, much, little", color: "#ffa62b",
    html: `<div class="two"><div><h4>Countable → many / few</h4><ul><li>How many hours?</li><li>that many problems</li><li>a few months ago</li></ul></div>
      <div><h4>Uncountable → much / little</h4><ul><li>much cash, much money</li><li>so little conversation</li><li>a lot of gossip (no -s!)</li><li>nature, trouble, information</li></ul></div></div>`
  },
  {
    title: "🔗 Word + preposition pairs", color: "#c77dff",
    html: `<div class="chips">
      <span>travel <b>to</b></span><span>interested <b>in</b></span><span>agree <b>with</b></span><span>afraid <b>of</b></span><span>scared <b>of</b></span>
      <span>feel <b>about</b></span><span>get <b>on/off</b> a train</span><span>fly <b>via</b></span><span>have a lot <b>in</b> common</span>
      <span>believe <b>in</b></span><span>prefer X <b>to</b> Y</span><span>prefer + noun (no to)</span><span>easy <b>for</b> sb <b>to</b> do</span>
      <span>a waste <b>of</b> time</span><span>a family <b>of</b> 6</span>
      <span>depend <b>on</b></span><span>impressed <b>by / with</b></span><span>meet <b>in</b> person</span><span>return <b>to</b> a place</span><span>go <b>on</b> a bike tour</span><span>gather <b>around</b> the fire</span></div>`
  },
  {
    title: "🧩 Tricky word forms", color: "#00c2a8",
    html: `<table><tr><th>❌</th><th>✅</th></tr>
      <tr><td>German (country)</td><td>Germany</td></tr>
      <tr><td>it's scared</td><td>it's scary (I'm scared)</td></tr>
      <tr><td>history cities</td><td>historical cities</td></tr>
      <tr><td>I can't breath</td><td>I can't breathe</td></tr>
      <tr><td>a documentation</td><td>a documentary</td></tr>
      <tr><td>boarding game</td><td>board game</td></tr>
      <tr><td>good than</td><td>better than</td></tr>
      <tr><td>sleep good / dance good</td><td>sleep well / dance well</td></tr>
      <tr><td>adapt quick</td><td>adapt quickly</td></tr>
      <tr><td>absolute negative</td><td>absolutely negative</td></tr>
      <tr><td>an interesting travel</td><td>an interesting trip</td></tr></table>`
  },
  {
    title: "⏪ Past perfect (had + V3)", color: "#ff8c42",
    html: `<p>Use it for something that happened (or didn't happen) <b>before another moment in the past</b>.</p>
      <ul><li>At that point he <b>hadn't met</b> her in person.</li><li>When I arrived, the class <b>had</b> already <b>started</b>.</li>
      <li>I'<b>d</b> just <b>bought</b> the phone a few months before.</li></ul>`
  },
  {
    title: "🔁 used to", color: "#5e60ce",
    html: `<p>Past habits that are finished: <b>used to + verb</b></p>
      <ul><li>I <b>used to</b> watch F1.</li><li>I <b>used to</b> play it when I was a child.</li><li>Question: <b>Did you use to</b> play an instrument?</li></ul>`
  },
  {
    title: "🗣️ Keep the conversation going", color: "#ff7eb6",
    html: `<div class="chips">
      <span>Really? How come?</span><span>That sounds fun!</span><span>Oh no, that's a shame.</span><span>Same here!</span>
      <span>Me neither.</span><span>What about you?</span><span>I know what you mean.</span><span>No way!</span>
      <span>How was it?</span><span>Tell me more!</span><span>It was nice chatting with you.</span><span>See you in class!</span></div>`
  },
  {
    title: "📱 Texting abbreviations", color: "#2ec4b6",
    html: `<table><tr><th>Short</th><th>Meaning</th><th>中文</th></tr>
      <tr><td>btw</td><td>by the way</td><td>顺便说一下</td></tr>
      <tr><td>lol</td><td>laughing out loud</td><td>哈哈</td></tr>
      <tr><td>idk</td><td>I don't know</td><td>我不知道</td></tr>
      <tr><td>tbh</td><td>to be honest</td><td>说实话</td></tr>
      <tr><td>omw</td><td>on my way</td><td>在路上了</td></tr>
      <tr><td>brb</td><td>be right back</td><td>马上回来</td></tr>
      <tr><td>asap</td><td>as soon as possible</td><td>尽快</td></tr>
      <tr><td>imo</td><td>in my opinion</td><td>我觉得</td></tr>
      <tr><td>np</td><td>no problem</td><td>没问题</td></tr>
      <tr><td>ty / thx</td><td>thank you / thanks</td><td>谢谢</td></tr>
      <tr><td>ttyl</td><td>talk to you later</td><td>回头聊</td></tr>
      <tr><td>fyi</td><td>for your information</td><td>告诉你一下</td></tr>
      <tr><td>jk</td><td>just kidding</td><td>开玩笑的</td></tr>
      <tr><td>nvm</td><td>never mind</td><td>算了</td></tr>
      <tr><td>ikr</td><td>I know, right?</td><td>就是说啊</td></tr>
      <tr><td>rn / tmr</td><td>right now / tomorrow</td><td>现在 / 明天</td></tr>
      <tr><td>u / r / ur</td><td>you / are / your, you're</td><td>你 / 是 / 你的</td></tr>
      <tr><td>hbu</td><td>how about you?</td><td>你呢？</td></tr></table>
      <p>✋ Only with friends. In emails to teachers or offices, write full words.</p>`
  }
];
