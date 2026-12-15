const U = 'https://balkrishnacvaliapreprimaryschool.com/wp-content/uploads';

import principalImg from "../app/assets/principal-Mam-225x300.jpeg";


export const SCHOOL = {
  name: 'Shri Balkrishna C Valia Pre-Primary School',
  short: 'Valia Pre-Primary',
  phone: '+91 98924 60558',
  phoneHref: 'tel:+919892460558',
  whatsapp: '919892460558',
  address:
    'Cosmopolitan Education Society, D. N. Nagar, C. E. S. Road, Andheri West, Mumbai – 400053',
  facebook:
    'https://www.facebook.com/p/Shri-Balkrishna-C-Valia-Pre-Primary-School-100063902206837/',
  instagram: 'https://www.instagram.com/shri.balkrishna.c.valia?igsh=ZWQwYTFjYXF2czc2',
  map: 'https://maps.google.com/maps?q=Shri%20Balkrishna%20C%20Valia%20Pre%20Primary&t=m&z=17&output=embed&iwloc=near',
};

export const IMG = {
  logo: `${U}/2025/08/cropped-cropped-Adobe-Express-file-3-scaled-1.png`,
  favicon: `${U}/2025/08/cropped-cropped-SCHOOL-LOGO-_page-0001-scaled-1-270x270.jpg`,
  principal: principalImg,
  classes: `${U}/2025/10/10280401-1024x1024.jpg`,
  events: `${U}/2025/12/Untitled-1-1024x1024.png`,
  timetable: `${U}/2025/10/time-table-1024x576.png`,
  activities: `${U}/2025/11/IMG_02561-scaled.jpg`,
  why: `${U}/2025/11/IMG_03061-scaled.jpg`,
  icon1: `${U}/2025/08/icon1.png`,
  icon2: `${U}/2025/08/icon2.png`,
  icon3: `${U}/2025/08/icon3.png`,
  icon4: `${U}/2025/08/icon4.png`,
  video1: `${U}/2025/11/WhatsApp-Video-2025-11-12-at-17.50.59_72acb36c.mp4`,
  video2: `${U}/2025/11/WhatsApp-Video-2025-11-12-at-17.50.52_d6452fb9-2.mp4`,
};

export const NAV = [
  { href: '/', label: 'Home', color: 'bg-coral text-ink' },
  { href: '/about', label: 'About Us', color: 'bg-sky text-ink' },
  { href: '/classes', label: 'Classes', color: 'bg-leaf text-ink' },
  { href: '/events', label: 'Events', color: 'bg-grape text-white' },
  { href: '/parents-speak', label: 'Parents Speak', color: 'bg-bubble text-ink' },
  { href: '/contact', label: 'Contact Us', color: 'bg-sun text-ink' },
];

export const GALLERY = [
  { src: `${U}/2026/12/DSC09466-scaled.jpg`, alt: 'Children enjoying a school activity' },
  { src: `${U}/2025/11/IMG_97121-scaled-e1763373283944.jpg`, alt: 'Little learners at play' },
  { src: `${U}/2026/12/DSC09534-scaled.jpg`, alt: 'A joyful moment in class' },
  { src: `${U}/2026/12/DSC09473-scaled.jpg`, alt: 'Kids during a celebration' },
  { src: `${U}/2025/11/IMG_97131-scaled-e1763373402288.jpg`, alt: 'Students taking part in an activity' },
  { src: `${U}/2026/12/DSC09486-scaled.jpg`, alt: 'Children having fun together' },
  { src: `${U}/2025/11/IMG_97141-scaled-e1763373420345.jpg`, alt: 'Pre-primary students at school' },
  { src: `${U}/2026/12/DSC09602-scaled.jpg`, alt: 'A special day at school' },
  { src: `${U}/2025/11/IMG_97211-scaled-e1763373435727.jpg`, alt: 'Kids learning through play' },
  { src: `${U}/2026/12/DSC09547-scaled.jpg`, alt: 'Smiling children at school' },
  { src: `${U}/2025/11/IMG_97221-scaled-e1763373454919.jpg`, alt: 'Children in the classroom' },
  { src: `${U}/2026/12/14.jpg`, alt: 'School event moment' },
  { src: `${U}/2025/11/IMG_97241-scaled-e1763373478252.jpg`, alt: 'Little ones exploring' },
  { src: `${U}/2026/12/16.jpg`, alt: 'Children at a school celebration' },
  { src: `${U}/2025/11/IMG_97301-scaled-e1763373622320.jpg`, alt: 'Students enjoying school' },
  { src: `${U}/2026/12/19.jpg`, alt: 'Happy children at school' },
  { src: IMG.activities, alt: 'Kids busy with activities' },
  { src: IMG.why, alt: 'Children learning together' },
];

