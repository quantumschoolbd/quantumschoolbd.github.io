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
  whatsapp:'',   // username-এর পুরো লিংক
  email:   '',
};

/* টাকা পাঠানোর নম্বর। খালি থাকলে ছাত্রকে Facebook পেজে নক দিয়ে নম্বর নিতে বলা হয় */
const PAY = '';

/* ৩. নোট (ফ্রি)। link-এ Drive লিংক, অথবা আপলোড করা PDF-এর নাম */
const NOTES = [
  { title: 'Rotational Motion', topic: 'Mechanics', about: 'দৃঢ় বস্তু কী, কীভাবে ঘোরে, আর কেন। ছবিসহ বাংলা নোট, পাঁচ পাতা। বাকি অংশ লেখা চলছে।', link: 'https://drive.google.com/file/d/1tsaeGbOIdGzmqybwCMGQiiStaMUDjgQU/view' },
];

/* ৪. ইবুক (পেইড)। নমুনা:
  { title: 'বইয়ের নাম', about: 'বইয়ে কী আছে', price: '১৫০ টাকা', cover: 'ebook-1.jpg', form: '' },
  form খালি রাখলে উপরের FORMS.ebook লিংকটা ব্যবহার হবে। cover খালি রাখলে আঁকা মলাট দেখাবে। */
