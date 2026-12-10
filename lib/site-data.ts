export interface NavItem {
  label: string;
  href: string;
}

export interface FocusArea {
  id: string;
  title: string;
  heading: string;
  description: string;
  highlights: string[];
}

export interface TimelineItem {
  period: string;
  role: string;
  institution: string;
  description: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  summary: string;
  iconName:
    | 'Compass'
    | 'Layers'
    | 'Users'
    | 'BookOpen'
    | 'Cpu'
    | 'GraduationCap'
    | 'Calculator';
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  organization: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface InsightPost {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
}

export interface EventEntry {
  id: string;
  title: string;
  date: string;
  venue: string;
  description: string;
  status: 'upcoming' | 'past';
  image?: string;
  imageAlt?: string;
}

export type GalleryCategory =
  | 'All Types'
  | 'Teaching & Classroom'
  | 'Awards & Honours'
  | 'Leadership & Events'
  | 'Community & Girl-Child Advocacy'
  | 'Family & Personal';

export interface GalleryCategoryMeta {
  label: GalleryCategory;
  slug: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  thumbnail: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All Types'>;
  orientation: 'portrait' | 'landscape';
  isPlaceholder?: boolean;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-awards-digitally-fit',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.46__2__7a552904.jpeg',
    alt: 'Dr. Moses Mutua Musangi holding Digitally Fit Champion awards on stage',
    caption: 'Best Digitally Fit Teacher of the Year 2026',
    objectPosition: '50% 25%',
  },
  {
    id: 'slide-ict-mentorship',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__2__d22dfbeb.jpeg',
    alt: 'Dr. Moses Mutua Musangi mentoring learners in the ICT computer laboratory',
    caption: 'Guiding Practical Digital Literacy in Class',
    objectPosition: '50% 25%',
  },
  {
    id: 'slide-leadership-briefing',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.38__3__ea11f310.jpeg',
    alt: 'Dr. Moses Mutua Musangi in a school leadership meeting at Kasarani Group of Schools International',
    caption: 'Curriculum Leadership — Kasarani Group of Schools International',
    objectPosition: '50% 22%',
  },
  {
    id: 'slide-science-faculty',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__3__2ea34764.jpeg',
    alt: 'Dr. Moses Mutua Musangi alongside Science faculty colleagues on campus',
    caption: 'Science Faculty Collaboration & Mentorship',
    objectPosition: '50% 22%',
  },
  {
    id: 'slide-student-council',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.40__1__5169ac3e.jpeg',
    alt: 'Dr. Moses Mutua Musangi engaging with students at a Student Council leadership event',
    caption: 'Student Leadership & Civic Engagement in Nairobi',
    objectPosition: '50% 25%',
  },
  {
    id: 'slide-academic-exchange',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.39__1__50a4c7ae.jpeg',
    alt: 'Dr. Moses Mutua Musangi hosting a visiting educator at Kasarani Group of Schools',
    caption: 'Academic Exchange & Teacher Mentorship',
    objectPosition: '50% 22%',
  },
];

