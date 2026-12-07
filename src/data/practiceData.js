export const PRACTICE_INFO = {
  brand: 'Dolphin Angel Wings',
  subtitle: 'Whispering Voices',
  practitioner: 'Susanna Joy',
  credentials: 'PhD, ND, ESM, D.Min',
  location: 'Arlington, TX',
  phoneDisplay: '817-713-3413',
  phoneHref: 'tel:8177133413',
  email: 'dolphinangelwings@earthlink.net',
  emailHref: 'mailto:dolphinangelwings@earthlink.net',
  website: 'https://www.dolphinangelwings.com/',
  portraitUrl: '/images/sanctuary-portrait.svg',
  aboutPortraitUrl: '/images/susanna-joy-about.jpg',
  dolphinUrl: '/images/dolphin-ocean.svg',
};

export const HOME_CATEGORIES = [
  { id: 'all', label: 'All Readings' },
  { id: 'soul', label: 'Soul-2-Soul' },
  { id: 'medium', label: 'Spirit Medium' },
  { id: 'tarot', label: 'Tarot & Akashic' },
];

export const CATALOG_CATEGORIES = [
  { id: 'all', label: 'All 12' },
  { id: 'soul', label: 'Soul & Intuition' },
  { id: 'medium', label: 'Mediumship' },
  { id: 'tarot', label: 'Divination & Life' },
  { id: 'wellness', label: 'Energy & Space' },
];