const EBOOKS = [
  { title: 'SSC Physics', about: 'নবম-দশম শ্রেণির পদার্থবিজ্ঞান, অধ্যায় ধরে। প্রতিটা টপিকের লেখার ভেতরেই সিমুলেশন। গতি, বল আর কাজ-ক্ষমতা-শক্তি অধ্যায় তৈরি। বাকিগুলো একে একে আসবে।', info: '১৩ অধ্যায়', cover: 'ebook-ssc.jpg', open: '#ssc' },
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

/* ৬. কনটেস্ট। id থাকলে সেটা সাইটেই হয় (প্রশ্ন .qsb ফাইলে, Admin পেজ থেকে তোলা)। বাইরের ফর্মে হলে নমুনা:
  { title: 'কনটেস্টের নাম', date: '১৫ জানুয়ারি ২০২৭, রাত ৮টা', about: 'কারা অংশ নিতে পারবে, কী কী থাকবে', form: '', result: '' },
  কনটেস্ট শেষ হলে result-এ ফলাফলের লিংক দাও, তখন সেটা "আগের কনটেস্ট"-এ চলে যাবে। */
const CONTEST_ON = false;   /* কনটেস্ট এখন সাইটে লুকানো। চালু করতে false-এর জায়গায় true লেখো। */
const CONTESTS = !CONTEST_ON ? [] : [
  { id: 'ny2027', title: 'Happy New Year Contest 2027', sub: 'Quantum School-এর ১ম ফিজিক্স কনটেস্ট',
    start: '2026-12-25T00:00:00+06:00', end: '2027-01-26T00:00:00+06:00',
    date: '২৫ ডিসেম্বর ২০২৬ থেকে ২৫ জানুয়ারি ২০২৭', opens: '২৫ ডিসেম্বর, রাত ১২টা',
    about: '৮টা প্রশ্ন, মুখস্থ সূত্র নয়, ভাবনা দিয়ে সমাধান। সবার জন্য খোলা, বিনামূল্যে।',
    rules: ['মোট ৮টা প্রশ্ন, প্রতিটায় ১ নম্বর। ভুল উত্তরে নম্বর কাটা যায় না।', 'সময় ২৫ জানুয়ারি রাত ১১:৫৯ পর্যন্ত। তার আগে যখন খুশি উত্তর দাও।', 'একটা Gmail দিয়ে একবারই জমা দেওয়া যায়। জমা দেওয়ার পর বদলানো যাবে না।', 'নম্বর সমান হলে যে আগে জমা দিয়েছে, সে এগিয়ে থাকবে।', 'নিজে ভেবে করো। ফলাফল আর সমাধান কনটেস্ট শেষে এই পেজেই পাবে।'] },
];

/* ৭. Manim অ্যানিমেশন। সবগুলো Animation পেজে দেখায়। image আর link থাকলে প্রথম চারটা প্রথম পেজের Latest on YouTube-এও আসে।
   clip: 'anim-area' মানে anim-area.mp4 (ভিডিও) আর anim-area.jpg (ছবি), দুটোই GitHub-এ থাকতে হবে।
   link: পুরো YouTube ভিডিও, না থাকলে '' */
const ANIMS = [
  { clip: 'anim-fourier', title: 'ঘুরন্ত বৃত্ত দিয়ে ‘ক’ লেখা', about: '৯০টা বৃত্ত, একটার মাথায় আরেকটা। প্রতিটা নিজের সমান বেগে শুধু ঘুরছে, তবু শেষ বিন্দুটা ‘ক’ লিখে ফেলে। এটাই ফুরিয়ার সিরিজ।', time: '', link: '' },
  { clip: 'anim-area', image: 'video-1.jpg', title: 'y অক্ষের সাপেক্ষে ক্ষেত্রফল নির্ণয়', about: 'সরু সরু আড়াআড়ি ফালি যোগ করতে করতে পুরো ক্ষেত্রফল। যোগফল গিয়ে থামে ৪.৫-এ।', time: '৫:২০', link: 'https://www.youtube.com/watch?v=ZkTGKYorZ0g' },
  { clip: 'anim-charge', image: 'video-2.jpg', title: 'চৌম্বকক্ষেত্রে চার্জ কোন পথে চলে?', about: 'বল সবসময় বেগের সাথে লম্ব। তাই দ্রুতি বদলায় না, শুধু দিক বদলায়, আর পথটা হয় সর্পিল।', time: '২০:২৬', link: 'https://www.youtube.com/watch?v=fvzI2nGUC50' },
  { clip: 'anim-poynting', image: 'video-3.jpg', title: 'পয়েন্টিং ভেক্টর: আলো কীভাবে শক্তি বয়ে আনে?', about: 'তড়িৎক্ষেত্র আর চৌম্বকক্ষেত্র একে অন্যের সাথে লম্ব। শক্তি চলে দুটোরই লম্ব দিকে, সবুজ তীর বরাবর।', time: '২৩:০৪', link: 'https://www.youtube.com/watch?v=R4h23GKpxbM' },
  { clip: 'anim-period', image: 'video-6.jpg', title: 'স্থানিক ও কালিক পর্যাবৃত্ত', about: 'তরঙ্গ একই চেহারা ফেরত আনে দুইভাবে: জায়গা বদলালে λ পরপর, আর সময় গেলে T পরপর।', time: '২৫:৫৪', link: 'https://www.youtube.com/watch?v=aceDlSEOV_A' },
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

/* ৯. আমাদের টিম: ভাগ, নাম, পরিচয়, পোর্টফোলিও বা Facebook লিংক (না থাকলে ''), ছবির ফাইলের নাম।
   ছবি GitHub-এ এই নামে তুললেই দেখাবে, না থাকলে নামের প্রথম অক্ষর দেখাবে */
const TEAM = [
  ['Initiators', 'Hasnat Mohammad Nayeem', 'Theoretical Physics, University of Dhaka', 'https://hmdnayeem.github.io', 'team-1.jpg'],
  ['Initiators', 'Golam Ishtiak', 'Physics, Nanyang Technological University, Singapore', 'https://ishtiakk.github.io/', 'team-2.jpg'],
  ['Initiators', 'Golam Kibria Tarafdar', 'Civil Engineering, BUET', '', 'team-3.jpg'],
  ['Contributors', 'Serazus Salekin Samin', 'Physics, Nanyang Technological University, Singapore', 'https://web.facebook.com/Serazus.Salekin.Samin', 'team-4.jpg'],
  ['Contributors', 'Sumit Roy', 'Physics, University of Dhaka', '', 'team-5.jpg'],
  ['Contributors', 'Ahnaf Tahmid', 'CSE, University of Dhaka', '', 'team-6.jpg'],
];

/* সপ্তাহের সমস্যা (Problem of the Week)। নতুনটা সবার উপরে বসাও, পুরোনোগুলো "আগের সমস্যা" বোতামে থাকবে।
   image: প্রশ্নের ছবির ফাইলের নাম (ছবিটাও GitHub-এ তুলতে হবে)। answer: ঠিক উত্তরটা কত নম্বর, ১ থেকে গোনা।
   options খালি [] রাখলে শুধু "সমাধান দেখাও" বোতাম আসবে */
const PROBLEMS = [
  { title: 'পঞ্চভুজ বনাম তারা',
    text: ['দুটো সুষম পঞ্চভুজ। ১ নম্বরে পাঁচটা সমান রোধের তার বসানো পাঁচ বাহু বরাবর। ২ নম্বরে পাঁচটা সমান রোধের তার পাঁচ কর্ণ বরাবর, তাই একটা তারা হয়েছে। তারগুলো অন্তরিত, জোড়া শুধু শীর্ষে।',
           'পাশাপাশি দুই শীর্ষের মধ্যে তুল্য রোধ দুই বর্তনীতে সমান, মানে R(AB) = R(PQ)। তাহলে কর্ণের দুই মাথার মধ্যে তুল্য রোধ কোনটায় বেশি, R(AC) নাকি R(PR)? কত গুণ?'],
    image: 'problem-1.svg', alt: 'বামে পঞ্চভুজ ABCDE, পাঁচ বাহু বরাবর তার। ডানে তারা PQRST, পাঁচ কর্ণ বরাবর তার।',
    options: ['১ নম্বরে, ৫/৪ গুণ', '২ নম্বরে, ৯/৪ গুণ', '২ নম্বরে, ৫/৪ গুণ', '১ নম্বরে, ৯/৪ গুণ', 'কোনোটাই নয়'], answer: 4,
    solution: ['তারাটাকে টেনে খুললে সেটাও পাঁচ তারের একটা বন্ধ বলয়: P, S, Q, T, R, আবার P। দুটো বর্তনীর গঠন তাই একই, শুধু শীর্ষের ক্রম আলাদা।',
      '১ নম্বরের প্রতিটা তারের রোধ r, ২ নম্বরের s ধরি। A থেকে B একটা তার, অন্য পথে চারটা: R(AB) = r × 4r / 5r = 4r/5। P থেকে Q দুটো তার, অন্য পথে তিনটা: R(PQ) = 2s × 3s / 5s = 6s/5।',
      'দুটো সমান, তাই 4r/5 = 6s/5, মানে s = 2r/3।',
      'এবার কর্ণ। A থেকে C দুটো তার, অন্য পথে তিনটা: R(AC) = 6r/5। কিন্তু P থেকে R মাত্র একটা তার: R(PR) = 4s/5 = 8r/15।',
      'ভাগ করলে R(AC) / R(PR) = (6/5) ÷ (8/15) = 9/4। তাই ১ নম্বর বর্তনীতে রোধ বেশি, ৯/৪ গুণ।'] },
];

/* ১১. লগইন (Google অ্যাকাউন্ট দিয়ে)। Firebase থেকে পাওয়া তিনটা লেখা এখানে বসালেই চালু হবে।
   খালি থাকলে লগইন পেজে "লগইন শীঘ্রই চালু হবে" দেখাবে। এগুলো গোপন পাসওয়ার্ড নয়, সাইটে রাখা যায়। */
const LOGIN = {
  apiKey:     'AIzaSyCqtfIlAnmJXM5Gujmfey0pE1ck7c7zYYw',
  authDomain: 'quantum-school-91e5e.firebaseapp.com',
  projectId:  'quantum-school-91e5e',
};