export const SITE_PROFILE = {
  name: 'Dr. Moses Mutua Musangi, MBS',
  shortName: 'Dr. Moses Mutua',
  title:
    'Dean of Curriculum and Digital Literacy, Kasarani Group of Schools International, Nairobi',
  tagline: 'Educationist · Researcher · Author · Leader',
  shortBio:
    'Moses Mutua is a Kenyan educationist, researcher, author, teacher and educational leader currently serving as the Dean of Curriculum at Kasarani Group of Schools International, Nairobi. He is passionate about instructional leadership, curriculum development, teacher mentorship and academic excellence. With a strong background in teaching, educational research and school leadership, he is committed to transforming education, empowering teachers, and nurturing learners to become responsible, innovative and globally competitive citizens.',
  phone: '+254 797 182 543',
  whatsappUrl: 'https://wa.me/NMMutua',
  facebookUrl: 'https://www.facebook.com/mutua.musangi',
  tiktokUrl: 'https://www.tiktok.com/@nickymoses2',
  websiteUrl: 'https://www.mosesnicky.ac.ke/',
  location: 'Nairobi, Kenya',
  copyright: 'Copyright © 2026 Dr. Moses Mutua Musangi',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Books', href: '/books' },
  { label: 'Insights', href: '/insights' },
  { label: 'Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'instructional-leadership',
    title: 'Instructional Leadership',
    heading: 'Setting Clear Academic Standards and Purposeful School Culture',
    description:
      'Instructional leadership places teaching quality and student learning at the heart of every school decision. By aligning classroom practice, assessment feedback, and departmental coordination, schools build measurable academic momentum.',
    highlights: [
      'Structured classroom observation and constructive instructional coaching',
      'Data-informed academic tracking across primary and junior secondary cohorts',
      'Collaborative departmental leadership focused on measurable learner growth',
    ],
  },
  {
    id: 'curriculum-development',
    title: 'Curriculum Development',
    heading: 'Designing Coherent, Future-Ready Learning Pathways',
    description:
      'Effective curriculum design bridges national educational standards with real-world inquiry and competence. As Dean of Curriculum, Dr. Mutua leads cohesive planning across subjects so every learner builds deep conceptual mastery.',
    highlights: [
      'Competency-aligned scheme and lesson architecture across departments',
      'Cross-curricular integration connecting Mathematics, Science, and technology',
      'Continuous curriculum review informed by classroom evidence and educational research',
    ],
  },
  {
    id: 'teacher-mentorship',
    title: 'Teacher Mentorship',
    heading: 'Empowering Educators to Lead With Confidence and Rigor',
    description:
      'Strong schools grow out of supported, reflective teachers. Drawing from years as a classroom teacher, Head of Science, Headteacher, and Dean, Dr. Mutua mentors educators to refine pedagogy and step into leadership.',
    highlights: [
      'One-on-one mentorship for early-career teachers and aspiring school leaders',
      'Peer-learning workshops on classroom delivery and learner engagement',
      'Building resilient professional communities committed to lifelong growth',
    ],
  },
  {
    id: 'digital-literacy',
    title: 'Digital Literacy',
    heading: 'Integrating Responsible Technology and AI Readiness in Learning',
    description:
      'Recognized as the Best Digitally Fit Teacher of the Year 2026, Dr. Mutua champions practical digital fluency for both teachers and students—ensuring technology deepens critical thinking rather than serving as a distraction.',
    highlights: [
      'Practical ICT and digital competence integration across everyday subjects',
      'Teacher readiness in modern digital tools and responsible AI literacy',
      'Preparing Kenyan learners for an interconnected, innovation-driven world',
    ],
  },
  {
    id: 'academic-excellence',
    title: 'Academic Excellence',
    heading: 'Nurturing Responsible, Innovative, and Globally Competitive Citizens',
    description:
      'Academic excellence is never an accident; it is the fruit of disciplined habits, ethical character, and high expectations. From Class Eight Mathematics and Science classrooms to international school leadership, excellence remains the constant benchmark.',
    highlights: [
      'Rigorous foundational grounding in Mathematics and Science',
      'Holistic learner development blending intellectual discipline and leadership',
      'Sustained culture of accountability, resilience, and scholarly ambition',
    ],
  },
];