export const MODALITIES = [
  {
    id: 'soul-2-soul',
    name: 'Soul-2-Soul Seer Reading',
    category: 'soul',
    featured: true,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'visibility',
    image: PRACTICE_INFO.dolphinUrl,
    shortDesc:
      'Direct energetic soul-to-soul connection for clarity on love, career, and your present life path.',
    fullDesc:
      'Susanna Joy attunes directly to your soul essence and spiritual guides, bypassing surface noise to reveal clear, compassionate insight into relationships, career crossroads, and your soul’s current lessons.',
    highlights: [
      'Direct energetic resonance with your higher self',
      'Actionable clarity on relationships, purpose, and decisions',
      'Can be combined with up to 2 other modalities in a 60-min session',
    ],
  },
  {
    id: 'spirit-mediumship',
    name: 'Spirit Mediumship',
    category: 'medium',
    featured: true,
    duration: '60 min',
    formats: 'Evidential Messages',
    price: '$165 / session',
    icon: 'auto_awesome',
    shortDesc:
      'Compassionate mediumship bridging messages from departed loved ones with gentle peace and closure.',
    fullDesc:
      'Working as an evidential Spirit Medium, Susanna opens a sacred bridge to loved ones who have crossed over, sharing recognizable memories, personality traits, and loving messages that bring comfort and healing.',
    highlights: [
      'Evidential validations and personal memories',
      'Gentle, heart-centered space for grief healing and closure',
      'Available in-person in Arlington, TX or remotely via Phone/Zoom',
    ],
  },
  {
    id: 'wellness-health',
    name: 'Wellness-Health Intuitive',
    category: 'wellness',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'spa',
    shortDesc:
      'Holistic intuitive scan of your energetic body, chakras, and emotional patterns supporting physical vitality.',
    fullDesc:
      'Drawing on her background as a Doctor of Naturopathy (ND) and intuitive seer, Susanna perceives energetic imbalances and stress patterns held in the body, offering spiritual wellness guidance to complement your care.',
    highlights: [
      'Chakra and subtle-energy body intuitive assessment',
      'Mind-body emotional root insights',
      'Holistic lifestyle and energetic grounding suggestions',
    ],
  },
  {
    id: 'akashic-past-lives',
    name: 'Akashic Past Lives',
    category: 'tarot',
    featured: true,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'history_edu',
    shortDesc:
      'Explore your soul’s Akashic Records to uncover past-life gifts, karmic ties, and recurring patterns.',
    fullDesc:
      'Step into the sacred library of your soul’s journey. Susanna reads your Akashic Records to illuminate past-life influences, soul contracts, and innate talents ready to be reclaimed in this lifetime.',
    highlights: [
      'Uncover karmic patterns and soul contracts',
      'Understand deep-seated attractions, fears, or talents',
      'Release outdated energetic vows with grace',
    ],
  },
  {
    id: 'astro-numerology',
    name: 'Astro-Numerology',
    category: 'tarot',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'stars',
    shortDesc:
      'A synthesis of natal planetary cycles and sacred numerology revealing timing, destiny, and personal years.',
    fullDesc:
      'By weaving together your birth numbers and current astrological transits, Susanna maps out your personal year cycles, relationship compatibility, and auspicious windows for new beginnings.',
    highlights: [
      'Life Path, Destiny, and Personal Year number breakdown',
      'Key planetary timing and turning points',
      'Practical guidance for career, moves, and partnerships',
    ],
  },
  {
    id: 'psychometry',
    name: 'Psychometry',
    category: 'medium',
    featured: false,
    duration: '60 min',
    formats: 'In-person or Photo (Zoom/Phone)',
    price: '$150 / session',
    icon: 'touch_app',
    shortDesc:
      'Intuitive reading of personal objects, jewelry, or photographs to sense energy imprints and history.',
    fullDesc:
      'Every cherished object holds an energetic memory. By holding a ring, watch, heirloom, or viewing a photograph, Susanna reads the emotional imprints, history, and spirit connections attached to the item.',
    highlights: [
      'Bring meaningful jewelry, heirlooms, or photographs',
      'Sense past events, emotional resonance, and loved ones',
      'Works seamlessly in-person or via clear photo on Zoom',
    ],
  },
  {
    id: 'spiritual-counseling',
    name: 'Spiritual Counseling',
    category: 'soul',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'self_improvement',
    shortDesc:
      'Grounded, compassionate spiritual mentorship for life transitions, awakening, and inner peace.',
    fullDesc:
      'Guided by her Doctorate of Ministry (D.Min) and decades of intuitive practice, Susanna offers a safe sanctuary to process spiritual awakenings, grief, purpose shifts, and everyday life challenges.',
    highlights: [
      'Non-judgmental, heart-centered spiritual support',
      'Tools for discernment, boundaries, and daily peace',
      'Tailored to your personal faith or spiritual path',
    ],
  },
  {
    id: 'tarot',
    name: 'Tarot',
    category: 'tarot',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'style',
    shortDesc:
      'Archetypal Tarot spreads illuminating hidden dynamics, near-term trajectories, and empowered choices.',
    fullDesc:
      'Susanna uses Tarot as a visual mirror for your intuition and spirit guides, revealing the underlying currents shaping your present situation and the most empowering path forward.',
    highlights: [
      'Custom spreads tailored to your specific questions',
      'Clear look at influences, obstacles, and outcomes',
      'Often paired with Soul-2-Soul or Astro-Numerology',
    ],
  },
  {
    id: 'dream-interpretation',
    name: 'Dream Interpretation',
    category: 'soul',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'bedtime',
    shortDesc:
      'Decode recurring dreams, visitation dreams, and symbolic night visions from your subconscious and guides.',
    fullDesc:
      'Dreams are one of Spirit’s clearest languages. Susanna helps translate symbolic imagery, prophetic impressions, and spirit visitations so you can integrate their guidance into waking life.',
    highlights: [
      'Distinguish visitation dreams from subconscious processing',
      'Decode personal symbols and recurring motifs',
      'Receive practical takeaways from your dream journal',
    ],
  },
  {
    id: 'pet-communication',
    name: 'Pet Communication',
    category: 'medium',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'pets',
    shortDesc:
      'Heart-to-heart telepathic connection with living animal companions or beloved pets in spirit.',
    fullDesc:
      'Animals speak through feelings, images, and quiet knowing. Susanna connects with your living pet’s emotional needs and comfort, or brings through loving messages from animal companions who have passed.',
    highlights: [
      'Understand behavioral, comfort, or emotional needs',
      'Connect with departed pets for peace and closure',
      'Share a photo or your pet’s name during your session',
    ],
  },
  {
    id: 'meditation',
    name: 'Meditation',
    category: 'wellness',
    featured: false,
    duration: '60 min',
    formats: 'In-person, Phone, or Zoom',
    price: '$150 / session',
    icon: 'graphic_eq',
    shortDesc:
      'Personalized guided meditation, breathwork, and dolphin-inspired heart stillness for nervous-system calm.',
    fullDesc:
      'Learn accessible, deeply restorative meditation techniques tailored to your rhythm. Inspired by the serene frequency of dolphins and angelic presence, these sessions quiet mental chatter and restore clarity.',
    highlights: [
      'Custom guided visualization and breathwork',
      'Energetic shielding and grounding practices',
      'Ideal for stress relief and deepening your own intuition',
    ],
  },
  {
    id: 'feng-shui',
    name: 'Feng Shui',
    category: 'wellness',
    featured: false,
    duration: '60 min',
    formats: 'In-person or Floor-Plan Review',
    price: '$150 / session',
    icon: 'home_work',
    shortDesc:
      'Harmonize the flow of Chi in your home or workspace to invite abundance, restful sleep, and serenity.',
    fullDesc:
      'Your environment mirrors your inner energy. Susanna evaluates your floor plan or living space to clear stagnant energy and arrange key zones for harmony, prosperity, and emotional well-being.',
    highlights: [
      'Bagua energy mapping for home or office',
      'Simple, budget-friendly placement adjustments',
      'Space-clearing rituals for fresh beginnings',
    ],
  },
];

