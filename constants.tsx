
import { NavItem } from './types';

export const COLORS = {
  primary: '#C41E3A', // The deep red from the logo
  secondary: '#333333',
  accent: '#F97316',
  white: '#FFFFFF',
  text: '#1F2937'
};

export const NAVIGATION: NavItem[] = [
  { title: 'Home', path: '/' },
  {
    title: 'About Us',
    path: '/about',
    subItems: [
      { title: 'About ABTMM', path: '/about/abtmm' },
      { title: 'Kanya Mandal', path: '/about/kanya-mandal' },
      { title: 'About ROHINI', path: '/about/rohini' },
      { title: 'National Committee', path: '/about/national-committee' },
      { title: 'Pillars of Strength', path: '/about/pillars' },
      { title: 'Our Branches', path: '/about/branches' },
      { title: 'Members Directory', path: '/about/directory' },
      { title: 'Awards', path: '/about/awards' },
      { title: 'Past Achievements', path: '/achievements' },
    ]
  },
  { title: 'About Terapanth', path: '/about-terapanth' },
  {
    title: 'Activities',
    path: '/activities',
    subItems: [
      {
        title: 'Adarsh Parivar Yojana',
        path: '/activities/adarsh-parivar',
        subItems: [
          { title: 'Overview', path: '/activities/adarsh-parivar' },
          { title: 'Ankuram', path: '/activities/ankuram' },
          { title: 'Baghban', path: '/activities/baghban' },
          { title: 'Parvarish', path: '/activities/parvarish' },
          { title: 'Humsafar', path: '/activities/humsafar' },
          { title: 'Samvaad', path: '/activities/samvaad' },
        ]
      },
      {
        title: 'Saksham Naari Viksit Samaj',
        path: '/activities/saksham-naari',
        subItems: [
          { title: 'Overview', path: '/activities/saksham-naari' },
          { title: 'Shri Utsav', path: '/activities/shri-utsav' },
          { title: 'Rachna', path: '/activities/rachna' },
          { title: 'Kalpataru', path: '/activities/kalpataru' },
          { title: 'Kaamdhenu', path: '/activities/kaamdhenu' },
          { title: 'Global Connect', path: '/activities/global-connect' },
          { title: 'Skill Up', path: '/activities/skill-up' },
        ]
      },
      {
        title: 'Samriddh Rastra Yojana',
        path: '/activities/samriddh-rastra',
        subItems: [
          { title: 'Overview', path: '/activities/samriddh-rastra' },
          { title: 'Srijan', path: '/activities/srijan' },
          { title: 'Aarogyam', path: '/activities/aarogyam' },
          { title: 'Niramay', path: '/activities/niramay' },
          { title: 'Rohini', path: '/activities/rohini' },
          { title: 'Prabuddha', path: '/activities/prabuddha' },
        ]
      },
      {
        title: 'Acharya Tulsi Shiksha',
        path: '/activities/shiksha',
        subItems: [
          { title: 'Overview', path: '/activities/shiksha' },
          { title: 'Tattva Gyan', path: '/activities/tattva-gyan' },
          { title: 'Terapanth Darshan', path: '/activities/terapanth-darshan' },
          { title: 'Tattva Vigya', path: '/activities/tattva-vigya' },
          { title: 'Jain Scholar', path: '/activities/jain-scholar' },
        ]
      },
      {
        title: 'Other Activities',
        path: '/activities/other',
        subItems: [
          { title: 'Past Achievements', path: '/achievements' }
        ]
      },
    ]
  },
  {
    title: 'Courses',
    path: '/courses',
    subItems: [
      {
        title: 'Our Courses',
        path: '/courses',
        subItems: [
          { title: 'SEP', path: '/activities/sep' }
        ]
      }
    ]
  },
  { title: 'Gallery', path: '/gallery' },
  { title: 'Downloads', path: '/downloads' },
  { title: 'Contact Us', path: '/contact' },
];