export const CAREER_TIMELINE: TimelineItem[] = [
  {
    period: 'University Years',
    role: 'Classroom Teacher — Class Eight Mathematics & Science',
    institution: 'Moi University Studies · PCEA Faith Academy, Gilgil',
    description:
      'Began his teaching career while pursuing university studies at Moi University, stepping into the classroom at PCEA Faith Academy in Gilgil to teach Class Eight Mathematics and Science.',
  },
  {
    period: 'Early Leadership',
    role: 'Deputy Headteacher',
    institution: 'Early Career School Leadership',
    description:
      'Demonstrated strong administrative acumen and commitment to instructional standards early on, rising to serve as Deputy Headteacher.',
  },
  {
    period: 'December 2016',
    role: 'University Graduation',
    institution: 'Moi University',
    description:
      'Formally graduated in December 2016, grounding years of hands-on classroom practice in formal academic scholarship.',
  },
  {
    period: 'Age 24',
    role: 'Headteacher',
    institution: 'School Administration Milestone',
    description:
      'Appointed Headteacher at just 24 years old, taking full leadership responsibility for school operations, staff coordination, and learner achievement.',
  },
  {
    period: 'Six-Year Tenure',
    role: 'Teacher to Head of Department, Science',
    institution: 'St. Peters Elite School',
    description:
      'Spent six formative years at St. Peters Elite School, mentoring learners and colleagues and rising to serve as Head of Department, Science.',
  },
  {
    period: 'Age 30',
    role: 'Senior Academic Leadership',
    institution: 'Zamzam Academy',
    description:
      'Joined Zamzam Academy at age 30, bringing seasoned curriculum insight, Science instruction leadership, and school management experience.',
  },
  {
    period: 'Present',
    role: 'Dean of Curriculum and Digital Literacy',
    institution: 'Kasarani Group of Schools International, Nairobi',
    description:
      'Currently serves as Dean of Curriculum and Digital Literacy at Kasarani Group of Schools International in Nairobi, guiding curriculum strategy, teacher mentorship, and digital transformation.',
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'instructional-leadership',
    title: 'Instructional Leadership',
    summary:
      'Guiding academic teams through clear pedagogical standards, structured lesson supervision, and evidence-based improvement of teaching and learning outcomes.',
    iconName: 'Compass',
  },
  {
    id: 'curriculum-development',
    title: 'Curriculum Development',
    summary:
      'Architecting coherent, competency-focused academic frameworks that align classroom delivery with national benchmarks and global readiness.',
    iconName: 'Layers',
  },
  {
    id: 'teacher-mentorship',
    title: 'Teacher Mentorship',
    summary:
      'Coaching teachers at every stage of their career to strengthen instructional craft, reflective practice, and departmental leadership.',
    iconName: 'Users',
  },
  {
    id: 'educational-research',
    title: 'Educational Research',
    summary:
      'Applying rigorous educational inquiry to diagnose learning gaps, evaluate teaching interventions, and inform school-wide policy decisions.',
    iconName: 'BookOpen',
  },
  {
    id: 'digital-literacy',
    title: 'Digital Literacy',
    summary:
      'Championing practical technology integration, digital fluency, and responsible AI readiness across classrooms and teacher training.',
    iconName: 'Cpu',
  },
  {
    id: 'school-leadership',
    title: 'School Leadership',
    summary:
      'Proven executive stewardship spanning Deputy Headteacher, Headteacher at age 24, Head of Department, and Dean of Curriculum.',
    iconName: 'GraduationCap',
  },
  {
    id: 'math-science-teaching',
    title: 'Mathematics & Science Teaching',
    summary:
      'Deep classroom mastery rooted in teaching Class Eight Mathematics and Science and leading Science departments with measurable rigor.',
    iconName: 'Calculator',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'digitally-fit-2026',
    year: '2026',
    title: 'Best Digitally Fit Teacher of the Year Award 2026',
    subtitle: 'Digitally Fit Champion',
    organization: 'Digitally Fit Champion & AI Summit — Kenya Edition',
    description:
      'Honoured at the Digitally Fit Champion and AI Summit (Kenya Edition) for exemplary leadership in classroom digital integration, equipping teachers and learners with practical digital competence and future-ready skills.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47_741d349f.jpeg',
    imageAlt:
      'Dr. Moses Mutua Musangi receiving the Digitally Fit Teacher of the Year 2026 trophy on stage',
  },
  {
    id: 'mbs-2025',
    year: '2025',
    title: 'Moran of the Order of the Burning Spear (MBS)',
    subtitle: 'MBS Presidential Award',
    organization: 'Presidential State Honour — Republic of Kenya',
    description:
      'Conferred the prestigious Presidential Award of Moran of the Order of the Burning Spear (MBS) in 2025 in recognition of unwavering advocacy for girl-child education and the eradication of Female Genital Mutilation (FGM) in Kajiado South Constituency, Kajiado County, Kenya.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47__1__bfb46571.jpeg',
    imageAlt:
      'Formal portrait of Dr. Moses Mutua Musangi, MBS',
  },
  {
    id: 'aamecc-honours',
    year: 'Honours',
    title: 'Network Honours Award — Excellence in Education',
    subtitle: 'Network Honours Award',
    organization: 'AAMECC (Africa Asia Middle East Chamber of Commerce)',
    description:
      'Awarded by the Africa Asia Middle East Chamber of Commerce (AAMECC) in recognition of sustained excellence in education and human capital development across communities and institutions.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.06.41_19420fc5.jpeg',
    imageAlt:
      'Dr. Moses Mutua Musangi holding two AAMECC Network Honours Award trophies',
  },
];

