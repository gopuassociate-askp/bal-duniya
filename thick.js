// Depth: enough of everything for a month and more. Loads after month-more.js.
const rows=s=>s.trim().split('\n').map(l=>l.split('|'));
// one-line stories: emoji|hi title|en title, then four lines of  picture~hindi~english
rows(`
🐶|पिल्ले की घंटी|The puppy’s bell|🐶🔔~पिल्ले को एक छोटी घंटी मिली।~A puppy found a little bell.|🏃~वह दौड़ता तो टन-टन होती।~It rang when he ran.|🙀~रात में बिल्ली पास आई तो उसने घंटी बजाई।~At night a cat came near and he rang it.|🏠🤗~सब जाग गए। घंटी काम की निकली!~Everyone woke. The bell was useful!
🐝|मधुमक्खी का घर|The bee’s home|🐝🌸~एक मधुमक्खी फूल-फूल घूमती थी।~A bee went from flower to flower.|🍯~वह थोड़ा-थोड़ा रस लाती।~She brought a little nectar each time.|🐝🐝~सहेलियाँ भी साथ आ गईं।~Her friends joined her.|🍯🎉~छत्ता शहद से भर गया। थोड़ा-थोड़ा बहुत होता है!~The hive filled. Little by little adds up!
🐢|धीमा डाकिया|The slow postman|🐢✉️~कछुआ जंगल का डाकिया था।~A turtle was the forest postman.|🌧️~बारिश में भी वह चिट्ठी ढँककर चला।~In rain he still covered the letter.|🐰📬~खरगोश को दादी की चिट्ठी मिली।~The rabbit got grandma’s letter.|🥕😊~उसने कछुए को गाजर खिलाई। भरोसा बड़ी चीज़ है!~He gave the turtle a carrot. Being trusted matters!
🐘|छोटा हाथी और आईना|The little elephant and the mirror|🐘🪞~हाथी ने पहली बार आईना देखा।~An elephant saw a mirror for the first time.|😠~उसे लगा कोई और घूर रहा है।~He thought someone was glaring.|😊~वह मुस्कुराया तो सामने वाला भी मुस्कुराया।~He smiled, and the other smiled.|🤝~जैसा करोगे, वैसा पाओगे!~What you give comes back!
🌻|सूरजमुखी और बादल|The sunflower and the cloud|🌻☀️~सूरजमुखी दिन भर सूरज को देखती थी।~A sunflower watched the sun all day.|☁️~एक दिन बादल ने सूरज छिपा लिया।~One day a cloud hid the sun.|💧~बादल ने प्यासी मिट्टी पर पानी बरसाया।~The cloud rained on the dry soil.|🌻😊~सूरजमुखी बोली, धन्यवाद बादल भैया!~The sunflower said, thank you, cloud!
🐠|मछली की दौड़|The fish race|🐠🏁~तालाब में मछलियों की दौड़ हुई।~The fish held a race.|🌿~नन्ही मछली घास में फँसी सहेली को देख रुक गई।~A tiny fish stopped for a friend stuck in weeds.|🤝~उसने उसे छुड़ाया।~She set her free.|🏅~सबसे बड़ा इनाम उसी को मिला।~She got the biggest prize of all.
🧺|दादी की टोकरी|Grandma’s basket|👵🧺~दादी आम की टोकरी लाईं।~Grandma brought a basket of mangoes.|🥭🔢~रीना ने गिने, पूरे बारह।~Reena counted twelve.|👧👦~उसने सबको दो-दो बाँटे।~She gave two to each.|😋~छह लोग खुश, और टोकरी खाली!~Six happy people and an empty basket!
🦊|लोमड़ी और अंगूर|The fox and the grapes|🦊🍇~लोमड़ी ने ऊँचे अंगूर देखे।~A fox saw grapes hanging high.|🤸~वह कूदी, पर पहुँच न सकी।~She jumped but could not reach.|🪜~इस बार उसने पत्थर लगाकर सीढ़ी बनाई।~This time she made steps of stones.|🍇😋~अंगूर मीठे निकले। तरीका बदलो!~The grapes were sweet. Try another way!
🕷️|मकड़ी का जाला|The spider’s web|🕷️~मकड़ी ने जाला बुनना शुरू किया।~A spider began her web.|💨~हवा ने उसे तोड़ दिया।~The wind broke it.|🔁~उसने फिर बुना, और फिर।~She wove it again, and again.|🕸️✨~सुबह जाला ओस से चमक उठा!~In the morning it shone with dew!
🐧|पेंगुइन की गरमाहट|Warm penguins|🐧❄️~बर्फ़ पर नन्हे पेंगुइन को ठंड लगी।~A baby penguin felt cold on the ice.|🐧🐧🐧~सब पेंगुइन पास-पास खड़े हो गए।~All the penguins stood close.|🔁~बाहर वाले बारी-बारी अंदर आए।~They took turns in the middle.|🔥🤗~सबको गरमाहट मिली। बारी बाँटो!~Everyone got warm. Take turns!
🚦|लाल बत्ती|The red light|👧👨~पिंकी पापा के साथ सड़क पर थी।~Pinki was out with her papa.|🔴✋~लाल बत्ती पर गाड़ियाँ रुकीं।~The cars stopped at red.|🚶🦓~दोनों ने ज़ेब्रा लाइन से सड़क पार की।~They crossed on the zebra lines.|👏~पुलिस अंकल ने शाबाश कहा।~The police uncle said well done.
🦷|चमकते दाँत|Shining teeth|🍬😬~गोलू ने बहुत मिठाई खाई और ब्रश नहीं किया।~Golu ate many sweets and did not brush.|🦷😢~दाँत ने कहा, मुझे दर्द हो रहा है।~His tooth said, I hurt.|🪥~अब गोलू रोज़ दो बार ब्रश करता है।~Now Golu brushes twice a day.|😁✨~दाँत मोती जैसे चमक गए!~His teeth shine like pearls!
🌳|पेड़ का तोहफ़ा|The tree’s gift|🌳👧~आम का पेड़ मीरा का दोस्त था।~A mango tree was Meera’s friend.|🥭🌬️~वह उसे फल और छाँव देता।~It gave her fruit and shade.|💧~गर्मी में पेड़ मुरझाने लगा।~In summer the tree drooped.|🪣🌳~मीरा ने रोज़ पानी दिया। दोस्ती दोनों तरफ़ से!~Meera watered it daily. Friends help both ways!
🐔|मुर्ग़ा और सुबह|The rooster and the morning|🐓🌅~मुर्ग़े को लगता था वही सूरज उगाता है।~A rooster thought he made the sun rise.|😴~एक दिन वह सोता रह गया।~One day he overslept.|☀️~सूरज फिर भी निकल आया।~The sun rose anyway.|😅~मुर्ग़ा हँसा, मेरा काम तो जगाना है!~He laughed, my job is waking people!
🎒|खोई पेंसिल|The lost pencil|✏️❓~आशु की पेंसिल खो गई।~Ashu lost his pencil.|🔍🛏️~उसने पलंग के नीचे और बस्ते में ढूँढा।~He looked under the bed and in his bag.|👂✏️~पेंसिल तो कान के पीछे थी!~It was behind his ear!
🐮|गौरी गाय|Gauri the cow|🐄~गौरी गाय खेत के पास रहती थी।~Gauri the cow lived near a field.|🐦~एक चिड़िया उसकी पीठ पर बैठती।~A bird sat on her back.|🪰~वह गौरी को सताने वाले कीड़े खा लेती।~It ate the insects that bothered her.|🤝~गौरी सवारी देती, चिड़िया सफ़ाई करती!~Gauri gave rides, the bird cleaned!
🪁|कटी पतंग|The runaway kite|🪁💨~सोनू की पतंग कटकर उड़ गई।~Sonu’s kite broke loose.|🌳~वह नीम के पेड़ पर अटक गई।~It stuck in a neem tree.|🐒~बंदर उसे देखकर झूलने लगा।~A monkey swung about with it.|🍌🪁~सोनू ने केला दिया, बंदर ने पतंग!~Sonu gave a banana, the monkey gave the kite!
🚂|छोटी रेल|The little train|🚂~एक छोटी रेल पहाड़ चढ़ रही थी।~A little train was climbing a hill.|😓~डिब्बे भारी थे।~The coaches were heavy.|🗣️~वह कहती रही, मैं कर सकती हूँ, मैं कर सकती हूँ।~She kept saying, I can, I can.|⛰️🎉~और वह चोटी पर पहुँच गई!~And she reached the top!
🐇|बाँटा हुआ गाजर|One carrot, two friends|🐇🥕~दो खरगोशों को एक गाजर मिली।~Two rabbits found one carrot.|😾~दोनों खींचने लगे।~Both started pulling.|✂️~बूढ़े कछुए ने कहा, एक काटे, दूसरा पहले चुने।~An old turtle said, one cuts, the other picks.|🥕🥕😊~झगड़ा खत्म, दोनों खुश!~No more fight, both happy!
🌟|तारा और जुगनू|The star and the firefly|✨~जुगनू सोचता था उसकी रोशनी बहुत छोटी है।~A firefly thought his light was too small.|🌑👧~अँधेरे में एक बच्ची रास्ता भूल गई।~A girl lost her way in the dark.|🪰💡~जुगनू आगे-आगे चमकता गया।~The firefly glowed ahead of her.|🏠~वह घर पहुँच गई। छोटी रोशनी भी बहुत है!~She got home. A small light is plenty!`).forEach(([e,h,n,...p])=>TALES.push({e,t:[h,n],p:p.map(x=>x.split('~'))}));
// riddles made from facts: [answer, wrong, wrong, Hindi, English]
const FACTS=(table,q)=>{const t=rows(table);t.forEach((r,i)=>BD_FUN.riddles.push([r[0],t[(i+3)%t.length][0],t[(i+7)%t.length][0],...q(r)]))};
// what am I
rows(`
🍎|🍌|🥕|मैं लाल और गोल फल हूँ।|I am a round red fruit.
🍌|🍇|🍉|मैं पीला और लंबा हूँ, छीलकर खाते हो।|I am long and yellow, you peel me.
🍉|🍋|🍓|मैं बाहर हरा, अंदर लाल हूँ।|I am green outside, red inside.
🥕|🧅|🥔|मैं नारंगी हूँ और ज़मीन में उगता हूँ।|I am orange and grow underground.
🧅|🍅|🌽|मुझे काटो तो आँसू आते हैं।|Cut me and you cry.
🌽|🥒|🍆|मेरे ढेर सारे पीले दाने हैं।|I have lots of yellow grains.
🥥|🍑|🥝|मैं बाहर कड़ा हूँ, अंदर पानी है।|I am hard outside with water inside.
🍋|🍒|🍐|मैं पीला और खट्टा हूँ।|I am yellow and sour.
🐘|🐄|🐪|मेरी लंबी सूँड है।|I have a long trunk.
🦒|🐎|🐐|मेरी गर्दन सबसे लंबी है।|I have the longest neck.
🐪|🐘|🐕|मैं रेगिस्तान का जहाज़ हूँ।|I am the ship of the desert.
🦓|🐅|🐄|मेरे शरीर पर काली-सफ़ेद धारियाँ हैं।|I wear black and white stripes.
🐅|🦓|🐈|मैं भारत का राष्ट्रीय पशु हूँ।|I am India’s national animal.
🦚|🦜|🕊️|मैं भारत का राष्ट्रीय पक्षी हूँ।|I am India’s national bird.
🦜|🦉|🐧|मैं हरा हूँ और बातें दोहराता हूँ।|I am green and repeat your words.
🦉|🐓|🦆|मैं रात में जागता हूँ।|I stay awake at night.
🐓|🦢|🦅|मैं सुबह सबको जगाता हूँ।|I wake everyone in the morning.
🐜|🐌|🐞|मैं छोटी हूँ पर कतार में चलती हूँ।|I am tiny and walk in a line.
🐌|🐛|🐢|मैं अपना घर पीठ पर लेकर चलती हूँ और चिपचिपी लकीर छोड़ती हूँ।|I carry my home and leave a shiny trail.
🕷️|🐝|🦋|मेरे आठ पैर हैं।|I have eight legs.
🦋|🐞|🐝|पहले मैं इल्ली थी, अब रंगीन पंख हैं।|I was a caterpillar, now I have bright wings.
🐝|🦟|🪰|मैं शहद बनाती हूँ।|I make honey.
🐙|🦀|🐟|मेरी आठ भुजाएँ हैं और मैं समुद्र में रहता हूँ।|I have eight arms and live in the sea.
🐋|🐬|🦈|मैं समुद्र का सबसे बड़ा जीव हूँ।|I am the biggest creature in the sea.
🐊|🦎|🐸|मेरे बड़े जबड़े और खुरदरी खाल है।|I have huge jaws and rough skin.
🦘|🐇|🐒|मेरे पेट पर थैली है।|I have a pouch on my tummy.
🐼|🐻|🐨|मैं काला-सफ़ेद हूँ और बाँस खाता हूँ।|I am black and white and eat bamboo.
☂️|🧢|🧣|बारिश में मुझे खोलते हो।|You open me in the rain.
⏰|📱|🔔|मैं सुबह ट्रिन-ट्रिन करके जगाती हूँ।|I ring to wake you.
🪞|🖼️|🪟|मुझमें देखो तो तुम ही दिखते हो।|Look into me and you see yourself.
✏️|🖍️|📏|मुझसे लिखते हो और रबड़ से मिटाते हो।|You write with me and can rub it out.
✂️|🔪|📎|मेरी दो धारें हैं, कागज़ काटती हूँ।|I have two blades and cut paper.
🔑|🔒|🔨|मैं ताला खोलती हूँ।|I open locks.
🪜|🪑|🛏️|मुझ पर चढ़कर ऊपर जाते हो।|You climb me to go up.
🕯️|💡|🔦|मैं रोती हूँ तो पिघलती हूँ और रोशनी देती हूँ।|I melt as I give light.
🧊|💧|🔥|मैं ठंडा हूँ और धूप में पानी बन जाता हूँ।|I am cold and turn to water in the sun.
☁️|🌈|⭐|मैं आसमान में तैरता हूँ और पानी बरसाता हूँ।|I float in the sky and bring rain.
🌈|🌙|☀️|बारिश के बाद मैं सात रंगों में आता हूँ।|I come with seven colours after rain.
🌙|⭐|🪐|मैं रात में चमकता हूँ और घटता-बढ़ता हूँ।|I shine at night and change shape.
✈️|🚂|🚢|मैं आसमान में उड़कर लोगों को ले जाता हूँ।|I carry people through the sky.
🚢|🚌|🚁|मैं पानी पर चलता हूँ।|I travel on water.
🚂|🚗|🚲|मैं पटरी पर छुक-छुक चलती हूँ।|I chug along on rails.
🚒|🚓|🚜|मैं आग बुझाने आती हूँ।|I come to put out fires.
🚑|🚕|🛺|मैं बीमार को अस्पताल ले जाती हूँ।|I take sick people to hospital.
🚜|🏎️|🚚|मैं खेत जोतता हूँ।|I plough the fields.
🚲|🛵|🛴|मेरे दो पहिये हैं और पैडल से चलती हूँ।|I have two wheels and pedals.`).forEach(r=>BD_FUN.riddles.push(r));
// homes and babies
FACTS(`
🐦|घोंसले|a nest
🐝|छत्ते|a hive
🐎|अस्तबल|a stable
🐕|कुत्ताघर|a kennel
🐄|गौशाला|a cowshed
🐟|पानी|water
🦁|माँद|a den
🕷️|जाले|a web
🐇|बिल|a burrow
🐒|पेड़|a tree
🐔|दड़बे|a coop
🐪|रेगिस्तान|the desert`,r=>[`${r[1]} में कौन रहता है?`,`Who lives in ${r[2]}?`]);
FACTS(`
🐄|बछड़ा|a calf
🐕|पिल्ला|a puppy
🐈|बिलौटा|a kitten
🐐|मेमना|a kid
🐎|बछेड़ा|a foal
🐔|चूज़ा|a chick
🦁|शावक|a cub
🐸|टैडपोल|a tadpole
🦋|इल्ली|a caterpillar
🦌|छौना|a fawn`,r=>[`${r[1]} किसका बच्चा है?`,`Whose baby is ${r[2]}?`]);
FACTS(`
👩‍⚕️|बीमार का इलाज करता है|treats the sick
👩‍🏫|स्कूल में पढ़ाता है|teaches at school
👨‍🚒|आग बुझाता है|puts out fires
👮|चोर पकड़ता है|catches thieves
👨‍🌾|अनाज उगाता है|grows our food
👨‍🍳|खाना पकाता है|cooks food
👨‍✈️|हवाई जहाज़ उड़ाता है|flies aeroplanes
👨‍🚀|अंतरिक्ष में जाता है|goes into space
👨‍🎨|तस्वीर बनाता है|paints pictures
👷|घर बनाता है|builds houses
👨‍⚖️|अदालत में फ़ैसला सुनाता है|gives decisions in court
👨‍🔧|गाड़ी ठीक करता है|repairs cars`,r=>[`कौन ${r[1]}?`,`Who ${r[2]}?`]);
// opposites: the word is the answer
[['बड़ा','छोटा','big','small'],['ऊपर','नीचे','up','down'],['गरम','ठंडा','hot','cold'],['दिन','रात','day','night'],['अंदर','बाहर','inside','outside'],['आगे','पीछे','front','back'],['तेज़','धीमा','fast','slow'],['भारी','हल्का','heavy','light'],['खुला','बंद','open','closed'],['लंबा','नाटा','tall','short'],['नया','पुराना','new','old'],['साफ़','गंदा','clean','dirty'],['गीला','सूखा','wet','dry'],['मीठा','कड़वा','sweet','bitter'],['हँसना','रोना','laugh','cry'],['सोना','जागना','sleep','wake'],['भरा','खाली','full','empty'],['पास','दूर','near','far'],['मोटा','पतला','fat','thin'],['सच','झूठ','truth','lie'],['आना','जाना','come','go'],['लेना','देना','take','give'],['कठिन','आसान','hard','easy'],['ज़्यादा','कम','more','less']].forEach((r,i,a)=>{const o=a[(i+5)%a.length],p=a[(i+11)%a.length];
 BD_FUN.riddles.push([r[1],r[0],o[1],`“${r[0]}” का उल्टा क्या है?`,`In Hindi, what is the opposite of “${r[2]}”?`],[r[0],r[1],p[0],`“${r[1]}” का उल्टा क्या है?`,`In Hindi, what is the opposite of “${r[3]}”?`])});
