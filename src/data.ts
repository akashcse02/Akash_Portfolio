export type Project = {
  number: string
  title: string
  titleBn: string
  subtitle: string
  subtitleBn: string
  category: string
  categoryBn: string
  description: string
  descriptionBn: string
  stack: string[]
  features: string[]
  featuresBn: string[]
  image: string
  status: string
  statusBn: string
  challenge: string
  challengeBn: string
  approach: string
  approachBn: string
  architecture: string[]
  role: string
  roleBn: string
  repository?: string
}

export const projects: Project[] = [
  {
    number: '01', title: 'PUB Bus Tracer', titleBn: 'PUB বাস ট্রেসার',
    subtitle: 'Smart University Bus Tracking System', subtitleBn: 'স্মার্ট ইউনিভার্সিটি বাস ট্র্যাকিং সিস্টেম',
    category: 'Final Year Project', categoryBn: 'ফাইনাল ইয়ার প্রজেক্ট',
    description: 'A full-stack university transport platform that brings GPS-based bus location updates, route operations and role-based access into one bilingual experience.',
    descriptionBn: 'GPS-ভিত্তিক বাসের অবস্থান, রুট পরিচালনা এবং আলাদা ব্যবহারকারী ভূমিকা নিয়ে তৈরি একটি পূর্ণাঙ্গ বিশ্ববিদ্যালয় পরিবহন প্ল্যাটফর্ম।',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'ESP32', 'NEO-6M GPS'],
    features: ['ESP32 + NEO-6M GPS location updates to the server.', 'Four roles: Admin, Student, Teacher and Driver.', 'Route, schedule, user and site-content management.', 'Email OTP verification, social login and driver trip controls.', 'Bangla/English interface and SMS alerts.'],
    featuresBn: ['ESP32 ও NEO-6M GPS দিয়ে সার্ভারে লোকেশন পাঠানো।', 'চারটি ভূমিকা: Admin, Student, Teacher ও Driver।', 'রুট, সময়সূচি, ব্যবহারকারী ও সাইট কনটেন্ট ব্যবস্থাপনা।', 'Email OTP, social login এবং driver trip controls।', 'বাংলা/ইংরেজি ইন্টারফেস ও SMS alert।'],
    image: '/assets/previews/pub-bus-tracer.svg', status: 'Final year project', statusBn: 'ফাইনাল ইয়ার প্রজেক্ট',
    challenge: 'University transport information needs to be accessible to students and staff, while drivers and administrators need tools to coordinate trips and routes.',
    challengeBn: 'বিশ্ববিদ্যালয়ের পরিবহন তথ্য শিক্ষার্থী ও কর্মীদের কাছে সহজে পৌঁছানো এবং চালক ও প্রশাসনের জন্য রুট ও ট্রিপ সমন্বয়ের ব্যবস্থা করা।',
    approach: 'A bilingual web application backed by a Node/Express API and MongoDB, with GPS hardware sending location updates and role-specific interfaces for each user type.',
    approachBn: 'Node/Express API ও MongoDB-ভিত্তিক দ্বিভাষিক ওয়েব অ্যাপ; GPS হার্ডওয়্যার লোকেশন পাঠায় এবং প্রতিটি ব্যবহারকারীর জন্য আলাদা ইন্টারফেস থাকে।',
    architecture: ['React + Vite frontend', 'Node.js + Express REST API', 'MongoDB data layer', 'Socket.IO real-time updates', 'ESP32 + NEO-6M GPS device'],
    role: 'Academic project / Full-stack implementation', roleBn: 'একাডেমিক প্রজেক্ট / Full-stack implementation',
  },
  {
    number: '02', title: 'Pundra Bus Tracker', titleBn: 'পুন্ড্রা বাস ট্র্যাকার',
    subtitle: 'Native Android Application', subtitleBn: 'নেটিভ অ্যান্ড্রয়েড অ্যাপ্লিকেশন',
    category: 'Android Application', categoryBn: 'অ্যান্ড্রয়েড অ্যাপ্লিকেশন',
    description: 'A companion Android experience for the Pundra University transport ecosystem, designed around role-based access and a clean mobile tracking interface.',
    descriptionBn: 'পুন্ড্রা ইউনিভার্সিটির পরিবহন ব্যবস্থার জন্য role-based access ও সহজ tracking interface-সহ একটি Android অ্যাপ।',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room Database', 'Gemini API'],
    features: ['Native Android application for university users.', 'Role-based access for students, teachers, drivers and admins.', 'MVVM architecture with Room local database.', 'Simulated GPS tracking and Gemini API integration.'],
    featuresBn: ['বিশ্ববিদ্যালয়ের ব্যবহারকারীদের জন্য নেটিভ Android অ্যাপ।', 'শিক্ষার্থী, শিক্ষক, চালক ও Admin-এর আলাদা access।', 'Room local database-সহ MVVM architecture।', 'Simulated GPS tracking ও Gemini API integration।'],
    image: '/assets/previews/pundra-bus-tracker.svg', status: 'Android app', statusBn: 'অ্যান্ড্রয়েড অ্যাপ',
    challenge: 'Provide a mobile-first companion to the university bus tracking experience with clear role-based screens and local data support.',
    challengeBn: 'বিশ্ববিদ্যালয়ের বাস ট্র্যাকিংয়ের জন্য role-based screen ও local data support-সহ mobile-first অভিজ্ঞতা তৈরি করা।',
    approach: 'A native Kotlin app using Jetpack Compose for UI, MVVM for separation of concerns and Room for local persistence.',
    approachBn: 'UI-এর জন্য Jetpack Compose, architecture-এর জন্য MVVM এবং local data রাখার জন্য Room ব্যবহার করে Kotlin-এ তৈরি।',
    architecture: ['Kotlin application', 'Jetpack Compose UI', 'MVVM architecture', 'Room local database', 'Gemini API integration'],
    role: 'Android application development', roleBn: 'Android application development',
  },
  {
    number: '03', title: 'RangBazaar', titleBn: 'রংবাজার',
    subtitle: 'Multi-Category Marketplace', subtitleBn: 'মাল্টি-ক্যাটাগরি মার্কেটপ্লেস',
    category: 'Full-Stack Web', categoryBn: 'ফুল-স্ট্যাক ওয়েব',
    description: 'A colourful buy-and-sell marketplace with dedicated buyer and seller experiences, product management and bilingual navigation.',
    descriptionBn: 'Buyer ও Seller-এর জন্য আলাদা অভিজ্ঞতা, পণ্য ব্যবস্থাপনা এবং দ্বিভাষিক navigation-সহ একটি marketplace।',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'JWT', 'react-i18next'],
    features: ['Separate buyer and seller roles.', 'Product listing and management (CRUD).', 'Category-wise product browsing.', 'Responsive interface with Bangla/English language switcher.'],
    featuresBn: ['Buyer ও Seller-এর আলাদা role।', 'Product listing ও CRUD management।', 'Category অনুযায়ী পণ্য ব্রাউজিং।', 'বাংলা/ইংরেজি language switcher-সহ responsive UI।'],
    image: '/assets/previews/rangbazaar.svg', status: 'Web application', statusBn: 'ওয়েব অ্যাপ্লিকেশন',
    challenge: 'Organize a multi-category marketplace so buyers can discover products and sellers can manage their own listings.',
    challengeBn: 'Buyer যেন সহজে পণ্য খুঁজতে পারে এবং Seller যেন নিজের listing পরিচালনা করতে পারে—এমন marketplace তৈরি করা।',
    approach: 'A React frontend with a Node/Express backend, JWT-based account flows and a bilingual interface.',
    approachBn: 'React frontend, Node/Express backend, JWT-based account flow এবং দ্বিভাষিক interface।',
    architecture: ['React + Vite frontend', 'Node.js + Express backend', 'JWT authentication', 'Product CRUD', 'react-i18next localisation'],
    role: 'Full-stack web project', roleBn: 'Full-stack web project',
  },
  {
    number: '04', title: 'Thikana (ঠিকানা)', titleBn: 'ঠিকানা',
    subtitle: 'Property Marketplace, Bangladesh', subtitleBn: 'বাংলাদেশের প্রপার্টি মার্কেটপ্লেস',
    category: 'Web Project', categoryBn: 'ওয়েব প্রজেক্ট',
    description: 'A property discovery concept for houses, flats, hotels and land, with location-based search and animated property cards.',
    descriptionBn: 'বাড়ি, ফ্ল্যাট, হোটেল ও জমির জন্য location-based search এবং animated property card-সহ একটি property discovery concept।',
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: ['Buy, sell and rent listings for houses, flats, hotels and land.', 'Division → City → Area cascading search.', 'Animated property cards and responsive layout.'],
    featuresBn: ['বাড়ি, ফ্ল্যাট, হোটেল ও জমি কেনা, বিক্রি ও ভাড়ার listing।', 'বিভাগ → শহর → এলাকা ভিত্তিক cascading search।', 'Animated property card ও responsive layout।'],
    image: '/assets/previews/thikana.svg', status: 'Web project', statusBn: 'ওয়েব প্রজেক্ট',
    challenge: 'Make property discovery easier by grouping different property types and narrowing results through location.',
    challengeBn: 'বিভিন্ন ধরনের property এক জায়গায় এনে location অনুযায়ী ফলাফল সংকুচিত করে খোঁজা সহজ করা।',
    approach: 'A responsive browser-based interface built with HTML, CSS and JavaScript, using a cascading location selection pattern.',
    approachBn: 'HTML, CSS ও JavaScript দিয়ে তৈরি responsive interface এবং cascading location selection pattern।',
    architecture: ['HTML structure', 'CSS responsive layout', 'JavaScript interactions', 'Division / City / Area selection'],
    role: 'Frontend web project', roleBn: 'Frontend web project',
  },
  {
    number: '05', title: 'AM Chat Love', titleBn: 'AM Chat Love',
    subtitle: 'Social Media Platform', subtitleBn: 'সোশ্যাল মিডিয়া প্ল্যাটফর্ম',
    category: 'In Development', categoryBn: 'উন্নয়নাধীন',
    description: 'An in-progress social platform concept focused on sharing, community interactions and messaging.',
    descriptionBn: 'Post sharing, community interaction এবং messaging-কেন্দ্রিক একটি চলমান social platform concept।',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['User authentication.', 'Post uploads, likes, comments and favourites.', 'Messaging and chat experience.'],
    featuresBn: ['User authentication।', 'Post upload, like, comment ও favourite।', 'Messaging ও chat experience।'],
    image: '/assets/previews/am-chat-love.svg', status: 'In development', statusBn: 'উন্নয়নাধীন',
    challenge: 'Bring common social interactions into a single platform concept while keeping the product modular for ongoing development.',
    challengeBn: 'চলমান development-এর উপযোগী modular structure রেখে সাধারণ social interaction এক platform-এ আনা।',
    approach: 'A React client with a Node/Express and MongoDB backend foundation. Features are described as in development, not as a completed live service.',
    approachBn: 'React client এবং Node/Express ও MongoDB backend foundation। ফিচারগুলো development-এ রয়েছে, completed live service হিসেবে দেখানো হচ্ছে না।',
    architecture: ['React frontend', 'Node.js + Express API', 'MongoDB data layer', 'Authentication and social interactions'],
    role: 'Independent project / In development', roleBn: 'Independent project / উন্নয়নাধীন',
  },
]

export const skillGroups = [
  { title: 'Frontend', note: 'Interfaces & experiences', skills: ['React', 'Vite', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Backend', note: 'Services & APIs', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Socket.IO'] },
  { title: 'Database', note: 'Data & persistence', skills: ['MongoDB', 'Firebase', 'Room Database'] },
  { title: 'Mobile', note: 'Android development', skills: ['Kotlin', 'Jetpack Compose', 'MVVM Architecture', 'Android Studio'] },
  { title: 'Integrations', note: 'Connected systems', skills: ['Google Maps API', 'Gemini API', 'react-i18next', 'IoT & GPS'] },
  { title: 'Workflow', note: 'Build & collaborate', skills: ['Git', 'GitHub', 'Responsive Design', 'Problem Solving'] },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/akashcse02' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/md-akash-islam-18a162319/' },
  { label: 'Instagram', href: 'https://www.instagram.com/akash1_official22/' },
  { label: 'Facebook', href: 'https://www.facebook.com/md.akash.islam.61460' },
  { label: 'Business Page', href: 'https://www.facebook.com/profile.php?id=61587524031940' },
  { label: 'YouTube', href: 'https://www.youtube.com/@akash_islam_Am' },
]