export const UPDATES = [
  { src: `${U}/2025/08/Untitled-design-13.png`, alt: 'School update poster 1' },
  { src: `${U}/2025/08/Untitled-design-9.png`, alt: 'School update poster 2' },
  { src: `${U}/2025/08/Untitled-design-14.png`, alt: 'School update poster 3' },
];

export const MARQUEE = [
  'Play-based learning',
  'Confident children',
  'Holistic development',
  'Creative expression',
  'Nurturing environment',
  'Personalized care',
];

export const ACTIVITIES = [
  {
    title: 'Full Day Session',
    text: 'Circle time for songs, stories and discussions.',
    icon: IMG.icon1,
    card: 'bg-sun/30 border-sun',
  },
  {
    title: 'Outdoor Games',
    text: 'Indoor and outdoor play for physical and social skills.',
    icon: IMG.icon3,
    card: 'bg-sky/20 border-sky',
  },
  {
    title: 'Table/Floor Toys',
    text: 'Art and craft corners for creative expression.',
    icon: IMG.icon2,
    card: 'bg-bubble/25 border-bubble',
  },
  {
    title: 'Half Day Session',
    text: 'Celebrations and special days for cultural connect.',
    icon: IMG.icon4,
    card: 'bg-leaf/25 border-leaf',
  },
];

export const WHY = [
  {
    emoji: '🧩',
    title: 'Play-Based Learning',
    text: 'We blend play with purposeful learning for happy, confident children.',
    card: 'border-coral bg-coral/10',
  },
  {
    emoji: '🌟',
    title: 'Confident Children',
    text: 'Self-expression, independence and creativity are encouraged every single day.',
    card: 'border-sun bg-sun/20',
  },
  {
    emoji: '🌱',
    title: 'Holistic Development',
    text: 'Intellectual, emotional, social and physical growth, all in balance.',
    card: 'border-leaf bg-leaf/15',
  },
  {
    emoji: '🎨',
    title: 'Creative Expression',
    text: 'Art, music, stories and puppet time let every child show what is inside.',
    card: 'border-grape bg-grape/10',
  },
  {
    emoji: '🏡',
    title: 'Nurturing Environment',
    text: 'A second home where every child feels safe, secure and valued.',
    card: 'border-sky bg-sky/15',
  },
  {
    emoji: '💛',
    title: 'Personalized Care',
    text: 'Every child has their own rhythm, curiosity and potential, and we notice it.',
    card: 'border-bubble bg-bubble/20',
  },
];

export const CLASSES = [
  {
    name: 'Nursery',
    age: '3–4 years',
    emoji: '🧸',
    front: 'bg-coral text-ink',
    border: 'border-coral',
    text: 'Nursery marks the beginning of a child’s formal learning journey. Through play, stories, rhymes, music, movement and sensory experiences, children develop communication, social skills, curiosity and confidence.',
  },
  {
    name: 'Junior KG',
    age: '4–5 years',
    emoji: '🎈',
    front: 'bg-sky text-ink',
    border: 'border-sky',
    text: 'Junior KG builds on early experiences by strengthening language, pre-literacy and numeracy skills. Interactive activities, creative expression and guided exploration encourage independence and confidence.',
  },
  {
    name: 'Senior KG',
    age: '5–6 years',
    emoji: '🚀',
    front: 'bg-leaf text-ink',
    border: 'border-leaf',
    text: 'Senior KG focuses on foundational literacy and numeracy, thinking skills, problem-solving and effective communication. Children express themselves, work together and get ready for Grade 1.',
  },
];