export const BOOK_DATA = {
  title: 'My Life as a Teacher',
  subtitle: 'An Autobiography by Dr. Moses Mutua Musangi, MBS',
  status: 'Coming Soon',
  manuscriptNote: 'Manuscript in Progress',
  coverImage: '/images/book-cover.jpg',
  coverAlt: 'Cover preview for the upcoming autobiography My Life as a Teacher by Dr. Moses Mutua Musangi, MBS',
  summary:
    'An inspiring account of his personal and professional journey in teaching, capturing the struggles, sacrifices, opportunities, disappointments, lessons and triumphs that shaped his life as an educator. It is a story of resilience, ambition, personal growth and the realities of leadership in education.',
  centralMessage:
    'Teaching is more than a profession; it is a journey of sacrifice, continuous learning, leadership, and transformation.',
  themes: [
    'Stepping into the classroom while still an undergraduate student and discovering a lifelong calling.',
    'Navigating early leadership responsibilities—from Deputy Headteacher to Headteacher at age 24.',
    'The quiet sacrifices behind building strong Science departments and mentoring fellow educators.',
    'Leading curriculum reform and digital literacy in rapidly evolving Kenyan schools.',
  ],
};

export const INSIGHT_POSTS: InsightPost[] = [
  {
    id: 'instructional-leadership-kenyan-schools',
    title: 'Instructional Leadership: Moving Beyond Administration to Classroom Impact',
    date: 'October 2026',
    category: 'Education Leadership',
    readTime: '5 min read',
    excerpt:
      'Why effective school leadership begins with curriculum clarity, regular classroom presence, and empowering teachers to own learner outcomes.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.38__3__ea11f310.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi seated with the Kasarani Group of Schools International leadership team',
    body: [
      'Across many schools, leadership is mistakenly equated with administrative compliance—timetables, memos, and operational logistics. While sound administration keeps an institution orderly, it is instructional leadership that transforms learner achievement.',
      'In my journey from teaching Class Eight Mathematics and Science at PCEA Faith Academy in Gilgil to serving as Dean of Curriculum at Kasarani Group of Schools International, one truth has remained constant: schools improve when leaders stay close to teaching and learning.',
      'True instructional leadership requires three deliberate habits. First, clarity of curriculum standards so every teacher knows what mastery looks like at each stage. Second, supportive classroom observation paired with honest, growth-oriented coaching rather than fault-finding.',
      'Third, creating a culture where teachers mentor one another. When educators are treated as professionals and supported with structured feedback, learners become more curious, disciplined, and confident.',
    ],
  },
  {
    id: 'curriculum-coherence-competency',
    title: 'Designing Coherent Curricula That Bridge Foundational Mastery and Innovation',
    date: 'September 2026',
    category: 'Curriculum Development',
    readTime: '6 min read',
    excerpt:
      'How intentional curriculum alignment equips learners with deep Mathematics and Science foundations alongside critical thinking and character.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__1__2f0a6339.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi coaching analytical strategy over a chessboard',
    body: [
      'Curriculum reform succeeds or stalls in the space between policy documents and daily classroom practice. A curriculum is only as strong as the coherence teachers experience when translating objectives into meaningful lessons.',
      'Having spent six years at St. Peters Elite School rising to Head of Department in Science before leading curriculum strategy at a multi-campus international school, I have seen how vital vertical alignment is across grade levels.',
      'Learners thrive when foundational numeracy, scientific inquiry, and analytical reasoning—much like the strategic foresight demanded on a chessboard—are woven deliberately from early grades through senior school.',
      'As curriculum leaders, our task is to guard depth over haste: giving teachers the planning frameworks, assessment rubrics, and collaborative space needed to nurture responsible, innovative, and globally competitive citizens.',
    ],
  },
  {
    id: 'digital-literacy-teacher-readiness',
    title: 'Digital Literacy in Practice: Preparing Teachers and Learners for an AI-Enabled World',
    date: 'August 2026',
    category: 'Digital Literacy',
    readTime: '4 min read',
    excerpt:
      'Practical reflections on building authentic digital competence in Kenyan classrooms—putting pedagogy ahead of hardware.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41_dc108197.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi inspecting digital literacy instruction in a school computer lab',
    body: [
      'Installing computers in a classroom does not automatically produce digital literacy. Without teacher confidence and pedagogical purpose, technology quickly becomes either an unused asset or a passive screen.',
      'In our digital literacy initiatives, the starting point is always teacher empowerment. When educators understand how digital tools simplify formative assessment, enrich visual explanations in Mathematics and Science, and foster research skills, adoption becomes natural.',
      'Being recognized as the Best Digitally Fit Teacher of the Year 2026 reaffirmed my conviction that Kenyan educators can lead the continent in blending sound pedagogy with modern digital fluency and responsible AI awareness.',
      'Our goal is clear: learners must not merely consume technology—they must understand how to apply it ethically, creatively, and responsibly to solve real community and global challenges.',
    ],
  },
];

