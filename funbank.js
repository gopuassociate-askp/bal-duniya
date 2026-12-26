// Bal Duniya — Rich offline content bank (Hindi + English)
// Zero external calls, works completely offline, no-repeat friendly.

window.BD_FUN = {
  // 30 voice riddles: [answerEmoji, wrongEmoji1, wrongEmoji2, hindiText, englishText]
  riddles: [
    ['🍌','🐘','🚗','मैं पीला हूँ और बंदर मुझे बहुत पसंद करते हैं। मैं कौन हूँ?','I am yellow and monkeys love to eat me. Who am I?'],
    ['🐘','🐦','🐟','मेरी लंबी सूँड़ है और बड़े-बड़े कान हैं। मैं कौन हूँ?','I have a long trunk and very big ears. Who am I?'],
    ['🌙','☀️','🎈','मैं रात को चमकता हूँ और कभी गोल तो कभी आधा होता हूँ।','I shine at night and change shape from round to half.'],
    ['☀️','🍦','🐸','मैं सुबह निकलता हूँ और सबको रोशनी और गर्मी देता हूँ।','I rise in the morning and give light and warmth.'],
    ['🐸','🐱','🦆','मैं हरा हूँ, पानी में तैरता हूँ और टर्र-टर्र बोलता हूँ।','I am green, swim in water, and say ribbit.'],
    ['🦁','🐰','🐢','मुझे जंगल का राजा कहते हैं और मेरी दहाड़ बहुत तेज़ है।','I am called the king of the jungle and I roar loudly.'],
    ['🦚','🐦‍⬛','🐕','मैं भारत का राष्ट्रीय पक्षी हूँ और बारिश में नाचता हूँ।','I am India’s national bird and I dance in the rain.'],
    ['⏰','📺','🛋️','मैं टिक-टिक करता हूँ और तुम्हें समय बताता हूँ।','I go tick-tock and tell you the time.'],
    ['☂️','🎩','🥄','बारिश आने पर मैं तुम्हें भीगने से बचाता हूँ।','I open up in the rain to keep you dry.'],
    ['🦷','👀','👂','मैं सफ़ेद हूँ और खाना चबाने में मदद करता हूँ।','I am white and help you chew your food.'],
    ['🍎','🥒','🧀','मैं लाल और गोल हूँ, खाने में मीठा और सेहतमंद हूँ।','I am red, round, sweet, and healthy to eat.'],
    ['🐝','🦋','🐜','मैं फूलों का रस चूसती हूँ और मीठा शहद बनाती हूँ।','I visit flowers and make sweet honey.'],
    ['🚂','🚲','⛵','मैं लोहे की पटरी पर छुक-छुक करके चलती हूँ।','I run on iron tracks and go chuk-chuk.'],
    ['🐢','🐆','🦅','मेरी पीठ पर मेरा घर है और मैं बहुत धीरे चलता हूँ।','I carry my house on my back and walk very slowly.'],
    ['🦉','🐓','🐧','मैं दिन में सोता हूँ और रात को जागता हूँ।','I sleep during the day and stay awake at night.'],
    ['🥕','🥔','🍅','मैं नारंगी और लंबी हूँ, और खरगोश मुझे खूब खाते हैं।','I am orange and crunchy, and rabbits love me.'],
    ['🦒','🐻','🐒','मेरी गर्दन दुनिया के सभी जानवरों से लंबी है।','I have the longest neck of all animals.'],
    ['🌈','☁️','⚡','बारिश के बाद आसमान में मैं सात रंगों में दिखता हूँ।','After rain, I shine in the sky with seven colours.'],
    ['📖','🔨','🍽️','मेरे पास पन्ने हैं और मुझमें मज़ेदार कहानियाँ छिपी हैं।','I have many pages filled with fun stories.'],
    ['🐄','🐐','🐑','मैं सबको पीने के लिए ताज़ा सफ़ेद दूध देती हूँ।','I give fresh white milk for everyone to drink.'],
    ['🐟','🐦','🐒','मैं पानी के बिना नहीं रह सकती और मेरे पैर नहीं होते।','I live only in water and cannot live on land.'],
    ['✈️','🚢','🚕','मैं पक्षी की तरह बादलों के ऊपर उड़ता हूँ।','I fly high above the clouds like a giant bird.'],
    ['🍦','🍲','🍞','मैं ठंडी, मीठी हूँ और गर्मी में जल्दी पिघल जाती हूँ।','I am cold and sweet, and melt quickly in the sun.'],
    ['🕷️','🐞','🐌','मैं अपने लिए बारीक जाला बुनती हूँ।','I spin a thin web to make my home.'],
    ['🐓','🦆','🦚','मैं सुबह-सुबह कुकड़ू-कूँ बोलकर सबको जगाता हूँ।','I wake everyone up in the morning with cock-a-doodle-doo.'],
    ['⭐','🍃','🪨','हम रात के आसमान में टिमटिमाते हैं और गिनना मुश्किल है।','We twinkle in the night sky and are too many to count.'],
    ['🔑','✂️','✏️','मुझसे घर का बंद ताला खुलता है।','I can unlock a closed door or lock.'],
    ['🍉','🍇','🍒','मैं बाहर से हरा और अंदर से लाल व रसीला हूँ।','I am green outside, red and juicy inside.'],
    ['🐫','🐧','🐬','मैं रेगिस्तान में रहता हूँ और बिना पानी के कई दिन चल सकता हूँ।','I live in the desert and can walk many days without water.'],
    ['✂️','📏','🖌️','मेरे दो हत्थे हैं और मैं कागज़ काटने के काम आती हूँ।','I have two handles and I cut paper neatly.']
  ],

  // 3-Card Story Builder pools (Creates 15 x 15 x 15 = 3,375 unique stories!)
  storyWho: [
    ['🐯','एक छोटा बाघ','a little tiger'],
    ['🐘','एक खुश हाथी','a happy elephant'],
    ['🤖','नीला रोबो','Blue Robo'],
    ['🐰','एक चालाक खरगोश','a clever rabbit'],
    ['🐒','एक नटखट बंदर','a playful monkey'],
    ['🦚','एक रंगीन मोर','a colourful peacock'],
    ['🐢','एक शांत कछुआ','a calm turtle'],
    ['👧','गुड़िया','Gudiya'],
    ['👦','मुन्ना','Munna'],
    ['🐼','एक गोलू पांडा','a chubby panda'],
    ['🐸','एक उछलता मेंढक','a jumping frog'],
    ['🦋','एक छोटी तितली','a tiny butterfly'],
    ['🐧','एक ठंडा पेंगुइन','a chilly penguin'],
    ['🦁','एक दयालु शेर','a kind lion'],
    ['🦆','एक गाती बत्तख','a singing duck']
  ],
  storyWhere: [
    ['🚂','एक ट्रेन में','on a train'],
    ['🌳','एक बड़े आम के पेड़ पर','in a big mango tree'],
    ['🚀','चाँद के ऊपर','on the moon'],
    ['🏖️','समुद्र के किनारे','at the beach'],
    ['🏰','एक जादुई महल में','in a magic castle'],
    ['🌧️','रिमझिम बारिश में','in the gentle rain'],
    ['🎪','एक मेले में','at a village fair'],
    ['🛶','एक छोटी नाव में','in a small boat'],
    ['🌸','फूलों के बगीचे में','in a flower garden'],
    ['🏔️','बर्फ़ीले पहाड़ों पर','on snowy mountains'],
    ['🏡','दादी के घर में','at Grandma’s house'],
    ['🌈','इंद्रधनुष के पुल पर','on a rainbow bridge'],
    ['🏫','स्कूल के खेल मैदान में','in the school playground'],
    ['🛒','एक सब्ज़ी मंडी में','at a lively market'],
    ['⛺','जंगल के तंबू में','in a jungle tent']
  ],
  storyWhat: [
    ['🥭','एक बड़ा आम खा रहा था','eating a giant mango'],
    ['🎈','उड़ता गुब्बारा पकड़ रहा था','catching a flying balloon'],
    ['🥁','ज़ोर से ढोल बजा रहा था','playing a loud drum'],
    ['🎨','सतरंगी चित्र बना रहा था','painting a rainbow picture'],
    ['⛵','कागज़ की नाव तैरा रहा था','floating a paper boat'],
    ['💃','मज़ेदार डांस कर रहा था','doing a funny dance'],
    ['🔍','खोई हुई चाबी ढूँढ रहा था','looking for a lost key'],
    ['🧁','एक प्यारा केक सजा रहा था','decorating a cute cake'],
    ['📖','सबको कहानी सुना रहा था','telling everyone a story'],
    ['🎵','एक नया गाना गा रहा था','singing a brand-new song'],
    ['⚽','गेंद से खेल रहा था','playing with a bouncy ball'],
    ['🧩','एक पहेली सुलझा रहा था','solving a tricky puzzle'],
    ['⭐','चमकता तारा गिन रहा था','counting shiny stars'],
    ['🪁','रंगीन पतंग उड़ा रहा था','flying a bright kite'],
    ['🤸','तीन बार कलाबाज़ी खा रहा था','doing three silly flips']
  ],

  // extra real-world tasks, by group: [picture, Hindi, English, ask a grown-up, need]
  extraTasks: {
    make:[['🪁','रंगीन कागज़ से एक छोटी पतंग बनाओ','Make a small kite from paper',0,'p'],['🤝','परिवार में किसी को एक धन्यवाद कार्ड दो','Give a thank-you note to someone in your family',0,'p']],
    song:[['🔢','1 से 20 तक ज़ोर से गिनते हुए ताली बजाओ','Clap while counting loudly from 1 to 20',0,'n']],
    move:[['🚶','धीरे-धीरे 10 कदम पीछे की ओर चलो','Carefully walk 10 slow steps backwards',0,'n']],
    story:[['🎭','बिना बोले चेहरे से ख़ुशी, गुस्सा और आश्चर्य दिखाओ','Act happy, angry and surprised without speaking',0,'n'],['🗣️','अपने दिन की सबसे अच्छी एक बात सबको बताओ','Tell everyone one happy thing from your day',0,'n'],['😊','शीशे में देखकर तीन मज़ेदार चेहरे बनाओ','Make three funny faces in the mirror',0,'n']],
    know:[['🧸','अपने खिलौनों को बड़े से छोटे के क्रम में लगाओ','Line up toys from biggest to smallest',0,'t'],['🧊','पानी वाले तीन गिलास धीरे से बजाकर आवाज़ सुनो','Gently tap 3 cups of water and hear the sounds',1,'t'],['📚','अपनी किताबें रंग या आकार से सजाओ','Sort your books by colour or size',0,'t'],['🍎','रसोई में तीन गोल फल या सब्ज़ियाँ पहचानो','Name three round fruits or vegetables in the kitchen',1,'t'],['🌾','तीन अलग आकार के दाने या बीज देखो','Compare three different grains or seeds',1,'t'],['☁️','खिड़की से बादलों में कोई जानवर या आकार ढूँढो','Spot a shape or animal in the clouds',1,'n'],['💧','एक रूमाल या छोटा तौलिया अच्छे से तह करो','Neatly fold a handkerchief or small towel',0,'t']]
  }
};
