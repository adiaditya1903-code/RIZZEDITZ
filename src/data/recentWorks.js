/**
 * rizzEdits — Recent Works Data Source
 *
 * HOW TO ADD A NEW VIDEO PROJECT:
 * 1. Drop your video file into: public/videos/
 * 2. Drop your thumbnail image into: public/thumbnails/
 * 3. Add a new object to the `recentWorks` array below.
 *
 * Supported categories:
 * - "Reels"
 * - "Cinematic"
 * - "YouTube"
 * - "Promotional"
 * - "Motion Graphics"
 *
 * Optional fields:
 * - duration: e.g. "00:32"
 * - aspect: "landscape" (default 16:10) | "vertical" (4:5 card frame for Reels/vertical edits)
 * - client: Client or creator name
 */

export const WORK_CATEGORIES = [
  'All',
  'Reels',
  'Cinematic',
  'YouTube',
  'Promotional',
  'Motion Graphics',
];

export const recentWorks = [
  {
    id: 1,
    title: 'Map Animation',
    category: 'Motion Graphics',
    thumbnail: '/thumbnails/map-animation.jpg',
    video: '/videos/map-animation.mp4',
    duration: '00:32',
    aspect: 'vertical',
    description:
      'Creative map animation with cinematic transitions, smooth motion graphics, and background music.',
  },
  {
    id: 2,
    title: 'INST Reels',
    category: 'Reels',
    thumbnail: '/thumbnails/inst-reels.jpg',
    video: '/videos/inst-reels.mp4',
    duration: '00:30',
    aspect: 'vertical',
    description:
      'Creative Instagram reels editing with smooth transitions, engaging visuals, and professional sound design.',
  },
];