export const ALSO_INCLUDE = [
  { emoji: '🎵', label: 'Music & Movement Sessions' },
  { emoji: '🎨', label: 'Art & Craft Workshops' },
  { emoji: '🧦', label: 'Storytelling & Puppet Time' },
  { emoji: '⚽', label: 'Outdoor Play & Physical Development' },
  { emoji: '🌈', label: 'Value Education Sessions' },
];

export const ACTIVITY_CHIPS = [
  { emoji: '🎨', label: 'Art and Craft' },
  { emoji: '💃', label: 'Music, Dance and Movement' },
  { emoji: '📖', label: 'Storytelling and Rhymes' },
  { emoji: '🎭', label: 'Theme-Based Celebrations' },
  { emoji: '🏃', label: 'Sports and Physical Activities' },
  { emoji: '🪔', label: 'Festival Celebrations' },
  { emoji: '🌳', label: 'Outdoor Exploration' },
  { emoji: '🎉', label: 'Special Days and Classroom Events' },
  { emoji: '📚', label: 'Library and Reading' },
];

export const CELEBRATIONS = [
  {
    id: 'annual',
    emoji: '🎭',
    title: 'Annual Day',
    color: 'bg-coral text-ink',
    text: 'Annual Day and cultural performances are where children confidently take the stage and express themselves through drama, dance and music.',
  },
  {
    id: 'sports',
    emoji: '🏅',
    title: 'Sports Day',
    color: 'bg-leaf text-ink',
    text: 'Sports Day promotes teamwork, fitness and a spirit of healthy competition.',
  },
  {
    id: 'grandparents',
    emoji: '👵',
    title: 'Grandparents’ Day',
    color: 'bg-bubble text-ink',
    text: 'Grandparents’ Day celebrates the special bond between generations through interactive activities.',
  },
  {
    id: 'festivals',
    emoji: '🪔',
    title: 'Festivals & Themes',
    color: 'bg-sun text-ink',
    text: 'From Diwali to Christmas, Colours Day to Nature Week, every celebration becomes a learning moment. Green Day and Yellow Day are favourites too.',
  },
  {
    id: 'visits',
    emoji: '🚌',
    title: 'Visits & Picnics',
    color: 'bg-sky text-ink',
    text: 'Educational visits and picnics give children real-world experiences that complement classroom learning.',
  },
  {
    id: 'art',
    emoji: '🖌️',
    title: 'Art & Exhibition Days',
    color: 'bg-grape text-white',
    text: 'On Art and Exhibition Days, our young artists showcase their imagination and creativity.',
  },
];

export const REVIEWS = [
  {
    name: 'Raphaela Williams',
    title: 'Best School',
    text: 'We’ve had a truly positive experience with Shri Balkrishna C Valia Pre Primary for our child’s pre-primary education. From the very beginning, the staff has been warm, caring, and attentive to every child’s needs. The teachers are not only qualified but also extremely patient and engaging.',
    color: 'bg-coral text-ink',
  },
  {
    name: 'Pramodini Bavkar',
    title: 'Right Choice',
    text: 'Overall my child has progressed massively in 3 years with this school. The teaching staff are very good at nurturing and developing the children’s academic skills as well as social interaction and productive play.',
    color: 'bg-sky text-ink',
  },
  {
    name: 'Amresh Palle',
    title: 'Nice Environment',
    text: 'Overall my child has progressed massively in 3 years with this school. The teaching staff are very good at nurturing and developing the children’s academic skills as well as social interaction and productive play.',
    color: 'bg-leaf text-ink',
  },
  {
    name: 'Asmita Bhandwa',
    title: 'Awesome',
    text: 'My child’s experience was overall excellent 👌 Thanks to all the teachers ☺️ for your support and co-operation.',
    color: 'bg-grape text-white',
  },
];
