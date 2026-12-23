/* ============================================================
   কোয়ান্টাম স্কুলের সব তথ্য এই এক ফাইলে।
   নতুন কিছু যোগ করতে { ... }, লাইনটা কপি করে লেখা বদলাও।
   নিয়ম: লেখা সবসময় '...' চিহ্নের ভেতরে থাকবে, শেষে কমা থাকবে।
   লেখার ভেতরে ' চিহ্ন লাগলে তার বদলে ’ ব্যবহার করো।
   ============================================================ */

/* ১. গুগল ফর্মের লিংক। খালি থাকলে বোতামে "ফর্ম শীঘ্রই আসছে" দেখাবে */
const FORMS = {
  course:  'https://forms.gle/hKp6LX8FjLWqqu4g9',
  ebook:   '',
  contest: '',
};

/* ২. যোগাযোগ। যেটা খালি থাকবে সেটা সাইটে দেখাবে না */
const LINKS = {
  youtube: 'https://www.youtube.com/@quantumschool123',
  group:   'https://web.facebook.com/groups/241445388392643',
  page:    'https://www.facebook.com/profile.php?id=61550774891988',
  discord: 'https://discord.com/invite/JZXPzKpB',
  whatsapp:'01615594572',
  email:   '',
};

/* টাকা পাঠানোর নম্বর (বিকাশ ও নগদ, সেন্ড মানি) */
const PAY = '01521348837';

/* ৩. নোট (ফ্রি)। link-এ Drive লিংক, অথবা আপলোড করা PDF-এর নাম */
const NOTES = [
  { title: 'Rotational Motion', topic: 'Mechanics', about: 'দৃঢ় বস্তু কী, কীভাবে ঘোরে, আর কেন। ছবিসহ বাংলা নোট, পাঁচ পাতা। বাকি অংশ লেখা চলছে।', link: 'https://drive.google.com/file/d/1tsaeGbOIdGzmqybwCMGQiiStaMUDjgQU/view' },
];

/* ৪. ইবুক (পেইড)। নমুনা:
  { title: 'বইয়ের নাম', about: 'বইয়ে কী আছে', price: '১৫০ টাকা', cover: 'ebook-1.jpg', form: '' },
  form খালি রাখলে উপরের FORMS.ebook লিংকটা ব্যবহার হবে। cover খালি রাখলে আঁকা মলাট দেখাবে। */
const EBOOKS = [
  { title: 'SSC Physics', about: 'নবম-দশম শ্রেণির পদার্থবিজ্ঞান, অধ্যায় ধরে। প্রতিটা টপিকের লেখার ভেতরেই সিমুলেশন। গতি অধ্যায় তৈরি। বাকিগুলো একে একে আসবে।', info: '১৩ অধ্যায়', cover: 'ebook-ssc.jpg', open: '#ssc' },
  { title: 'Vectors: Problem Solving Note', about: 'ভেক্টর আসলে কী, সেখান থেকে শুরু। তারপর যোগ, লব্ধি আর সাম্যাবস্থা। প্রতিটা ধারণা প্রমাণ, ছবি আর ধাপে ধাপে সমাধানসহ। লেখক Hasnat Mohammad Nayeem।', info: '২২ পাতা, সমাধানসহ ৩৩টি উদাহরণ', price: 'দাম শীঘ্রই জানানো হবে', cover: 'ebook-vectors.jpg', form: '' },
];

/* ৫. কোর্স। price খালি মানে ফ্রি, তখন link খুলবে। price থাকলে ফর্ম খুলবে। সহজ পেইড কোর্সের নমুনা:
  { title: 'কোর্সের নাম', about: 'কী শেখানো হবে', info: '২০টি লাইভ ক্লাস', price: '৫০০ টাকা', image: 'course-1.jpg', form: '' }, */
