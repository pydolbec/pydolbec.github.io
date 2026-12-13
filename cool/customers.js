import {STREET_ART} from './content.js';

export const customers={
 cr:{name:'Marcus',job:'Skate shop owner',art:STREET_ART.endings['Luxury streetwear, on your terms'].src},
 cm:{name:'Camille',job:'Fashion buyer',art:STREET_ART.scenes.shelf.src}
};
export function face(key,text){
 return text?'':'<span class="customer-face face-'+key+'" aria-hidden="true"><img alt="" src="'+customers[key].art+'"></span>';
}
const marcus=(mood,line)=>({key:'cr',mood,line});
const camille=(mood,line)=>({key:'cm',mood,line});
// Only public events and direct exchanges. An individual opinion is not a point award.
export function shopTalk(s){
 const h=s?.history.at(-1);
 if(s?.role!=='street'||!h||h.transition)return [];
 const did=id=>s.history.some(e=>e.choice===id),f=s.flags;
 switch(h.choice){
 case 'make.1':return [camille('Curious','I turned the sample inside out. Who did those seams?')];
 case 'make.2':return [marcus('Pleased','I sold some of your first forty shirts. The same kids can still afford these.')];
 case 'make.3':return [
  marcus('Concerned','I sold your first shirts to kids who saved up for them. How do I explain the new price?'),
  camille('Interested','At that price my customers expect better fabric and stitching. Can you send me a sample?')];
 case 'shelf.1':return [marcus('Impressed','A kid tried to show me your new shirt on his phone. It sold out while we were talking.')];
 case 'shelf.2':return [
  marcus('Excited','Half that queue has never set foot in my shop. Where did you find all these people?'),
  camille('Impressed','I offered you a rack. You filled a street. Could you do this in our store next spring?')];
 case 'shelf.3':return [
  marcus('Wary','My regulars used to send friends here to find your shirts. Now they tell them to try the mall.'),
  camille('Interested','I put your rack next to two brands everyone knows. Let’s see who stops to pick up yours.')];
 case 'post.1':return [marcus('Amused',did('shelf.1')?'Sold out again? Next time, give me five minutes’ warning. I want one myself.':'My phone’s still ringing. How do I convince people you really sold the last one?')];
 case 'post.2':return [marcus('Frustrated','I’ve got kids here with cash in hand. What do I tell them about those samples?'),camille('Curious','Two critics called about that hoodie. Can I see one before I place my orders?')];
 case 'post.3':return [marcus('Relieved','Good. I can tell the people who missed out that more are coming.')];
 case 'paris.1':return [f.credible_runway?
  camille('Impressed','I said your clothes weren’t quite fashion. I was wrong. Can I see the collection tomorrow?'):
  camille('Unconvinced','I liked the show. But when I asked who’d come into our store for these clothes, nobody had an answer.')];
 case 'paris.2':return [camille('Interested',did('shelf.3')?'Three boutiques? I’d like to see which pieces they chose for their racks.':'Three boutiques took a chance on you. Let me know which pieces sell first.')];
 case 'paris.3':return [marcus('Pleased',did('shelf.1')?'This time my regulars knew when to log on. They were ready before your shop opened.':'Paris is showing next season’s clothes. My customers are wearing yours this weekend.')];
 case 'couture.1':return [
  marcus('Proud','My mechanic just sent me a picture from the show. He wears a jacket like that to work.'),
  camille('Impressed',did('shelf.3')?'I gave you one rack in casualwear. Today you had editors lining up to watch a show there.':'I couldn’t get you onto our luxury floor. Now the editors are coming to casualwear to see your show.')];
 case 'couture.2':return [camille('Amused','I heard a critic call the hoodie a joke. Five minutes later he asked me where to get one.')];
 case 'couture.3':return [
  marcus('Torn',did('make.1')?'Those Italian seams look great on a runway. Will you make a version my customers can afford?':'The stitching is beautiful. Is there anything in this collection I can sell at the shop?'),
  camille('Impressed','That handwork is why I came. Bring the jacket next time. Photographs don’t do it justice.')];
 case 'off-calendar.1':return [camille('Interested','I came for your collection and found three other labels in the same room. Who’s coming back next season?')];
 case 'off-calendar.2':return [marcus('Excited','A regular came in wearing pieces from three of the four labels. He found them all through you.')];
 case 'off-calendar.3':return [camille('Encouraging','Keep bringing me samples. I can see you here while you wait for a place on the calendar.')];
 case 'collab.1':case 'collab.4':return [marcus('Proud','I kept one of your early shirts. Look at that tag now. Your name next to Vauclair’s.')];
 case 'collab.2':return f.collab?[marcus('Wary','People used to ask who drew your prints. Now they ask which part Vauclair designed.'),camille('Impressed','The luxury floor wants your line every season. How many pieces can you deliver?')]:[camille('Observant','I didn’t see your name on the Vauclair collection. Can I see what you made instead?')];
 case 'collab.3':return [marcus('Curious','I saw who Vauclair picked. What are you making for us this season?')];
 case 'outside-deal.1':return [camille('Interested',did('off-calendar.1')?'I’m coming back to your showroom. Save me time to meet the new designers.':'Send me the list of labels. I can see everyone in one afternoon.')];
 case 'outside-deal.2':return [marcus('Concerned','People still ask for your shirts. I’ve got nothing new to show them.')];
 case 'outside-deal.3':return [marcus('Pleased','Small batches work for me. I can tell you exactly which sizes people keep asking for.')];
 case 'bomber.1':return [
  marcus('Frustrated',did('make.3')?'First the shirts, now the jackets. What can your first customers still afford?':'Three regulars tried it on this morning. All three put it back when they saw the price.'),
  camille('Interested','Customers ask for your jacket by name now. Four years ago I had to explain who you were.')];
 case 'bomber.2':return [marcus('Torn','The second guy in line bought four. Now he’s asking triple for them online.'),camille('Impressed','You sold out by noon. That’s the number I needed for my buying meeting.')];
 case 'bomber.3':return [marcus('Relieved',did('make.3')?'After the shirts went up, people expected the jacket to go up too. I liked proving them wrong.':'I told a regular the price hadn’t changed. He thought I’d read the wrong tag.')];
 case 'offer.1':return [marcus('Wary','When Paris needs a collection and I need six shirts, who gets your time?'),camille('Impressed','I just got the invitation to Vauclair. Your name is at the top. I still have our first appointment in my diary.')];
 case 'offer.2':return [marcus('Pleased','I’m glad you’re keeping the label going. When can I see the next collection?')];
 case 'no-offer.1':return [camille('Encouraging',did('shelf.3')?'I gave you one rack. These three shop owners want to choose their own pieces from the collection.':'I gave those shops your number. All three called back to thank me.')];
 case 'no-offer.2':return [marcus('Concerned','Someone asked if you were still making clothes. I used to get asked when the next batch was coming.')];
 case 'no-offer.3':return [camille('Interested','I’m hearing your name at buying appointments again. Bring the new pieces over.')];
 case 'quiet-season.1':return [marcus('Wary','I’ve got a few of your pieces left. Should I keep the space for you?')];
 case 'quiet-season.2':return [camille('Interested','Bring the samples on Tuesday. I want to try them on before I commit to an order.')];
 case 'quiet-season.3':return [marcus('Pleased','Two people from your workshop came in wearing shirts they’d printed themselves.')];
 case 'showroom-selection.1':return [camille('Curious','I recognize the regulars. Will you introduce me to the first-time exhibitors?')];
 case 'showroom-selection.2':return [
  marcus('Disappointed','How many racks would they have given you when you had forty shirts and no sales history?'),
  camille('Pleased','I know the buyers will come. Half those labels are already on our order forms.')];
 case 'showroom-selection.3':return [marcus('Pleased','For once a kid with six samples had the same odds as last year’s biggest seller.'),camille('Wary','I booked a trip to see that label. Now I’ll have to find them somewhere else.')];
 case 'access-rope.1':return [camille('Interested','Thanks for introducing us. Tell her to bring samples. I want to see how they fit.')];
 case 'access-rope.2':return [marcus('Pleased',did('shelf.2')?'Remember the queue at your pop-up? I’ll put her flyer in the window.':'Bring me a flyer for her show. I’ll put it in the shop window.')];
 case 'access-rope.3':return [marcus('Concerned','She stopped by the shop looking for a buyer’s number. I remember you doing that.')];
 case 'reverse-rope.1':return [marcus('Proud','A kid asked who drew the print. This time I could show him the name on the shirt.')];
 case 'reverse-rope.2':return [marcus('Concerned','People like the drawing. Whose name do I give them when they ask who made it?'),camille('Relieved','I’ve already promised that shirt to three clients. I’m glad I can keep the date.')];
 case 'reverse-rope.3':return [marcus('Disappointed',did('copy.1')?'You showed us two photos to prove Vauclair copied you. Now the artist’s done the same.':'I’ve seen the original drawing. What do I tell the artist when they come into my shop?')];
 default:return [];
 }
}

