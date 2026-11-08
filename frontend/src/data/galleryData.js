/**
 * Gallery Data Architecture for Dar-ul-Taqwa Orphan School System.
 *
 * Designed to cleanly separate data from UI presentation.
 * Supports:
 * - Unique ID
 * - Media type: 'image' | 'video'
 * - Source path (null or relative path when approved photos are published)
 * - Thumbnail path (null or path for video poster / preview)
 * - Title
 * - Description
 * - Category (one of the 6 institutional categories)
 * - Alternative text (accessibility compliance)
 * - Publication approval status (isApproved boolean)
 *
 * Child protection safeguard: Only publicly approved items (isApproved: true)
 * are rendered by the gallery view.
 */

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Media' },
  { id: 'school-life', label: 'School Life' },
  { id: 'islamic-learning', label: 'Islamic Learning' },
  { id: 'residential-care', label: 'Residential Care' },
  { id: 'food-nutrition', label: 'Food & Nutrition' },
  { id: 'activities-development', label: 'Activities & Development' },
  { id: 'facilities', label: 'Our Facilities' },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-01',
    type: 'image',
    title: 'Classroom Academic Study',
    category: 'school-life',
    categoryLabel: 'School Life',
    description:
      'Structured curriculum-based classroom education up to Grade 8 in physical classrooms in Sakhakot.',
    alt: 'Classroom study environment at Dar-ul-Taqwa',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Classroom Study Archive',
  },
  {
    id: 'gal-02',
    type: 'image',
    title: 'Quranic Recitation & Tajweed',
    category: 'islamic-learning',
    categoryLabel: 'Islamic Learning',
    description:
      'Daily Quran memorization, Nazra recitation, and moral guidance under qualified mentorship.',
    alt: 'Students engaged in Quran recitation and Tajweed',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Islamic Studies Hall',
  },
  {
    id: 'gal-03',
    type: 'image',
    title: 'Residential Accommodation Quarters',
    category: 'residential-care',
    categoryLabel: 'Residential Care',
    description:
      'Clean, secure living spaces providing a warm, family-oriented domestic sanctuary for 60 resident boys.',
    alt: 'Residential living quarters at Dar-ul-Taqwa',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Residential Living Quarters',
  },
  {
    id: 'gal-04',
    type: 'image',
    title: 'Dining Hall & Meal Timetable',
    category: 'food-nutrition',
    categoryLabel: 'Food & Nutrition',
    description:
      'Hygienic dining facilities where resident students receive wholesome, freshly prepared daily meals.',
    alt: 'Hygienic dining facilities and meal service',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Dining & Nutrition Facility',
  },
  {
    id: 'gal-05',
    type: 'image',
    title: 'Sports & Student Recreation',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Supervised physical exercise, team games, and recreation supporting physical health and camaraderie.',
    alt: 'Students participating in supervised sports activities',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Recreational Activities Space',
  },
  {
    id: 'gal-06',
    type: 'image',
    title: 'Campus Architecture & Jamia Masjid',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'The exterior facade of Jamia Masjid Yateem Khana Dar-ul-Taqwa located in Sakhakot, Pakistan.',
    alt: 'Main campus building and Jamia Masjid facade in Sakhakot',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Campus Building & Facade',
  },
  {
    id: 'gal-07',
    type: 'video',
    title: 'Campus Tour & Daily Student Routine',
    category: 'facilities',
    categoryLabel: 'Our Facilities',
    description:
      'An overview of the educational environment, student daily schedule, and campus facilities in Sakhakot.',
    alt: 'Video presentation of Dar-ul-Taqwa facilities and activities',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Institutional Video Feature',
  },
  {
    id: 'gal-08',
    type: 'image',
    title: 'Talent Development & Speech Contests',
    category: 'activities-development',
    categoryLabel: 'Activities & Development',
    description:
      'Co-curricular competitions including speech contests, Qirat, and creative writing programs.',
    alt: 'Student co-curricular and speech activities',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Student Talent Showcase',
  },
  {
    id: 'gal-09',
    type: 'image',
    title: 'Library & Reading Corner',
    category: 'school-life',
    categoryLabel: 'School Life',
    description:
      'Reading materials, textbooks, and learning resources supporting literacy and academic progress.',
    alt: 'Academic textbooks and reading materials',
    src: null,
    thumbnail: null,
    isApproved: true,
    placeholderLabel: 'Academic Resource Center',
  },
]

