// Groups the home tiles under headings so a child can find things.
(function(){
const home=document.getElementById('home'),grid=home.querySelector('.tiles'),tiles=[...grid.children];
const G=[['🎯 आज',['आज का मिशन','हाथ से बनाओ']],
['🌟 नन्हा विचारक',['आविष्कार लैब','साफ़ पूछो','AI की गलती पकड़ो','AI को सिखाओ','बड़े सवाल','महान विचारक','विज्ञान के रहस्य','शांति मंत्र','एकाग्रता']],
['🌏 दुनिया के बच्चे',['जापान: अबेकस','जापान: सफ़ाई','जापान: ओरिगामी','चीन: आँख कसरत','फ़िनलैंड: खोजो','डेनमार्क: दोस्ती','सिंगापुर: गणित','अमेरिका: दुकान','दुनिया की सैर']],
['🤸 उठो, खेलो, कूदो',['कूदो और फोड़ो','नाचो और रुको','जो कहूँ वो करो','5 मिनट कसरत','बच्चों का योग','करके दिखाओ']],
['🧠 दिमाग की कसरत',['अंक याद','जगह याद','ध्यान लगाओ','पैटर्न','दिमागी गणित','कोडिंग रोबोट','सुडोकू','मीनार']],
['🎬 देखो और सुनो',['रील्स','कहानियाँ','चुटकुले','कहानी बनाओ','सोने का समय','संगीत','धुन बजाओ','ताल बनाओ']],
['🎮 खेलो',['याद रखो','पकड़ो!','डिब्बा खोलो','गुब्बारे','रंग याद करो','कट्टम ज़ीरो','अंक जमाओ','अलग ढूँढो','फल पकड़ो','साँप सीढ़ी','भूलभुलैया']],
['🪄 बनाओ और घूमो',['चित्रकारी','आतिशबाज़ी','मेरा पिल्ला','रॉकेट','रंग मिलाओ','दुकान','पिज़्ज़ा बनाओ','मछलीघर','मेरा बगीचा','तैयार करो','जन्मदिन केक','मेरे स्टिकर']],
['🧩 दिमाग लगाओ',['पहेली','और पहेलियाँ','अलग कौन','गिनती क्रम','ABC क्रम','क ख ग क्रम','सेहत वाला खाना','कौन कहाँ रहता','दिन या रात','तुक मिलाओ','उलटा शब्द','आगे क्या','बड़ा कौन']],
['📖 जानो',['झंडे पहचानो','ग्रह','जानवर किताब','पक्षी','फल सब्ज़ी','हमारा शरीर','त्योहार','कमाल की बातें','विज्ञान','देश दुनिया','जानवर','काम वाले','गाड़ियाँ','अच्छी आदतें','सुरक्षा','मन की बात']],
['📚 सीखो',[]]];
const placed=new Set();grid.remove();
G.forEach(([title,names],i)=>{const h=document.createElement('h2');h.textContent=title;h.style.cssText='font-size:22px;margin:18px 0 10px';const box=document.createElement('div');box.className='tiles';
 tiles.forEach(t=>{const name=t.textContent.replace(t.querySelector('span').textContent,'');if(!placed.has(t)&&(i===G.length-1||names.includes(name))){box.append(t);placed.add(t)}});const p=[...home.children].find(c=>c.classList.contains('pill'));home.append(h,box);if(p)home.append(p)});
})();
// One button that opens something different each time.
(function(){
const home=document.getElementById('home'),b=document.createElement('button');b.className='pill';b.textContent='🎲 आज का सरप्राइज़';b.style.cssText='font-size:24px;padding:16px 30px;margin:4px 0 0';
b.onclick=()=>{const t=[...home.querySelectorAll('.tile')].filter(x=>!x.textContent.includes('रील्स'));t[Math.floor(Math.random()*t.length)].click()};
home.querySelector('h1').after(b);
})();
// A different fact and riddle each day.
(function(){
const F=['ऑक्टोपस के तीन दिल होते हैं।','केला पौधे पर ऊपर की ओर मुड़कर उगता है।','चींटी अपने वज़न से कई गुना भार उठा सकती है।','शुक्र ग्रह पर एक दिन उसके एक साल से लंबा होता है।','घोंघा बहुत लंबे समय तक सो सकता है।','हाथी कूद नहीं सकता।','तितली पैरों से स्वाद पहचानती है।','जिराफ़ की जीभ गहरे रंग की होती है।','चाँद पर हवा नहीं है।','मधुमक्खी नाचकर रास्ता बताती है।','डॉल्फ़िन एक आँख खोलकर सोती है।','पानी तीन रूप में मिलता है: बर्फ़, पानी और भाप।','उल्लू अपना सिर बहुत दूर तक घुमा सकता है।','शार्क डायनासोर से भी पहले से हैं।'];
const home=document.getElementById('home'),d=Math.floor((Date.now()+19800000)/864e5),p=document.createElement('p');
p.style.cssText='max-width:520px;margin:12px auto 0;background:#ffffff26;border-radius:18px;padding:12px;font-weight:700';p.textContent='💡 आज की बात: '+F[d%F.length];
home.querySelector('h1').after(p);
})();