const COURSES = [
  { title: 'HSC Physics: Foundation Course 2026', about: 'প্রবলেম সলভিং ধরে HSC ফিজিক্সের ভিত শক্ত করার কোর্স। SSC শেষ করা থেকে HSC পর্যন্ত সবার জন্য।', info: '৫টি Part, ৩০ ঘণ্টার বেশি ক্লাস', price: 'প্রতি Part ৬০০ টাকা', image: 'video-7.jpg', form: '',
    demo: 'https://www.youtube.com/playlist?list=PLZYo4OqB1FFKK7v-vQL12XJupv-wlNokI',
    detail: 'শুরুতে ফিজিক্সের জন্য দরকারি ম্যাথ, তারপর ফিজিক্স। পড়ানো হয় University Physics আর Halliday, Resnick, Krane (HRK) ধরে, HSC-র বইয়ের সাথে মিলিয়ে। লক্ষ্য হলো ভিত আর প্রবলেম সলভিং শক্ত করা, যাতে একাডেমিক পড়ার পাশাপাশি এডভান্সড ফিজিক্সও সহজ হয়।',
    parts: [
      ['Part A: Mechanics 01', 'বেসিক গ্রাফ, ফাংশন, ক্যালকুলাস, ভেক্টর, একমাত্রিক ও দ্বিমাত্রিক গতি, নিউটনীয় বলবিদ্যা (রৈখিক ও ঘূর্ণন অংশ), বৃত্তাকার গতি, কাজ, শক্তি ও ক্ষমতা'],
      ['Part B: Mechanics 02', 'ঘূর্ণন বলবিদ্যা (সাম্যাবস্থা), মহাকর্ষ ও অভিকর্ষ, স্থিতিস্থাপকতা, প্রবাহী পদার্থ, কঠিন পদার্থের ধর্ম'],
      ['Part C: Waves & Thermodynamics', 'সরল ছন্দিত স্পন্দন, তরঙ্গ, পদার্থের তাপীয় অবস্থা, আদর্শ গ্যাস, গ্যাসের গতিতত্ত্ব, তাপগতিবিদ্যা'],
      ['Part D: Electromagnetism', 'স্থির তড়িৎ, ক্যাপাসিটর, চল তড়িৎ, তড়িৎ প্রবাহের চৌম্বক ক্রিয়া, চুম্বকত্ব, তড়িৎচুম্বকীয় আবেশ'],
      ['Part E: Optics & Modern Physics', 'জ্যামিতিক ও ভৌত আলোকবিজ্ঞান, আপেক্ষিকতা, লাইট ও ম্যাটার, পরমাণু ও নিউক্লিয় পদার্থবিজ্ঞান, ইলেকট্রনিক্স'],
    ],
    fees: [['যেকোনো ১টি Part', '৬০০ টাকা'], ['যেকোনো ২টি Part', '১০০০ টাকা'], ['যেকোনো ৩টি Part', '১৫০০ টাকা'], ['যেকোনো ৪টি Part', '২০০০ টাকা'], ['সম্পূর্ণ কোর্স', '২৫০০ টাকা']],
    points: ['থিওরি ক্লাস রেকর্ডেড, প্রবলেম সলভিং ক্লাস লাইভ', 'সপ্তাহে ১টি বা ২টি লাইভ ক্লাস, প্রতিটি ১ ঘণ্টার বেশি', 'বাংলা ও ইংলিশ মিডিয়াম/ভার্সন, সবার জন্য', 'Telegram/WhatsApp-এ প্রাইভেট আলোচনা গ্রুপ', 'নোট, শিট ও পরীক্ষার জন্য বাড়তি কোনো ফি নেই'] },
  { title: 'Newton’s Laws of Motion', about: 'বল, ঘর্ষণ, টানবল আর মুক্ত বস্তুর চিত্র নিয়ে শুরু থেকে সমস্যা সমাধান।', info: '২৮টি লেসন', price: '', image: 'video-4.jpg', link: 'https://www.youtube.com/playlist?list=PLZYo4OqB1FFLkfJLHBrDoIl8o2EYNwiGE' },
  { title: 'Conceptual Physics', about: 'যেসব টপিক আমরা মুখস্থ করি কিন্তু বুঝি না, সেগুলো একটা একটা করে।', info: '২০টি লেসন', price: '', image: 'video-5.jpg', link: 'https://www.youtube.com/playlist?list=PLZYo4OqB1FFLmhFGAeD3ijeh7Lxhcv2sN' },
];

