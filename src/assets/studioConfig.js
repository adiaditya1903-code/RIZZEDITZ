// Central editable studio configuration for rizzEdits.
// Edit text, stats, services, and social links here without touching component logic.

export const studioConfig = {
  brand: {
    name: 'rizzEdits',
    tagline: 'Turning Ideas Into Visual Experiences.',
    subtitle: 'Creative Video Editor | Cinematic Storytelling | Visual Content Creator',
    statusBadge: 'BOOKING Q1 / Q2 PRODUCTIONS · 4K HDR PIPELINE',
    copyrightYear: new Date().getFullYear(),
    contactEmail: 'hello@rizzedits.studio',
    whatsappNumber: '95355887614',
    whatsappConfirmed: false,
    location: 'Remote Worldwide · DaVinci Resolve & Premiere Pro Suite',
  },
  personalDetails: {
    title: 'Personal Details',
    subtitle: 'Meet the Editor',
    name: 'Rizwan Managoli',
    brand: 'rizzEdits',
    profession: 'Video Editor & Creative Content Creator',
    specialization:
      'Cinematic Editing, Reels Editing, Motion Graphics, 3D Animation and Colour Grading.',
    instagramHandle: '@rizwan_managoli',
    instagramUrl: 'https://instagram.com/rizwan_managoli',
    // Replace public/images/profile-photo.svg with your own photo path (e.g. /images/profile.jpg) anytime
    photo: '/images/profile-photo.svg',
    intro:
      "I'm Rizwan Managoli, the creator behind rizzEdits. I enjoy transforming ordinary footage into engaging visual stories through creative editing, cinematic effects, smooth transitions and professional sound design. My goal is to create memorable visual content for creators, businesses and brands.",
  },
  heroStats: [
    { value: '180+', label: 'Edits Shipped' },
    { value: '24M+', label: 'Organic Views' },
    { value: '48hr', label: 'Cut Turnaround' },
  ],
  about: {
    heading: 'About rizzEdits',
    description:
      'rizzEdits is a creative video editing studio turning raw footage into engaging visual stories through smooth transitions, cinematic colors, and professional sound design.',
    previewClip: {
      title: 'STUDIO SHOWREEL · SUITE 04',
      fps: '60 FPS · REC709',
      video: '/videos/project1.mp4',
      poster: '/thumbnails/project1.jpg',
    },
    pillars: [
      {
        icon: 'Scissors',
        title: 'Story-First Editing',
        desc: 'Creative cuts and smooth pacing that keep viewers engaged.',
      },
      {
        icon: 'AudioLines',
        title: 'Color & Sound',
        desc: 'Cinematic color grading and professional audio design.',
      },
      {
        icon: 'Sparkles',
        title: '3D & Motion Graphics',
        desc: 'Creative animations, typography, and visual effects.',
      },
      {
        icon: 'Clapperboard',
        title: 'Creator & Brand Content',
        desc: 'Professional videos for YouTube, Instagram, and brands.',
      },
    ],
  },
  services: [
    {
      id: 'reels',
      icon: 'Smartphone',
      title: 'Reels & Shorts Editing',
      description:
        'High-retention vertical storytelling with kinetic captions, beat-synced cuts, and scroll-stopping opening hooks.',
      spec: '9:16 VERTICAL · 60FPS',
    },
    {
      id: 'cinematic',
      icon: 'Film',
      title: 'Cinematic Video Editing',
      description:
        'Atmospheric narrative assembly, custom film-print color grading, speed-ramps, and immersive soundscapes.',
      spec: '4K LOG · COLOR GRADED',
    },
    {
      id: 'youtube',
      icon: 'Youtube',
      title: 'YouTube Video Editing',
      description:
        'Long-form documentary and creator edits built around narrative arcs, retention curves, and clean visual explainers.',
      spec: 'LONG-FORM · RETENTION FOCUSED',
    },
    {
      id: 'promotional',
      icon: 'Megaphone',
      title: 'Promotional Video Editing',
      description:
        'Sharp commercial spots, product launches, and brand anthems designed to convert attention into action.',
      spec: 'COMMERCIAL · AD CAMPAIGNS',
    },
    {
      id: 'social',
      icon: 'Share2',
      title: 'Social Media Content',
      description:
        'Consistent multi-platform content packages optimized for Instagram, TikTok, LinkedIn, and X.',
      spec: 'MULTI-FORMAT · BATCH READY',
    },
    {
      id: 'motion',
      icon: 'Sparkles',
      title: 'Motion Graphics',
      description:
        'Custom 2D/3D title sequences, UI callouts, HUD overlays, and seamless composited transitions.',
      spec: 'AFTER EFFECTS · 3D COMPOSITE',
    },
  ],
  socials: [
    { name: 'YouTube', handle: '@rizzEdits', href: 'https://youtube.com', icon: 'Youtube' },
    { name: 'Instagram', handle: '@rizzedits.studio', href: 'https://instagram.com', icon: 'Instagram' },
    { name: 'X / Twitter', handle: '@rizzEdits', href: 'https://x.com', icon: 'Twitter' },
    { name: 'LinkedIn', handle: 'rizzEdits Studio', href: 'https://linkedin.com', icon: 'Linkedin' },
  ],
  // Set an external form endpoint (e.g. Formspree) when deploying if you want server-side delivery.
  // While null, the form validates input honestly and offers a one-click mailto draft without faking submission.
  contactFormEndpoint: null,
};