export const BOOKING_FORMATS = [
  {
    id: 'in-person',
    label: 'In-Person Sanctuary',
    detail: 'Arlington, TX Private Studio',
    icon: 'location_on',
  },
  {
    id: 'zoom',
    label: 'Zoom Video Session',
    detail: 'Live 1-on-1 video link sent upon booking',
    icon: 'videocam',
  },
  {
    id: 'phone',
    label: 'Phone Consultation',
    detail: 'Direct call at your scheduled time',
    icon: 'call',
  },
];

export const AVAILABLE_DAYS = [
  {
    id: 'tomorrow',
    dayName: 'Tomorrow',
    dateLabel: 'Tue, Dec 8',
    slots: [
      { time: '9:00 AM', status: 'unavailable', reason: 'Susanna unavailable' },
      { time: '10:30 AM', status: 'available' },
      { time: '1:00 PM', status: 'booked', reason: 'Already booked' },
      { time: '3:30 PM', status: 'available' },
    ],
  },
  {
    id: 'wed',
    dayName: 'Wednesday',
    dateLabel: 'Dec 9',
    slots: [
      { time: '11:00 AM', status: 'booked', reason: 'Already booked' },
      { time: '2:00 PM', status: 'available' },
      { time: '4:30 PM', status: 'available' },
    ],
  },
  {
    id: 'thu',
    dayName: 'Thursday',
    dateLabel: 'Dec 10',
    slots: [
      { time: '10:00 AM', status: 'available' },
      { time: '1:30 PM', status: 'unavailable', reason: 'Susanna unavailable' },
      { time: '5:00 PM', status: 'available' },
    ],
  },
  {
    id: 'fri',
    dayName: 'Friday',
    dateLabel: 'Dec 11',
    slots: [
      { time: '11:30 AM', status: 'booked', reason: 'Already booked' },
      { time: '2:30 PM', status: 'booked', reason: 'Already booked' },
      { time: '4:00 PM', status: 'available' },
    ],
  },
];

export function makeSlotKey(dayId, time) {
  return `${dayId}::${time}`;
}

export function getSlotStatus(dayId, slot, bookedSlotKeys = []) {
  const time = typeof slot === 'string' ? slot : slot.time;
  if (bookedSlotKeys.includes(makeSlotKey(dayId, time))) {
    return 'booked';
  }
  if (typeof slot === 'string') {
    const day = AVAILABLE_DAYS.find((d) => d.id === dayId);
    const found = day?.slots.find((s) => s.time === slot);
    return found ? found.status : 'unavailable';
  }
  return slot.status;
}

export function getAvailableSlotsForDay(day, bookedSlotKeys = []) {
  return day.slots.filter((slot) => getSlotStatus(day.id, slot, bookedSlotKeys) === 'available');
}

export function getNextAvailableSlot(bookedSlotKeys = []) {
  for (const day of AVAILABLE_DAYS) {
    const open = getAvailableSlotsForDay(day, bookedSlotKeys);
    if (open.length > 0) {
      return { day, slot: open[0].time };
    }
  }
  return null;
}

export const FAQS = [
  {
    id: 'remote',
    question: 'Are remote phone and Zoom sessions as accurate as in-person?',
    answer:
      'Yes. Spirit, soul energy, and intuition are not limited by physical distance. Clients around the world experience the exact same depth, evidential mediumship, and clarity over Phone or Zoom as they do in the Arlington, TX sanctuary.',
  },
  {
    id: 'combine',
    question: 'Can I combine multiple modalities in one 60-minute session?',
    answer:
      'Yes! You may select 1 to 3 complementary modalities for your 60-minute session—for example, combining Soul-2-Soul Seer Reading with Spirit Mediumship and Tarot—so Susanna can address everything on your heart.',
  },
  {
    id: 'companion',
    question: 'May I bring a companion or family member to my reading?',
    answer:
      'Private 1-on-1 sessions are designed to keep your energetic field clear and focused on your personal messages. If you would like a loved one to join for a shared Spirit Mediumship connection, please note it in your booking message so we can prepare.',
  },
  {
    id: 'mediumship',
    question: 'How does Spirit Mediumship work?',
    answer:
      'Susanna raises her vibration in prayer and stillness to connect with departed loved ones and angelic guides. While she cannot guarantee a specific spirit will step forward, those with the strongest loving message or healing need naturally come through with recognizable details.',
  },
];