export const ACHIEVEMENTS = [
  {
    id: 'mahajap',
    title: 'Om Bhikshu Mahajap Anusthaan',
    impact: '146,664,450 Mantra Chants',
    description: 'A 13-day global spiritual movement uniting 47,270+ participants across 20 countries in reverence and devotion.',
    content: [
      'The Om Bhikshu Mahajap Anusthaan organised by Akhil Bhartiya Terapanth Mahila Mandal marked a significant global spiritual milestone, with millions of participants across the world joining this sacred initiative to deepen reverence and devotion towards Acharya Bhikshu. Conducted over a span of 13 days, from 5th to 17th October 2025, the Anusthaan emerged as a powerful expression of collective discipline, devotion, and spiritual unity, transcending geographical boundaries and cultural differences.',
      'The 13-day programme witnessed the dedicated participation of approximately 509 Munis & Sadhvis and nearly 47,270 members across 20 countries worldwide. Within India, the programme extended to 25 states and as the culmination of these unified efforts, an extraordinary total of 146,664,450 mantra chants were completed.',
      'A defining highlight of the Anusthaan occurred on its 13th day, when the chanting ceremony was conducted in Ahmedabad under the divine guidance and spiritual presence of Acharya Shri Mahashramanji.',
      'Overall, the Om Bhikshu Mahajap Anusthaan stood not merely as a religious observance, but as a structured global spiritual movement—promoting inner transformation, collective harmony, and a shared aspiration for peace and well-being across nations.'
    ],
    stats: [
      { label: 'Total Jap Chants', value: '14,66,64,450', icon: '📿' },
      { label: 'Participants', value: '47,270+', icon: '👥' },
      { label: 'Munis & Sadhvis', value: '509+', icon: '🙏' },
      { label: 'Countries Reach', value: '20', icon: '🌍' },
      { label: 'States (India)', value: '25', icon: '📍' },
      { label: 'Shakha Mandals', value: '470', icon: '🏛️' }
    ],
    image: '/achievements/om bhikshu mahajap.jpeg',
    date: '5th - 17th Oct 2025',
    path: '/achievements/mahajap'
  },
  {
    id: 'oral-health',
    title: 'India Book of Records',
    impact: '21,000+ Health Kits',
    description: 'ABTMM entered the India Book of Records for the "Largest Oral Health Drive", distributing hygiene kits to over 21,000 school children across Delhi in a single day, promoting dental hygiene and awareness.',
    image: '/record/Main.jpeg',
    gallery: [
      '/record/WhatsApp Image 2026-01-08 at 6.26.20 PM (1).jpeg',
      '/record/WhatsApp Image 2026-01-08 at 6.26.21 PM (1).jpeg',
      '/record/WhatsApp Image 2026-01-08 at 6.26.22 PM.jpeg'
    ],
    path: '/achievements/oral-health'
  },
  {
    id: 'amitabh-bachchan',
    title: 'Memento to Amitabh Bachchan',
    impact: 'National Recognition',
    description: 'Presented the Acharya Bhikshu Trishatabdi Memento to the legendary actor, highlighting ABTMM’s social commitment.',
    image: '/achievements/memento_award_achievement.png',
    path: '/achievements/memento'
  },
  {
    id: 'navanhik',
    title: 'Navanhik Adhyatmik Anushthan',
    impact: '600+ Daily Participants',
    description: 'A 9-day spiritual journey of sadhana and faith, culminating in soulful performances by renowned artists.',
    image: '/Carousel/3.jpg',
    path: '/achievements/navanhik'
  },
  {
    id: 'sammelan',
    title: 'Shraddha Virat Mahila Sammelan',
    impact: '1500+ Empowered Women',
    description: 'A vibrant celebration of faith and women’s collective strength at Siriyari, inaugurated by national leaders.',
    image: '/activities/Shraddha/shraddha cover image.jpeg',
    gallery: [
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.55 PM.jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.56 PM (1).jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.56 PM.jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.57 PM (1).jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.57 PM (2).jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.57 PM.jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.58 PM (1).jpeg',
      '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.58 PM.jpeg'
    ],
    date: 'Dec 2025',
    path: '/achievements/sammelan'
  },
  {
    id: 'tulsi-9-vidya',
    title: 'आचार्य तुलसी संयम शताब्दी - 9 विधाओं से अभ्यर्थना',
    impact: '25,000+ Synchronized Devotees',
    description: 'A month-long reverence program celebrating Acharya Tulsi Centenary with 9 distinct spiritual observances including Jaap, Maun, and fasting.',
    image: '/Carousel/2.jpg',
    path: '/achievements/tulsi-9-vidya',
    pdfUrl: '/%E0%A4%86%E0%A4%9A%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%20%E0%A4%A4%E0%A5%81%E0%A4%B2%E0%A4%B8%E0%A5%80%20%E0%A4%B8%E0%A4%82%E0%A4%AF%E0%A4%AE%20%E0%A4%B6%E0%A4%A4%E0%A4%BE%E0%A4%AC%E0%A5%8D%E0%A4%A6%E0%A5%80%20-%209%20%E0%A4%B5%E0%A4%BF%E0%A4%A7%E0%A4%BE%E0%A4%93%E0%A4%82%20%E0%A4%B8%E0%A5%81%20%E0%A4%AF%20%E0%A4%85%E0%A4%AD%E0%A5%8D%E0%A4%AF%E0%A4%B0%E0%A5%8D%E0%A4%A5%E0%A4%A8%E0%A4%BE.pdf'
  },
  {
    id: 'tulsi-pariyojana',
    title: 'Acharya Tulsi Pariyojana',
    impact: '20+ Years of Educational Excellence',
    description: 'A transformative educational scheme launched in 2001 to promote Jainology and spiritual wisdom through structured examinations and courses.',
    content: [
      'Launched in 2001 with the blessings of Acharya Shri Mahapragyaji, the Acharya Tulsi Shiksha Pariyojana stands as a cornerstone of ABTMM’s educational initiatives. This scheme was envisioned to simplify and propagate the profound teachings of Jain philosophy and the Terapanth tradition to women across the globe.',
      'Over the past two decades, the program has evolved from a basic certificate course into a comprehensive academic framework offering degrees like Tattva Pracheta and Terapanth Pracheta. It currently operates through 92 study centres nationwide, providing a structured 6-year curriculum that includes Tattva Gyan, Terapanth Darshan, and specialized Jain Scholar courses.',
      'The pariyojana has successfully integrated modern learning tools, including interactive board games like "Karm Ghaati-Aghaati" and English pictorial videos, making spiritual education accessible to a younger, global audience. It continues to be a vibrant movement of intellectual and spiritual empowerment.'
    ],
    stats: [
      { label: 'Study Centres', value: '92', icon: '🏫' },
      { label: 'Years of Excellence', value: '23+', icon: '⏳' },
      { label: 'Courses Offered', value: '4 Main Tracks', icon: '📚' },
      { label: 'Global Reach', icon: '🌐', value: 'Digital Access' }
    ],
    image: '/activities/Acharya Tulsi.jpeg',
    date: 'Since 2001',
    path: '/activities/shiksha'
  }
];