/* ৬. কনটেস্ট। নমুনা:
  { title: 'কনটেস্টের নাম', date: '১৫ জানুয়ারি ২০২৭, রাত ৮টা', about: 'কারা অংশ নিতে পারবে, কী কী থাকবে', form: '', result: '' },
  কনটেস্ট শেষ হলে result-এ ফলাফলের লিংক দাও, তখন সেটা "আগের কনটেস্ট"-এ চলে যাবে। */
const CONTESTS = [
];

/* ৭. প্রথম পেজের ভিডিও। image-এ ছবির নাম */
const VIDEOS = [
  { title: 'y অক্ষের সাপেক্ষে ক্ষেত্রফল নির্ণয়', time: '৫:২০', image: 'video-1.jpg', link: 'https://www.youtube.com/watch?v=ZkTGKYorZ0g' },
  { title: 'চৌম্বকক্ষেত্রে চার্জ কোন পথে চলে?', time: '২০:২৬', image: 'video-2.jpg', link: 'https://www.youtube.com/watch?v=fvzI2nGUC50' },
  { title: 'পয়েন্টিং ভেক্টর: আলো কীভাবে শক্তি বয়ে আনে?', time: '২৩:০৪', image: 'video-3.jpg', link: 'https://www.youtube.com/watch?v=R4h23GKpxbM' },
  { title: 'স্থানিক ও কালিক পর্যাবৃত্ত', time: '২৫:৫৪', image: 'video-6.jpg', link: 'https://www.youtube.com/watch?v=aceDlSEOV_A' },
];

/* ৮. YouTube প্লেলিস্ট: বিষয়, নাম, ভিডিও সংখ্যা, লিংকের শেষ অংশ */
const PLAYLISTS = [
  ['Mechanics', 'Newton’s Laws of Motion', 28, 'PLZYo4OqB1FFLkfJLHBrDoIl8o2EYNwiGE'],
  ['Mechanics', 'Circular Motion', 30, 'PLZYo4OqB1FFKZC8-wjVj6l5FDYiwi-AWd'],
  ['Mechanics', 'Vertical Circular Motion', 5, 'PLZYo4OqB1FFKxWen6sAv-W-OviKu-sz9B'],
  ['Mechanics', 'Rotational Motion', 6, 'PLZYo4OqB1FFIThcuk6x6EQYQBgtZgxI7E'],
  ['Mechanics', 'Gravitation', 6, 'PLZYo4OqB1FFL0yavOTnHav91yaYxCoDHM'],
  ['Mechanics', 'Work, Power, Energy', 5, 'PLZYo4OqB1FFJqSp2ocMLMkshiV0LlkNh6'],
  ['Mechanics', '1D Motion', 1, 'PLZYo4OqB1FFLNCOGyv2xf7yqa4o0nGYVc'],
  ['Mechanics', '2D Motion', 1, 'PLZYo4OqB1FFJrsb68cKp-XJX0oQxV4pAG'],
  ['Waves & Oscillations', 'Wave', 10, 'PLZYo4OqB1FFJ70leVayF-OycVAjW9vSmM'],
  ['Waves & Oscillations', 'Simple Harmonic Motion', 8, 'PLZYo4OqB1FFJ3N9-FXvjMf8VRACB7lKwf'],
  ['Waves & Oscillations', 'Periodic Motion', 6, 'PLZYo4OqB1FFI4Rd__BgQPty3tMoI_5mA7'],
  ['Heat & Magnetism', 'Kinetic Gas Theory', 2, 'PLZYo4OqB1FFLNuViPsACsFK02G1gnRoz0'],
  ['Heat & Magnetism', 'Thermodynamics', 1, 'PLZYo4OqB1FFLkq_YTWNBnJkvwBgYG0VGA'],
  ['Heat & Magnetism', 'Magnetism', 1, 'PLZYo4OqB1FFJ6qFxBon5uogH1JPAz86mT'],
  ['Modern Physics', 'Special Theory of Relativity', 5, 'PLZYo4OqB1FFLPDidUhipfWbVwF8PUXqcw'],
  ['Modern Physics', 'Modern Physics', 1, 'PLZYo4OqB1FFK8qLRyLH4BbFRm68kTLBTp'],
  ['Concepts & Problems', 'Conceptual Physics Topics', 20, 'PLZYo4OqB1FFLmhFGAeD3ijeh7Lxhcv2sN'],
  ['Concepts & Problems', 'Conceptual Physics Problems', 11, 'PLZYo4OqB1FFKnnuIrgu7JtZmBt4rl_cNj'],
  ['Concepts & Problems', 'Confusion Series', 7, 'PLZYo4OqB1FFIvqkccMbVF6jTtoeS9ZGZj'],
  ['Concepts & Problems', 'Physics Foundation Course 2025', 6, 'PLZYo4OqB1FFKK7v-vQL12XJupv-wlNokI'],
  ['Concepts & Problems', 'Physics Animation', 3, 'PLZYo4OqB1FFJXmUnLo1QdyyeDZKTu96e7'],
];

