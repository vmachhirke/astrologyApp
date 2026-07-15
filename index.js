
const rashis = [
  "Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)", "Tula (Libra)", "Vrischika (Scorpio)", "Dhanu (Sagittarius)", "Makara (Capricorn)", "Kumbha (Aquarius)", "Meena (Pisces)"
];

// const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September","October", "November","December"
// ];

// 20
const astrologySuggestions = [
  "Greet the sun every morning at 5 AM.",
  "Wear red clothes and donate on Tuesdays.",
  "Always light a lamp in the prayer room at home.",
  "Donate turmeric and milk on Mondays.",
  "Buy new things only during auspicious times.",
  "Meditate for five minutes daily according to your zodiac.",
  "Prefer wearing blue-colored clothes.",
  "Keep a Tulsi (holy basil) plant at home.",
  "Chant a mantra each month according to your horoscope.",
  "Donate sweets on Fridays.",
  "Maintain cleanliness in your home at all times.",
  "Wear Rudraksha beads during Sade Sati or planetary periods.",
  "Donate milk and chickpeas on Wednesdays.",
  "Read your horoscope at the start of the day.",
  "Use your time wisely and avoid unnecessary worries.",
  "Occasionally bathe under moonlight.",
  "Start new work or business in a favorable planetary period.",
  "Recite Hanuman Chalisa daily.",
  "Eat fruits and vegetables suitable for your zodiac.",
  "Perform prayers and chant mantras before starting anything new."
];

const humanNatures = [
  "Compassionate – always cares for others",
  "Honest – speaks truth even when it's hard",
  "Loyal – stays true to friends and family",
  "Calm – generally composed in stressful situations",
  "Patient – can wait and understand others",
  "Generous – likes to give and share",
  "Optimistic – looks for the good in situations",
  "Creative – thinks outside the box",
  "Courageous – faces challenges bravely",
  "Empathetic – understands others' feelings deeply",
  "Friendly – approachable and warm",
  "Adaptable – adjusts to new situations easily",
  "Responsible – takes duties seriously",
  "Reliable – can be counted on",
  "Humble – doesn’t boast about achievements",
  "Passionate – puts heart into what they love",
  "Gentle – kind in words and actions",
  "Occasionally short-tempered – may get angry sometimes but quickly calms down",
  "Curious – always eager to learn",
  "Thoughtful – considers consequences before acting"
];

const loveSuggestions = [
  "Your love life will flourish if you communicate openly.",
  "A new connection may bring joy soon.",
  "Patience in relationships will bring lasting happiness.",
  "Trust and understanding will strengthen your bond.",
  "You may feel a deeper emotional connection with your partner soon.",
  "Love may arrive unexpectedly from someone close.",
  "Avoid misunderstandings by expressing your feelings clearly.",
  "Your romantic energy is high this week.",
  "A small gesture of kindness can make your partner very happy.",
  "You may meet someone who shares your passions and values.",
  "Past relationships may give you clarity about current love.",
  "Romantic opportunities may come through friends or social circles.",
  "Listening carefully will deepen emotional bonds.",
  "Affection and attention will make your love life stronger.",
  "Your intuition can guide you in making the right relationship decisions."
];

const healthSuggestions = [
  "Take short walks daily to boost energy.",
  "Pay attention to your diet; include more fruits and vegetables.",
  "Stress management will improve overall health.",
  "A calm morning routine will enhance mental clarity.",
  "Hydration is key; drink enough water throughout the day.",
  "Regular sleep patterns will keep you active and healthy.",
  "Avoid overexertion; listen to your body.",
  "Yoga or meditation will help balance mind and body.",
  "Minor health issues may arise; early care will help.",
  "Fresh air and sunlight will strengthen immunity.",
  "Focus on digestive health for better energy levels.",
  "Moderate exercise is better than intense exertion now.",
  "Keep your workspace and home clean for mental peace.",
  "Herbal teas or natural remedies may support wellness.",
  "Positive thinking and gratitude will improve overall well-being."
];

const futurePredictions = [
  "You will find success in your career if you focus on your strengths.",
  "A new opportunity in your profession may arise soon.",
  "Hard work and dedication will bring recognition.",
  "Your skills will be highly valued in creative or analytical roles.",
  "A promotion or new job offer may appear in the near future.",
  "Networking and connections will help you grow professionally.",
  "Financial stability will improve if you plan carefully.",
  "You will excel in leadership roles with patience and focus.",
  "Your intuition will guide you to make the right career decisions.",
  "Travel or learning new skills may positively impact your future.",
  "Marriage prospects look favorable; timing will depend on personal readiness.",
  "You may meet someone special through social or professional circles.",
  "Long-term happiness will come from balancing work and personal life.",
  "Confidence and persistence will lead to new achievements.",
  "Major life changes will be smoother if you stay positive and adaptable."
];

const submitbtn = document.querySelector(".submitbtn");

// rashis calculation

submitbtn.addEventListener("click" , (event)=>{
  event.preventDefault();
    const firstName = (document.querySelector(".firstName").value);
    const middleName = (document.querySelector(".middleName").value);
    const lastName = (document.querySelector(".lastName").value);
    const dob = Number(document.querySelector(".dob").value);
    const month = Number(document.querySelector(".month").value);
    const year = Number(document.querySelector(".year").value);
    const time = Number(document.querySelector(".time").value);
    const age = Number(document.querySelector(".age").value);
    const first = document.querySelector(".first")
    const greet = document.querySelector(".greet");
    const second = document.querySelector(".second");
    const thridth = document.querySelector(".thridth");
    const fourth = document.querySelector(".fourth");
    const fifth = document.querySelector(".fifth");
    const sixth = document.querySelector(".sixth");
    // greet 
    const greet1 = `Welcome ${firstName} ${lastName}`
    greet.textContent=greet1

    const yourrashi = month-1;
    first.textContent = `Rashi--- ${rashis[yourrashi]}`
    console.log(rashis[yourrashi]);

    // human Natures
    const hNatures = Math.floor(Math.random()*humanNatures.length);
    second.textContent=`Your Natures Is:--- ${humanNatures[hNatures]}`;
    console.log(humanNatures[hNatures]);

    // loveSuggestions

    // loveSuggestions
    const love = Math.floor(year%loveSuggestions.length);
    thridth.textContent=`love Life:---- ${loveSuggestions[love]}`;
    console.log(loveSuggestions[love]);

    // health Suggestions
    const health = Math.floor(dob*year%healthSuggestions.length);
    fourth.textContent= `health Suggestions:----  ${healthSuggestions[health]}`;
    console.log(healthSuggestions[health])

    // futurePredictions
    const future = Math.floor(month*year*age%futurePredictions.length);
    fifth.textContent=`future Predictions:---- ${futurePredictions[future]}`;
    console.log(futurePredictions[future]);

    // astrology Suggestions
    const astrology = Math.floor(dob*age*month%astrologySuggestions.length);
    sixth.textContent = `astrology Suggestions:---- ${astrologySuggestions[astrology]}`;
    console.log(astrologySuggestions[astrology])
});