export const EVENTS_DATA: EventEntry[] = [
  {
    id: 'digitally-fit-summit-2026',
    title: 'Digitally Fit Champion & AI Summit — Kenya Edition',
    date: '2026',
    venue: 'Nairobi, Kenya',
    description:
      'Honoured with the Best Digitally Fit Teacher of the Year Award 2026 for pioneering digital literacy and teacher technology readiness.',
    status: 'past',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47_741d349f.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi receiving the Digitally Fit Teacher of the Year 2026 award',
  },
  {
    id: 'mbs-investiture-2025',
    title: 'Presidential State Honours Investiture — Moran of the Order of the Burning Spear (MBS)',
    date: '2025',
    venue: 'Republic of Kenya',
    description:
      'Conferred the MBS Presidential Award for championing girl-child education and the eradication of FGM in Kajiado South Constituency, Kajiado County.',
    status: 'past',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47__1__bfb46571.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi, MBS formal portrait',
  },
  {
    id: 'aamecc-network-honours',
    title: 'AAMECC Network Honours Awards Ceremony',
    date: 'Past Honour',
    venue: 'AAMECC Summit',
    description:
      'Recognized by the Africa Asia Middle East Chamber of Commerce (AAMECC) for excellence in education and human capital development.',
    status: 'past',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.06.41_19420fc5.jpeg',
    imageAlt: 'Dr. Moses Mutua Musangi holding two AAMECC trophies',
  },
];

