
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
          { title: 'Parvarish', path: '/activities/parvarish' },
          { title: 'Humsafar', path: '/activities/humsafar' },
          { title: 'Samvaad', path: '/activities/samvaad' },
          { title: 'Baghban', path: '/activities/baghban' },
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
      { title: 'Other Activities', path: '/activities/other' },
    ]
  },
  { title: 'Courses', path: '/courses' },
  { title: 'Gallery', path: '/gallery' },
  { title: 'Downloads', path: '/downloads' },
  { title: 'Contact Us', path: '/contact' },
];

export const ACHIEVEMENTS = [
  {
    id: 'mahajap',
    title: 'Om Bhikshu Mahajap Anusthaan',
    impact: '146M+ Mantra Chants',
    description: 'A global spiritual milestone with 47,270+ participants across 20 countries, uniting the world in prayer and devotion.',
    image: '/achievements/spiritual_mahajap_achievement.png',
    date: 'Oct 2025',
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
    image: '/activities/Shraddha/WhatsApp Image 2026-01-08 at 6.30.12 PM.jpeg',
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
    description: 'A 90-day online certificate course introducing the foundations of Jainism and Terapanth tradition.',
    image: '/Carousel/4.jpg',
    path: '/activities/sep'
  },
  {
    id: 'upanishad',
    title: 'Upanishad (Kanya Mandal)',
    description: 'Intergenerational bonding initiative where girls visit elders to learn empathy and values.',
    image: '/Carousel/5.jpg',
    path: '/activities/upanishad'
  },
  {
    id: 'ankuram',
    title: 'Ankuram (Garbh Shishu Sanskar)',
    description: 'Nurturing conscious motherhood with over 1,500 expecting mothers participating in spiritual guidance.',
    image: '/activities/AdarshParivarYojna logo.png',
    path: '/activities/ankuram'
  }
];

export const UPCOMING_ACTIVITIES = [
  {
    id: 'samriddh-rastra',
    title: 'Samriddh Rastra Yojana',
    description: 'A comprehensive national initiative focused on societal development and community welfare.',
    image: '/activities/Samriddh Rastra Yojana.jpeg',
    date: 'Coming Soon',
    path: '/activities/samriddh-rastra'
  },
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
