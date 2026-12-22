/**
 * Single source of truth for Dar-ul-Taqwa Program Cards data.
 * All titles, tags, descriptions, photos, points, and icons can be edited here.
 */
export const PROGRAMS_DATA = [
  {
    id: 'residential-care',
    title: 'Residential Care',
    tag: 'Safe home',
    img: '/images/campus-hallway.jpg',
    desc: 'A safe, caring home with accommodation, daily essentials, and personal support.',
    points: [
      'Safe, clean accommodation',
      'Daily essentials provided',
      'Personal guidance and support',
    ],
    icon: (
      <>
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </>
    ),
  },
  {
    id: 'modern-education',
    title: 'Modern Education',
    tag: 'Up to Grade 8',
    img: '/images/computer-lab-students.jpg',
    desc: 'Quality education up to Grade 8, supporting knowledge, confidence, and academic growth.',
    points: [
      'Classes up to Grade 8',
      'Qualified teachers',
      'Focus on confidence and growth',
    ],
    icon: (
      <>
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </>
    ),
  },
  {
    id: 'islamic-education',
    title: 'Islamic Education',
    tag: 'Quran & values',
    img: '/images/quran-study-hall.jpg',
    desc: 'Quran learning, Islamic studies, moral values, and character development.',
    points: [
      'Quran learning',
      'Islamic studies',
      'Moral values and character',
    ],
    icon: (
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    ),
  },
  {
    id: 'food-nutrition',
    title: 'Food & Nutrition',
    tag: 'Daily meals',
    img: '/images/dining-hall-meals.jpg',
    desc: "Nutritious daily meals to support the children's health and well-being.",
    points: [
      'Nutritious daily meals',
      'Regular meal times',
      'Healthy growth and energy',
    ],
    icon: (
      <>
        <path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3Zm0 0v7" />
      </>
    ),
  },
  {
    id: 'healthcare-basic-needs',
    title: 'Healthcare & Basic Needs',
    tag: 'Medical support',
    img: '/images/resident-boys-uniforms.jpg',
    desc: 'Medical support, clothing, hygiene essentials, and everyday necessities.',
    points: [
      'Medical support when needed',
      'Clothing and hygiene items',
      'Everyday necessities',
    ],
    icon: (
      <>
        <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
        <path d="M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3" />
      </>
    ),
  },
  {
    id: 'activities-development',
    title: 'Activities & Development',
    tag: 'Sports & creativity',
    img: '/images/cricket-sports-team.jpg',
    desc: 'Sports, creative learning, talent development, and community activities.',
    points: [
      'Sports and games',
      'Creative learning',
      'Talent and skill development',
    ],
    icon: (
      <>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16" />
        <path d="M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </>
    ),
  },
]