export function farewell(s,title){
 if(s.role!=='street')return [];
 const did=id=>s.history.some(h=>h.choice===id);
 const lines={
  'A house of your own':[
   'I’ve still got one of those first forty shirts behind the counter. People ask if it’s for sale.',
   'I offered you a rack in casualwear. Now my director wants your collection on the luxury floor.'],
  'Luxury streetwear, on your terms':[
   'Saw your shirt in the magazine. Look down the street. I’m wearing mine.',
   did('shelf.2')?'Remember the queue at your pop-up? I’d like that crowd at our store.':'I’ve saved you a spot on the luxury floor. Which pieces should we start with?'],
  'Still streetwear':[
   did('bomber.3')?'You held the price on that jacket. Those customers came back for shirts.':'Your first customer was here before I opened this morning.',
   'Your regulars love these shirts. I’m unsure our luxury customers would pay for them.'],
  'Fashion without a home':[
   did('bomber.1')?'When you raised the jacket price, three regulars stopped asking for your clothes.':'I saw the reviews. It’s been months since anyone here asked for your label.',
   'The editors love it. How much of that collection is still sitting in boxes?'],
  'Lost in between':[
   'I took your shirts out of the window last week. Nobody’s asked where they went.',
   'I can’t picture who would buy this collection. Who did you have in mind?'],
  'A different kind of career':[
   'I knew that jacket was yours before I saw the other name on the tag.',
   'I keep finding your work on other people’s racks. Who’s your next client?'],
  'Cashed out':[
   'I’ve got an idea for the next shirt. Can I still bring it straight to you?',
   'The new owners sent me a catalogue. Which pieces did you pick?'],
  'Inside the house':[
   'I’m looking at the new Vauclair jacket. Which part is yours?',
   'It still looks like a Vauclair jacket. How much did they let you change?'],
  'You changed the house':[
   'One of my regulars just asked to try on a Vauclair jacket. That’s a first.',
   'Your apprentice showed me the cut they suggested. Can I meet the rest of the team?']
 };
 return [marcus('',lines[title][0]),camille('',lines[title][1])];
}
export function customerQuotes(rows,text,ending=false){
 if(!rows.length)return '';
 return '<aside class="shop-notes'+(ending?' last-words':'')+'" aria-label="'+(ending?'Looking back':'From the shops')+'">'+rows.map(({key,mood,line})=>{
  const {name,job}=customers[key];
  return '<div class="shop-quote">'+face(key,text)+'<div><b>'+name+'<span> · '+job+'</span></b>'+(mood?'<em>'+mood+'</em>':'')+'<p>“'+line+'”</p></div></div>';
 }).join('')+'</aside>';
}
export function assessment(s,key){
 const n=s.resources[key],did=id=>s.history.some(h=>h.choice===id);
 if(key==='cr'){
  if(s.flags.paused_label)return 'I’m keeping the first shirt in the shop while your label is on hold.';
  if(!s.history.length)return 'Save me a few of those forty shirts for my skate shop. Let’s see who comes in for one.';
  if(n>=9)return did('shelf.2')?'I see people from that pop-up every week now. They bring friends.':'People plan their Saturdays around your releases.';
  if(n>=6)return did('bomber.2')?'There’s a waiting list here. I wish I could get jackets to the people on it.':'I know which sizes to set aside. The same customers keep coming back.';
  if(did('make.3')&&did('bomber.1'))return 'Two price rises have put your clothes beyond some of the people I used to sell to.';
  if(n>=5)return 'New faces are asking for your shirts. Let’s see who comes back.';
  return 'A few people here know your name. Most still ask me who made the shirt.';
 }
 if(s.flags.paused_label)return 'I can recommend you to clients. I can’t order a collection while the label is on hold.';
 if(!s.history.some(h=>h.scene==='shelf'))return 'I buy for a department store. I need to see the collection before I can place it.';
 if(n>=9)return 'Other buyers call me to ask how to get an appointment with you.';
 if(n>=6)return did('couture.3')?'I still show my team the finishing on your couture pieces.':'When I bring your samples to a buying meeting, the team knows the label.';
 if(n>=4)return 'Your name comes up in buying meetings. I still have to explain who would wear the clothes.';
 return 'Other buyers rarely ask about your line. I need to see what makes it stand out.';
}
