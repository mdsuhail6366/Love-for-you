export const generatePoem = (language, gender, name) => {
  const templates = {
    English: {
      Female: [
        `In a world full of chaos, you are my peace, dear ${name},`,
        `Your smile is the sunrise that makes my night cease.`,
        `With every heartbeat, my love continues to grow,`,
        `You're the most beautiful soul I'll ever know.`
      ],
      Male: [
        `You are my anchor in the stormiest sea, ${name},`,
        `Your strength and your kindness mean the world to me.`,
        `With every step forward, hand in hand we will go,`,
        `You're the greatest adventure my heart will ever know.`
      ]
    },
    Hindi: {
      Female: [
        `मेरी धड़कन का हर एहसास हो तुम, ${name},`,
        `मेरे होठों की मीठी सी प्यास हो तुम।`,
        `रब से मांगी हुई एक खूबसूरत दुआ,`,
        `मेरी ज़िंदगी का सबसे हसीन ख़्वाब हो तुम।`
      ],
      Male: [
        `मेरे हर सफ़र का मुकाम हो तुम, ${name},`,
        `मेरी ज़िंदगी का खूबसूरत इनाम हो तुम।`,
        `तुम्हारे साथ से ही मुकम्मल है मेरी कहानी,`,
        `मेरी हर दुआ, मेरा हर अरमान हो तुम।`
      ]
    },
    Urdu: {
      Female: [
        `میری زندگی کا روشن ستارہ ہو تم، ${name}،`,
        `میرے دل کا سب سے پیارا سہارا ہو تم۔`,
        `تمہاری مسکراہٹ سے ہے میری ہر صبح جواں،`,
        `خدا کی قسم، میرا سب کچھ تمہارا ہے۔`
      ],
      Male: [
        `میرے خوابوں کی حسین تعبیر ہو تم، ${name}،`,
        `میری قسمت کی سنہری لکیر ہو تم۔`,
        `تمہارے بنا یہ زندگی ویران سی لگتی ہے،`,
        `میرے دل کی دھڑکن، میری جاگیر ہو تم۔`
      ]
    },
    Bengali: {
      Female: [
        `আমার জীবনের সবচেয়ে সুন্দর কবিতা তুমি, ${name},`,
        `আমার আঁধার রাতের স্নিগ্ধ চাঁদের আলো তুমি।`,
        `তোমার হাসিতে আমার পৃথিবী রঙিন হয়,`,
        `তোমাকে পেয়ে আমার জীবন পূর্ণতা পায়।`
      ],
      Male: [
        `আমার পথচলার সবচেয়ে বড় শক্তি তুমি, ${name},`,
        `আমার গল্পের সবচেয়ে সুন্দর পরিণতি তুমি।`,
        `তোমার হাত ধরে হাঁটতে চাই সারাজীবন,`,
        `তুমি আমার আত্মার সবচেয়ে কাছের আপন।`
      ]
    }
  };

  // Fallback to English if something goes wrong
  const selectedLang = templates[language] || templates['English'];
  const selectedGender = selectedLang[gender] || selectedLang['Female'];
  
  return selectedGender;
};