export const GALLERY_CATEGORIES: GalleryCategoryMeta[] = [
  { label: 'All Types', slug: 'all' },
  { label: 'Teaching & Classroom', slug: 'teaching' },
  { label: 'Awards & Honours', slug: 'awards' },
  { label: 'Leadership & Events', slug: 'leadership' },
  { label: 'Community & Girl-Child Advocacy', slug: 'advocacy' },
  { label: 'Family & Personal', slug: 'personal' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Row 1 (3 Landscape)
  {
    id: 'gal-4',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.38__3__ea11f310.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.38__3__ea11f310.jpeg',
    alt: 'Seated with school leadership colleagues at Kasarani Group of Schools International',
    caption: 'Leadership briefing at Kasarani Group of Schools International.',
    category: 'Leadership & Events',
    orientation: 'landscape',
  },
  {
    id: 'gal-10',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__3__2ea34764.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.41__3__2ea34764.jpeg',
    alt: 'Standing with Science teachers in white lab coats beside a school bus',
    caption: 'With Science faculty colleagues outside the school campus.',
    category: 'Teaching & Classroom',
    orientation: 'landscape',
  },
  {
    id: 'gal-16',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.46__2__7a552904.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.46__2__7a552904.jpeg',
    alt: 'Standing with a fellow award recipient holding Digitally Fit trophies',
    caption: 'With a fellow laureate at the Digitally Fit Awards ceremony.',
    category: 'Awards & Honours',
    orientation: 'landscape',
  },
  // Row 2 (3 Portrait)
  {
    id: 'gal-1',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.45_d5309719.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.45_d5309719.jpeg',
    alt: 'Dr. Moses Mutua Musangi holding the Digitally Fit Teacher of the Year Award 2026 trophy',
    caption: 'Receiving the Best Digitally Fit Teacher of the Year Award 2026.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-3',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.40__2__64597099.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.40__2__64597099.jpeg',
    alt: 'Mentoring a student at a computer workstation in the ICT laboratory',
    caption: 'Guiding a learner during a digital literacy session in the computer laboratory.',
    category: 'Teaching & Classroom',
    orientation: 'portrait',
  },
  {
    id: 'gal-7',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.10.27__1__e7e79acd.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.10.27__1__e7e79acd.jpeg',
    alt: 'Shaking hands with a school leader next to the Kasarani Group of Schools International banner',
    caption: 'School leadership engagement at Kasarani Group of Schools International.',
    category: 'Leadership & Events',
    orientation: 'portrait',
  },
  // Row 3 (3 Portrait)
  {
    id: 'gal-2',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47_741d349f.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.47_741d349f.jpeg',
    alt: 'On stage receiving the Digitally Fit Awards trophy and certificate',
    caption: 'On-stage trophy and certificate presentation at the Digitally Fit Awards 2026.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-6',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__1__2f0a6339.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.41__1__2f0a6339.jpeg',
    alt: 'Coaching learners in strategy over a chessboard',
    caption: 'Leading a student chess and critical thinking session.',
    category: 'Teaching & Classroom',
    orientation: 'portrait',
  },
  {
    id: 'gal-11',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.06.59_e63a57d5.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.06.59_e63a57d5.jpeg',
    alt: 'Standing with school administrators holding curriculum folders',
    caption: 'Curriculum planning with fellow school administrators.',
    category: 'Leadership & Events',
    orientation: 'portrait',
  },
  // Row 4 (3 Landscape)
  {
    id: 'gal-14',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.40__1__5169ac3e.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.40__1__5169ac3e.jpeg',
    alt: 'Standing at a Student Council leadership event at Kasarani Group of Schools International',
    caption: 'At a Student Council leadership event in Nairobi.',
    category: 'Leadership & Events',
    orientation: 'landscape',
  },
  {
    id: 'gal-13',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41__2__d22dfbeb.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.41__2__d22dfbeb.jpeg',
    alt: 'Observing a learner working at a computer station in class',
    caption: 'Supporting learners during practical ICT coursework.',
    category: 'Teaching & Classroom',
    orientation: 'landscape',
  },
  {
    id: 'gal-15',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.42__2__099d30e0.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.42__2__099d30e0.jpeg',
    alt: 'Welcoming students and staff outdoors on the school courtyard',
    caption: 'Campus welcome with students and educators.',
    category: 'Leadership & Events',
    orientation: 'landscape',
  },
  // Row 5 (3 Portrait)
  {
    id: 'gal-5',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.06.41_19420fc5.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.06.41_19420fc5.jpeg',
    alt: 'Dr. Moses Mutua Musangi holding two AAMECC Network Honours Award trophies',
    caption: 'Receiving the AAMECC Network Honours Award for excellence in education.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-8',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.41_dc108197.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.41_dc108197.jpeg',
    alt: 'Reviewing ICT instruction inside the computer laboratory',
    caption: 'Observing classroom digital literacy instruction and student progress.',
    category: 'Teaching & Classroom',
    orientation: 'portrait',
  },
  {
    id: 'gal-19',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.40_0efc572b.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.40_0efc572b.jpeg',
    alt: 'Seated during an academic consultation session',
    caption: 'Academic consultation and curriculum review meeting.',
    category: 'Leadership & Events',
    orientation: 'portrait',
  },
  // Row 6 (3 Portrait)
  {
    id: 'gal-9',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.43__4__dfff3f29.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.43__4__dfff3f29.jpeg',
    alt: 'Group of award winners at the Digitally Fit and Africa AI Future Awards',
    caption: 'With fellow laureates at the Digitally Fit and Africa AI Future Awards.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-12',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.46_f80bf1c6.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.46_f80bf1c6.jpeg',
    alt: 'Dr. Moses Mutua Musangi holding the Digitally Fit Champion trophy',
    caption: 'Holding the Digitally Fit Champion Trophy, 2026.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-20',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.48__3__f77190ef.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.48__3__f77190ef.jpeg',
    alt: 'Formal portrait of Dr. Moses Mutua Musangi, MBS',
    caption: 'Formal portrait of Dr. Moses Mutua Musangi, MBS.',
    category: 'Family & Personal',
    orientation: 'portrait',
  },
  // Row 7 (3 Portrait)
  {
    id: 'gal-17',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.06.39_15bf4d25.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.06.39_15bf4d25.jpeg',
    alt: 'Standing on stage with two AAMECC trophies',
    caption: 'Awarded at the Africa Asia Middle East Chamber of Commerce ceremony.',
    category: 'Awards & Honours',
    orientation: 'portrait',
  },
  {
    id: 'gal-21',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.47__1__bfb46571.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.47__1__bfb46571.jpeg',
    alt: 'Full-length formal portrait of Dr. Moses Mutua Musangi, MBS',
    caption: 'Full-length portrait at the Digitally Fit Awards.',
    category: 'Family & Personal',
    orientation: 'portrait',
  },
  {
    id: 'gal-placeholder-1',
    image: '',
    thumbnail: '',
    alt: 'Placeholder for girl-child education advocacy photograph',
    caption: 'Girl-Child Education Advocacy — Photo Placeholder',
    category: 'Community & Girl-Child Advocacy',
    orientation: 'portrait',
    isPlaceholder: true,
  },
  // Row 8 (3 Landscape)
  {
    id: 'gal-18',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.11.39__1__50a4c7ae.jpeg',
    thumbnail: '/images/gallery/thumbs/WhatsApp_Image_2026-12-10_at_00.11.39__1__50a4c7ae.jpeg',
    alt: 'Standing alongside a visiting educator inside Kasarani Group of Schools',
    caption: 'Hosting a visiting educator for an academic exchange.',
    category: 'Leadership & Events',
    orientation: 'landscape',
  },
  {
    id: 'gal-placeholder-2',
    image: '',
    thumbnail: '',
    alt: 'Placeholder for Kajiado South community outreach photograph',
    caption: 'Kajiado South Outreach — Photo Placeholder',
    category: 'Community & Girl-Child Advocacy',
    orientation: 'landscape',
    isPlaceholder: true,
  },
  {
    id: 'gal-placeholder-3',
    image: '',
    thumbnail: '',
    alt: 'Placeholder for family and personal photograph',
    caption: 'Family & Personal — Photo Placeholder',
    category: 'Family & Personal',
    orientation: 'landscape',
    isPlaceholder: true,
  },
];
