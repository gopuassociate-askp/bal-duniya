// Groups the home tiles under headings so a child can find things.
(function(){
const home=document.getElementById('home'),grid=home.querySelector('.tiles'),tiles=[...grid.children];
const G=[['🎬 देखो और सुनो',['रील्स','कहानियाँ','चुटकुले','कहानी बनाओ','सोने का समय','संगीत','धुन बजाओ','ताल बनाओ']],
['🎮 खेलो',['याद रखो','पकड़ो!','डिब्बा खोलो','गुब्बारे','रंग याद करो','कट्टम ज़ीरो','अंक जमाओ','अलग ढूँढो','फल पकड़ो','साँप सीढ़ी','भूलभुलैया']],
['🪄 बनाओ और घूमो',['चित्रकारी','आतिशबाज़ी','मेरा पिल्ला','रॉकेट','रंग मिलाओ','दुकान','पिज़्ज़ा बनाओ','मछलीघर','मेरा बगीचा','तैयार करो','जन्मदिन केक','करके दिखाओ','मेरे स्टिकर']],
['🧩 दिमाग लगाओ',['पहेली','और पहेलियाँ','अलग कौन','गिनती क्रम','ABC क्रम','क ख ग क्रम','सेहत वाला खाना','कौन कहाँ रहता','दिन या रात','तुक मिलाओ','उलटा शब्द','आगे क्या','बड़ा कौन']],
['📖 जानो',['दुनिया की सैर','झंडे पहचानो','ग्रह','जानवर किताब','पक्षी','फल सब्ज़ी','हमारा शरीर','त्योहार','कमाल की बातें','विज्ञान','देश दुनिया','जानवर','काम वाले','गाड़ियाँ','अच्छी आदतें','सुरक्षा','मन की बात']],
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