export const ONGOING_ACTIVITIES = [
  {
    id: 'adarsh-parivar',
    title: 'Adarsh Parivar Yojana',
    description: 'Transforming families through value-based education and spiritual bonding across all our branches.',
    image: '/activities/AdarshParivarYojna logo.png',
    path: '/activities/adarsh-parivar'
  },
  {
    id: 'saksham-naari',
    title: 'Saksham Naari Viksit Samaj',
    description: 'Specialized skill development and financial independence workshops for women in urban and rural areas.',
    image: '/activities/Saksham Nari Viksit Samaj Yojana.jpeg',
    path: '/activities/saksham-naari'
  },
  {
    id: 'shiksha',
    title: 'Acharya Tulsi Shiksha Pariyojana',
    description: 'Empowering girls through structured Jain education, including Tattva Gyan and Jain Scholar programs.',
    image: '/activities/Acharya Tulsi.jpeg',
    path: '/activities/shiksha'
  },
  {
    id: 'sep',
    title: 'Spiritual Enhancement Program',
    description: 'A 90-day online certificate course by JVBI Ladnun, exploring Jain philosophy and Terapanth tradition through 6 curated modules.',
    image: '/courses/Spiritual Enhancement Program.jpg',
    path: '/activities/sep'
  },
  {
    id: 'upanishad',
    title: 'Upanishad (Kanya Mandal)',
    description: 'Intergenerational bonding initiative where girls visit elders to learn empathy, respect, and compassion through close interaction.',
    image: '/Carousel/5.jpg',
    path: '/activities/upanishad'
  },
  {
    id: 'ankuram',
    title: 'Ankuram (Garbh Shishu Sanskar)',
    description: 'Nurturing Conscious Motherhood – An online programme guiding 1,500+ expecting mothers through pregnancy with peace, awareness, and positivity.',
    image: '/ankuram.jpeg',
    impact: '1,500+ Participants',
    date: 'Launched: 28 Sept 2025',
    content: [
      'With the divine blessings of Gurudev Acharya Shri Mahashraman and Sadhvi Pramukha Shri Vishrutvibhaji, this sacred initiative was launched on 28th September 2025 by the Akhil Bhartiya Terapanth Mahila Mandal, under the able leadership of Suman Ji Nahata.',
      'Since its inception, more than 1,500 expecting mothers have become part of this journey, and the online sessions continue to guide, inspire, and uplift women across the country.',
      'Garbh Shishu Sanskar is the art of shaping life at its very foundation. It focuses on nurturing the child through a mother\'s thoughts, emotions, values, prayers, and conscious living during the most delicate and transformative phase of motherhood.',
      'This online training programme is thoughtfully designed for mothers-to-be and women preparing for motherhood. The purpose is to help women experience a pregnancy filled with peace, awareness, and positivity, enabling them to raise a child who is sanskari, sanskritik, emotionally resilient, and intellectually bright.',
      'Through guided sessions, mothers are encouraged to cultivate calmness, clarity, and confidence, creating a nurturing and harmonious environment that supports the child\'s holistic development from the earliest stages of life.',
      'This programme is a step towards conscious motherhood, where values take root early and character is gently shaped with care, devotion, and mindfulness.'
    ],
    stats: [
      { label: 'Participants', value: '1,500+', icon: '👶' },
      { label: 'Launch Date', value: '28 Sept 2025', icon: '📅' },
      { label: 'Programme Type', value: 'Online', icon: '💻' },
      { label: 'Status', value: 'Ongoing', icon: '✨' }
    ],
    whatsappLink: 'https://chat.whatsapp.com/LQiEeemGIf43wYEfzRKabq?mode=wwt',
    speakers: [
      {
        name: 'Dr. Deepika Jain',
        image: 'https://share.google/SgDMsLq7lzFFxW4Zw',
        role: 'Expert Speaker'
      },
      {
        name: 'Dr. Sonal Jain Jayaswal',
        image: 'https://share.google/9tjr5e2eoq2afwaz',
        role: 'Expert Speaker'
      }
    ],
    path: '/activities/ankuram'
  },
  {
    id: 'skill-up',
    title: 'Skill Up: Craft to Career',
    description: 'Transforming talent into careers through writing, voice-over, and mental wellness workshops.',
    image: '/activities/Skill Up_Alpha.png',
    path: '/activities/skill-up'
  }
];

export const UPCOMING_ACTIVITIES = [
  {
    id: 'arogyam',
    title: 'Project Arogyam',
    description: 'National initiative for Cervical Cancer awareness and early detection through free Pap smear tests.',
    image: '/activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM.jpeg',
    gallery: [
      '/activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM (1).jpeg',
      '/activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.23 PM.jpeg',
      '/activities/AAROGYAM/WhatsApp Image 2026-01-08 at 6.26.24 PM (1).jpeg'
    ],
    date: 'Launch: Feb 4',
    path: '/activities/arogyam'
  },
  {
    id: 'humsafar',
    title: 'Humsafar',
    description: 'A relationship enrichment initiative focused on building stronger marriages and families.',
    image: '/activities/Humsafar/WhatsApp Image 2026-01-08 at 6.36.32 PM.jpeg',
    date: 'Coming Soon',
    path: '/activities/humsafar'
  }
];
