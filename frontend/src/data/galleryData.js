/**
 * Gallery Data Architecture for Dar-ul-Taqwa Orphan School System.
 *
 * Designed to cleanly separate data from UI presentation.
 * Supports:
 * - Unique ID
 * - Media type: 'image' | 'video'
 * - Source path (relative path under /images or /videos)
 * - Thumbnail path (poster / preview image for video items)
 * - Title & Description
 * - Category (one of the 6 institutional categories, plus dedicated Video Features filter)
 * - Alternative text (accessibility compliance)
 * - Publication approval status (isApproved boolean)
 */

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Media' },
  { id: 'videos', label: 'Video Features' },
  { id: 'school-life', label: 'School Life' },
  { id: 'islamic-learning', label: 'Islamic Learning' },
  { id: 'residential-care', label: 'Residential Care' },
  { id: 'food-nutrition', label: 'Food & Nutrition' },
  { id: 'activities-development', label: 'Activities & Development' },
  { id: 'facilities', label: 'Our Facilities' },
]

export const GALLERY_ITEMS = [
  /* =========================================================================
     VIDEO FEATURES (3 Authentic Institutional Videos)
     ========================================================================= */
  {
    id: 'gal-vid-01',
    type: 'video',
    title: 'Student Speeches, Naat & Trophy Awards',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Resident students presenting Urdu and English speeches, Naat recitation, national songs, and receiving trophies at Dar-ul-Taqwa.',
    alt: 'Video highlight of student speeches, Naat recitation, and trophy awards at Dar-ul-Taqwa',
    src: '/videos/speech-award-ceremony.mp4',
    thumbnail: '/images/prize-winners-group.jpg',
    isApproved: true,
    placeholderLabel: 'Speech & Award Ceremony Video',
  },
  {
    id: 'gal-vid-02',
    type: 'video',
    title: 'Azmat-e-Quran Ijtema & Annual Ceremony',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Highlights from our annual Quranic gathering and prize distribution ceremony inside Jamia Masjid Dar-ul-Taqwa with community elders and students.',
    alt: 'Video highlights of Azmat-e-Quran Ijtema and annual prize ceremony in Sakhakot',
    src: '/videos/azmat-e-quran-ceremony.mp4',
    thumbnail: '/images/jamia-masjid-hall.jpg',
    isApproved: true,
    placeholderLabel: 'Annual Ceremony Video',
  },
  {
    id: 'gal-vid-03',
    type: 'video',
    title: 'Student Brotherhood & Evening Recitation',
    category: 'residential-care',
    categoryLabel: 'Residential Care',
    description:
      'Resident boys gathered with their mentor on campus sharing an uplifting group recitation, reflecting the warmth and unity of Dar-ul-Taqwa.',
    alt: 'Video of resident boys reciting together with their mentor at Dar-ul-Taqwa campus',
    src: '/videos/student-brotherhood-nasheed.mp4',
    thumbnail: '/images/outdoor-excursion.jpg',
    isApproved: true,
    placeholderLabel: 'Student Brotherhood Video',
  },

  /* =========================================================================
     SCHOOL LIFE
     ========================================================================= */
  {
    id: 'gal-01',
    type: 'image',
    title: 'Dar-ul-Taqwa Computer Lab & Digital Learning',
    category: 'school-life',
    categoryLabel: 'School Life',
    description:
      'Hands-on computer education guided by instructors, preparing students with practical modern digital skills alongside formal schooling up to Grade 8.',
    alt: 'Resident students practicing on desktop computers with an instructor in the Dar-ul-Taqwa Computer Lab',
    src: '/images/computer-lab-students.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Computer Lab Learning',
  },
  {
    id: 'gal-02',
    type: 'image',
    title: 'Teacher-Guided Classroom Instruction',
    category: 'school-life',
    categoryLabel: 'School Life',
    description:
      'Dedicated educators personally guiding resident boys through daily lessons, literacy, and disciplined academic progress.',
    alt: 'Teacher seated at a desk guiding resident boys studying their lessons',
    src: '/images/classroom-teacher-guidance.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Classroom Instruction',
  },
  {
    id: 'gal-03',
    type: 'image',
    title: 'Academic Books & Student Resource Library',
    category: 'school-life',
    categoryLabel: 'School Life',
    description:
      'Resident students holding their study books and Holy Qurans in front of the institutional library shelves and learning archives.',
    alt: 'Resident boys in blue uniforms holding green books in front of campus library shelves',
    src: '/images/students-quran-study.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Academic Resource Center',
  },

  /* =========================================================================
     ISLAMIC LEARNING
     ========================================================================= */
  {
    id: 'gal-04',
    type: 'image',
    title: 'Daily Quranic Recitation & Hifz Study',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Daily Quran memorization, Nazra recitation, and Tajweed classes held in organized rows inside the Jamia Masjid hall.',
    alt: 'Resident boys in blue uniforms seated in neat rows studying the Holy Quran on wooden stands',
    src: '/images/quran-study-hall.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Islamic Studies Hall',
  },
  {
    id: 'gal-05',
    type: 'image',
    title: 'Focused Study Circles & Moral Mentorship',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Students immersed in daily lesson revision and Islamic studies under structured supervision.',
    alt: 'Rows of resident boys focused on reading their books and lessons inside the hall',
    src: '/images/students-study-rows.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Study Circles',
  },
  {
    id: 'gal-06',
    type: 'image',
    title: 'Congregational Prayer (Salah) at Jamia Masjid',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Resident students and local elders standing shoulder-to-shoulder in daily congregational prayers inside Jamia Masjid Dar-ul-Taqwa.',
    alt: 'Congregational prayer rows inside Jamia Masjid Dar-ul-Taqwa',
    src: '/images/congregational-prayer.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Congregational Prayer',
  },
  {
    id: 'gal-07',
    type: 'image',
    title: 'Community Dua & Spiritual Gathering',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Students and community elders raising their hands together in heartfelt Dua during an institutional religious gathering.',
    alt: 'Community elders and resident boys making Dua together in the Jamia Masjid hall',
    src: '/images/community-dua-gathering.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Community Gathering',
  },

  /* =========================================================================
     RESIDENTIAL CARE
     ========================================================================= */
  {
    id: 'gal-08',
    type: 'image',
    title: 'Resident Boys in Neat Uniforms & Winter Care',
    category: 'residential-care',
    categoryLabel: 'Residential Care',
    description:
      'Clean uniforms, warm seasonal waistcoats, and everyday personal necessities provided to every resident boy with dignity.',
    alt: 'Group of resident boys standing neatly in matching blue uniforms and navy waistcoats',
    src: '/images/resident-boys-uniforms.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Resident Uniforms & Care',
  },
  {
    id: 'gal-09',
    type: 'image',
    title: 'Arched Residential Wing & Corridor',
    category: 'residential-care',
    categoryLabel: 'Residential Care',
    description:
      'Clean, well-lit marble walkways and secure residential wings providing a peaceful domestic sanctuary for 60 resident boys.',
    alt: 'Clean marble arched corridor inside the Dar-ul-Taqwa residential building',
    src: '/images/campus-hallway.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Residential Living Quarters',
  },
  {
    id: 'gal-10',
    type: 'image',
    title: 'Welcoming Sitting Hall & Guest Majlis',
    category: 'residential-care',
    categoryLabel: 'Residential Care',
    description:
      'Traditional furnished sitting room maintained for visiting families, community elders, and institutional guests.',
    alt: 'Clean traditional sitting room with cushioned seating at Dar-ul-Taqwa',
    src: '/images/guest-majlis-room.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Guest Majlis Room',
  },

  /* =========================================================================
     FOOD & NUTRITION
     ========================================================================= */
  {
    id: 'gal-11',
    type: 'image',
    title: 'Wholesome Daily Meals in the Dining Hall',
    category: 'food-nutrition',
    categoryLabel: 'Food & Nutrition',
    description:
      'Resident students seated together in clean rows enjoying freshly prepared, nutritious daily meals in a warm family atmosphere.',
    alt: 'Resident boys seated in neat rows sharing freshly prepared daily meals in the dining hall',
    src: '/images/dining-hall-meals.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Dining & Nutrition Facility',
  },

  /* =========================================================================
     ACTIVITIES & DEVELOPMENT
     ========================================================================= */
  {
    id: 'gal-12',
    type: 'image',
    title: 'Cricket & Outdoor Sports Recreation',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Supervised outdoor cricket matches and physical games building teamwork, health, and lasting friendships among resident boys.',
    alt: 'Resident boys in blue uniforms gathered on a green cricket ground holding bats and wickets',
    src: '/images/cricket-sports-team.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Sports & Recreation',
  },
  {
    id: 'gal-13',
    type: 'image',
    title: 'Student Award Winners & Talent Showcase',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Celebrating top-performing students in speech contests, Qirat, and academic excellence alongside their teachers.',
    alt: 'Six smiling resident students holding trophies alongside their teachers',
    src: '/images/prize-winners-group.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Student Talent Showcase',
  },
  {
    id: 'gal-14',
    type: 'image',
    title: 'Outdoor Excursion & Nature Walk',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Supervised outdoor trips and nature excursions giving students refreshing recreational experiences beyond the classroom.',
    alt: 'Resident boys in blue uniforms posing together outdoors by lush green trees',
    src: '/images/outdoor-excursion.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Outdoor Excursion',
  },
  {
    id: 'gal-15',
    type: 'image',
    title: 'Prize Presentation & Community Encouragement',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Teachers and community elders presenting achievement awards to young resident students during campus ceremonies.',
    alt: 'Teachers and community elders presenting a trophy to a student in the main hall',
    src: '/images/trophy-presentation.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Trophy Presentation',
  },
  {
    id: 'gal-16',
    type: 'image',
    title: 'Student Assembly & Co-Curricular Sessions',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Students participating attentively in group assemblies, storytelling, and character-building discussions.',
    alt: 'Resident boys seated attentively on red carpet during a group educational session',
    src: '/images/students-assembly-learning.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Student Assembly',
  },

  /* =========================================================================
     OUR FACILITIES
     ========================================================================= */
  {
    id: 'gal-17',
    type: 'image',
    title: 'Campus Architecture & Jamia Masjid Facade',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'The exterior facade of Jamia Masjid Yateem Khana Dar-ul-Taqwa & The Orphans School System located in Sakhakot, Malakand.',
    alt: 'Main campus building and Jamia Masjid facade in Sakhakot',
    src: '/images/campus-building.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Campus Building & Facade',
  },
  {
    id: 'gal-18',
    type: 'image',
    title: 'Central Marble Atrium & Multi-Floor Hall',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'Spacious, spotless architectural interior connecting classrooms, study spaces, and residential wings.',
    alt: 'Pristine marble central atrium and upper gallery of Dar-ul-Taqwa',
    src: '/images/campus-interior.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Central Atrium',
  },
  {
    id: 'gal-19',
    type: 'image',
    title: 'Jamia Masjid Prayer & Assembly Hall',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'Bright, carpeted main masjid hall hosting five daily prayers, Quran study sessions, and annual institutional ceremonies.',
    alt: 'Wide interior view of the red-carpeted Jamia Masjid hall with green marble mihrab',
    src: '/images/jamia-masjid-hall.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Jamia Masjid Hall',
  },
  {
    id: 'gal-20',
    type: 'image',
    title: 'Modern Computer Lab & Administration Office',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'Dedicated rows of desktop workstations in our purpose-built Dar-ul-Taqwa Computer Lab supporting technology literacy.',
    alt: 'Interior view of the Dar-ul-Taqwa Computer Lab with workstations and educational banners',
    src: '/images/computer-lab-facility.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Computer Lab Facility',
  },
  {
    id: 'gal-21',
    type: 'image',
    title: 'Campus Administration & Admissions Office',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'Our on-campus administrative office in Sakhakot where visitor inquiries, donor coordination, and manual admissions are managed.',
    alt: 'Dar-ul-Taqwa administrative office interior with Arabic calligraphy on the wall',
    src: '/images/admin-office.jpg',
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Administration Office',
  },
]