/* ৯. আমাদের টিম: ভাগ, নাম, পরিচয়, পোর্টফোলিও লিংক (না থাকলে '') */
const TEAM = [
  ['Founders', 'Hasnat Mohammad Nayeem', 'Theoretical Physics, University of Dhaka', 'https://hmdnayeem.github.io'],
  ['Founders', 'Golam Ishtiak', 'Physics, Nanyang Technological University, Singapore', 'https://ishtiakk.github.io/'],
  ['Founders', 'Golam Kibria Tarafder', 'Civil Engineering, BUET', ''],
  ['Contributors', 'Serajus Salekin Samin', 'Physics, Nanyang Technological University, Singapore', ''],
  ['Contributors', 'Sumit Roy', 'Physics, University of Dhaka', ''],
];

/* ১০. ভাবনার প্রশ্ন: প্রতিদিন একটা করে নিজে থেকে বদলায়। [প্রশ্ন, উত্তর] */
const QUESTIONS = [
  ['চাঁদ পৃথিবীর উপর পড়ে যায় না কেন?', 'চাঁদ আসলে সারাক্ষণ পড়ছে। কিন্তু সে পাশের দিকেও সেকেন্ডে প্রায় ১ কিলোমিটার বেগে ছুটছে। যতটুকু পড়ে, পৃথিবীর গা ততটুকু বেঁকে সরে যায়। এই না-ছুঁয়ে পড়তে থাকার নামই কক্ষপথ।'],
  ['বাতাস না থাকলে পালক আর লোহা একসাথে পড়ে কেন?', 'লোহার উপর পৃথিবীর টান বেশি, কিন্তু লোহাকে নড়ানোও ততটাই কঠিন। ভর দুই জায়গাতেই আছে, তাই কাটাকাটি হয়ে যায়। সবার ত্বরণ সমান থাকে।'],
  ['কানায় কানায় ভরা গ্লাসে বরফ ভাসছে। বরফ গললে পানি উপচে পড়বে?', 'না। ভাসমান বরফ নিজের ওজনের সমান ওজনের পানি সরায়। গলে সে ঠিক ততটুকুই পানি হয়, আর সেই জায়গাটাই ভরে দেয়।'],
  ['মহাকাশ স্টেশনে মানুষ ভাসে। ওখানে কি মাধ্যাকর্ষণ নেই?', 'আছে, আর বেশ আছে। ৪০০ কিলোমিটার উপরে মাধ্যাকর্ষণ মাটির প্রায় ৯০ শতাংশ। স্টেশন আর মানুষ একসাথে পৃথিবীর দিকে পড়ছে বলে কেউ কাউকে চাপ দেয় না। তাই ভাসা মনে হয়।'],
  ['একই ঘরে রাখা স্টিলের চামচ কাঠের চেয়ে ঠান্ডা লাগে কেন?', 'দুটোর তাপমাত্রা একই। স্টিল তোমার হাতের তাপ অনেক তাড়াতাড়ি টেনে নেয়। হাত তাপমাত্রা মাপে না, মাপে তাপ কত দ্রুত বেরিয়ে যাচ্ছে।'],
  ['সমবেগে চলা ট্রেনে বল সোজা উপরে ছুড়লে সেটা কোথায় পড়বে?', 'তোমার হাতেই। ছোড়ার আগে থেকেই বলের বেগ ট্রেনের সমান ছিল, আর সেটা থামানোর কেউ নেই। জানালা বন্ধ থাকলে তুমি বলতেই পারবে না ট্রেন চলছে কি না।'],
  ['চলন্ত সাইকেলের চাকার কোন বিন্দুটা স্থির?', 'যে বিন্দুটা ঠিক ওই মুহূর্তে মাটি ছুঁয়ে আছে। চাকা না পিছলালে তার বেগ শূন্য, আর একদম উপরের বিন্দুর বেগ সাইকেলের দ্বিগুণ।'],
  ['আকাশ নীল কেন?', 'বাতাসের অণু ছোট তরঙ্গদৈর্ঘ্যের আলো বেশি ছড়ায়, তাই নীল চারদিক থেকে চোখে আসে। বেগুনি আরও বেশি ছড়ায়, কিন্তু সূর্যের আলোয় বেগুনি কম, আর আমাদের চোখও বেগুনি কম দেখে।'],
  ['আয়না ডান-বাম উল্টায়, কিন্তু উপর-নিচ উল্টায় না কেন?', 'আয়না আসলে কোনোটাই উল্টায় না। সে উল্টায় সামনে-পেছনে। ছবির মানুষটাকে নিজের জায়গায় ঘুরিয়ে বসিয়ে ভাবি বলে মনে হয় ডান-বাম বদলে গেছে।'],
  ['ঘর্ষণ না থাকলে কি হাঁটা সহজ হতো?', 'হাঁটাই যেত না। পা মাটিকে পেছনে ঠেলে, আর ঘর্ষণ তোমাকে সামনে ঠেলে। হাঁটার সময় ঘর্ষণ শত্রু নয়, ইঞ্জিন।'],
  ['লিফটের দড়ি ছিঁড়ে গেলে ওজন মাপার যন্ত্রে কত দেখাবে?', 'শূন্য। যন্ত্র ওজন মাপে না, মাপে তুমি তাকে কতটা চাপছ। দুজনেই একসাথে পড়লে কোনো চাপ থাকে না।'],
  ['আজ রাতে যে তারাটা দেখছ, সেটা কি এখনো আছে?', 'নিশ্চিত করে বলা যায় না। তারার আলো আসতে বছরের পর বছর লাগে, তাই আকাশ মানে অতীত দেখা। তবে খালি চোখে দেখা প্রায় সব তারাই এত কাছে যে সেগুলো এখনো আছে বলেই ধরা যায়।'],
];

/* ১১. লগইন (Google অ্যাকাউন্ট দিয়ে)। Firebase থেকে পাওয়া তিনটা লেখা এখানে বসালেই চালু হবে।
   খালি থাকলে লগইন পেজে "লগইন শীঘ্রই চালু হবে" দেখাবে। এগুলো গোপন পাসওয়ার্ড নয়, সাইটে রাখা যায়। */
const LOGIN = {
  apiKey:     'AIzaSyCqtfIlAnmJXM5Gujmfey0pE1ck7c7zYYw',
  authDomain: 'quantum-school-91e5e.firebaseapp.com',
  projectId:  'quantum-school-91e5e',
};