// more number riddles
for(let a=2;a<=18;a++)for(let b=1;b<a&&b<=9;b++)N_(a-b,`${a} में से ${b} निकालें तो कितने बचे?`,`What is ${a} take away ${b}?`);
for(let n=10;n<=90;n+=10){N_(n+10,`${n} के बाद दस और गिनो तो?`,`Count ten more after ${n}.`)}
for(let n=1;n<=20;n++)N_(n*2,`${n} का दुगना कितना?`,`What is double ${n}?`);
// tasks from lists
const add=(k,list,f)=>rows(list).forEach(r=>{const [e,hi,en,need]=f(r);TASKS[k].push([e,hi,en,0,need||'n'])});
add('draw',`🐘|हाथी|an elephant
🐈|बिल्ली|a cat
🐕|कुत्ता|a dog
🐟|मछली|a fish
🦋|तितली|a butterfly
🐢|कछुआ|a tortoise
🦚|मोर|a peacock
🐄|गाय|a cow
🦁|शेर|a lion
🐇|खरगोश|a rabbit
🌻|सूरजमुखी|a sunflower
🌳|पेड़|a tree
🏠|घर|a house
🚗|गाड़ी|a car
🚂|रेलगाड़ी|a train
✈️|हवाई जहाज़|an aeroplane
🚀|रॉकेट|a rocket
⛵|नाव|a boat
🌙|चाँद|the moon
☀️|सूरज|the sun
🥭|आम|a mango
🍎|सेब|an apple
🎈|गुब्बारे|balloons
🪁|पतंग|a kite
☂️|छाता|an umbrella
⚽|गेंद|a ball
👑|मुकुट|a crown
🐝|मधुमक्खी|a bee
🐸|मेंढक|a frog
🦒|जिराफ़|a giraffe`,([e,h,n])=>[e,`${h} का चित्र बनाओ`,`Draw ${n}`,'p']);
add('move',`🐘|हाथी|an elephant
🐇|खरगोश|a rabbit
🐸|मेंढक|a frog
🦁|शेर|a lion
🐧|पेंगुइन|a penguin
🐈|बिल्ली|a cat
🐎|घोड़े|a horse
🦘|कंगारू|a kangaroo
🐢|कछुए|a tortoise
🦅|चील|an eagle
🐒|बंदर|a monkey
🦋|तितली|a butterfly
🤖|रोबोट|a robot
🐪|ऊँट|a camel
🦒|जिराफ़|a giraffe`,([e,h,n])=>[e,`${h} की तरह चलकर दिखाओ`,`Move like ${n}`]);
add('story',`👩‍⚕️|डॉक्टर|a doctor
👩‍🏫|टीचर|a teacher
👮|पुलिस|a police officer
👨‍🍳|रसोइया|a cook
👨‍✈️|पायलट|a pilot
👨‍🌾|किसान|a farmer
👨‍🚒|फ़ायरमैन|a firefighter
🛒|दुकानदार|a shopkeeper
📮|डाकिया|a postman
🚌|बस कंडक्टर|a bus conductor
💇|नाई|a barber
👨‍🚀|अंतरिक्ष यात्री|an astronaut
👷|मिस्त्री|a builder
👨‍⚖️|जज|a judge
🧵|दर्ज़ी|a tailor`,([e,h,n])=>[e,`${h} बनकर दिखाओ`,`Pretend to be ${n}`]);
add('know',`🅰️|क|क
🅱️|म|म
🔤|प|प
🔤|अ|अ
🔤|स|स
🔤|ग|ग
🔤|त|त
🔤|ब|ब
🔤|न|न
🔤|र|र
🔤|च|च
🔤|द|द`,([e,h])=>[e,`“${h}” से शुरू होने वाली तीन चीज़ें बताओ`,`Name three Hindi words starting with “${h}”`]);
add('know',`🟢|हरी|green
🟡|पीली|yellow
⚪|सफ़ेद|white
⚫|काली|black
🟤|भूरी|brown
🩷|गुलाबी|pink
🟠|नारंगी|orange
🟣|बैंगनी|purple`,([e,h,n])=>[e,`घर में तीन ${h} चीज़ें ढूँढो`,`Find three ${n} things at home`]);
add('story',`🌧️|बारिश|the rain
🌙|चाँद|the moon
🏫|अपने स्कूल|your school
🎂|जन्मदिन|a birthday
🌳|किसी पेड़|a tree
🐕|किसी पिल्ले|a puppy
🚂|रेल यात्रा|a train journey
🌊|समुद्र|the sea
🎪|मेले|a fair
🪁|पतंग|a kite
🥭|आम|mangoes
🤖|रोबोट|a robot`,([e,h,n])=>[e,`${h} पर एक छोटी कहानी सुनाओ`,`Tell a little story about ${n}`]);
// pattern pages to colour
for(let k=0;k<150;k++){const petals=5+k%6,rings=2+((k/6|0)%3),pair=k/18|0,s=pair%4,s2=(s+1+(pair/4|0))%4,d=[],P=(r,a)=>`${(300+r*Math.cos(a)).toFixed(1)} ${(330+r*Math.sin(a)).toFixed(1)}`;
 for(let j=rings;j>0;j--){const R=270*j/rings,step=2*Math.PI/petals,off=j%2?0:step/2,style=j%2?s:s2;for(let i=0;i<petals;i++){const a=i*step+off,b=a+step,m=a+step/2;d.push(style===0?`M300 330L${P(R*.7,a)}Q${P(R*1.25,m)} ${P(R*.7,b)}Z`:style===1?`M300 330L${P(R*.6,a)}L${P(R,m)}L${P(R*.6,b)}Z`:style===2?C_(+(300+R*.66*Math.cos(m)).toFixed(1),+(330+R*.66*Math.sin(m)).toFixed(1),+(R*.34).toFixed(1)):`M300 330Q${P(R*1.15,a)} ${P(R,m)}Q${P(R*1.15,b)} 300 330Z`)}d.push(C_(300,330,+(R*.3).toFixed(1)))}
 if(k%2)d.push(C_(40,40,28),C_(560,40,28),C_(40,620,28),C_(560,620,28));
 PAGES.push([['❄️','🌼','✴️','🏵️'][s],`नमूना ${45+k}`,`Pattern ${45+k}`,d])}
{const got=new Set();for(const k in TASKS)TASKS[k].splice(0,Infinity,...TASKS[k].filter(x=>!got.has(x[2])&&got.add(x[2])))}
