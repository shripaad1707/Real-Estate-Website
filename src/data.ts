import { Residence, Belief, Amenity, FaqItem } from './types';

export const residences: Residence[] = [
  {
    id: 0,
    title: 'Lumière Duplex Residences',
    shortDescription: 'Two-story luxury apartments that feature sunlit living spaces, private terraces, and a selection of exclusive amenities.',
    description: 'These two-story residences capture the essence of luminous living, where natural light, elegant proportions, and refined materials shape every moment. With airy, sunlit rooms, private terraces, and thoughtfully curated amenities, the Lumière Duplex offers a lifestyle defined by comfort.',
    image: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881b0a57115d8cd3a12c2_livings-img-1--d.avif',
    slides: [
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a648ea130e944737bc20_lumi%C3%A8re%20duplex%20bedroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a648ea130e944737bc20_lumi%C3%A8re%20duplex%20bedroom.avif',
        label: 'BEDROOM',
        area: 240,
        areaText: 'total bedroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510c160f3d126bb3178_lumi%C3%A8re%20duplex%20bathroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510c160f3d126bb3178_lumi%C3%A8re%20duplex%20bathroom.avif',
        label: 'BATHROOM',
        area: 110,
        areaText: 'total bathroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51016c5eea63e6732a6_lumi%C3%A8re%20duplex%20living%20room.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51016c5eea63e6732a6_lumi%C3%A8re%20duplex%20living%20room.avif',
        label: 'LIVING ROOM',
        area: 480,
        areaText: 'total living room area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510b2786d9025a02a90_lumi%C3%A8re%20duplex%20office.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510b2786d9025a02a90_lumi%C3%A8re%20duplex%20office.avif',
        label: 'OFFICE',
        area: 150,
        areaText: 'total office area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51035cc097c109f08cd_lumi%C3%A8re%20duplex%20kitchen.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51035cc097c109f08cd_lumi%C3%A8re%20duplex%20kitchen.avif',
        label: 'KITCHEN',
        area: 190,
        areaText: 'total kitchen area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a50f57af3707cbd55cfb_lumi%C3%A8re%20duplex%20duplex.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a50f57af3707cbd55cfb_lumi%C3%A8re%20duplex%20duplex.avif',
        label: 'DUPLEX',
        area: 1860,
        areaText: 'total area (sq. ft.)'
      }
    ]
  },
  {
    id: 1,
    title: 'Crown Jewel Penthouse',
    shortDescription: 'With panoramic views, curated interiors, and spaces shaped for comfort and sophistication, the penthouse becomes more than a home.',
    description: 'This exquisite home redefines elegance and offers an unparalleled lifestyle. With breathtaking panoramic views, masterfully curated interiors, and spaces designed to harmonize comfort and sophistication, the penthouse is more than a residence — it is a statement of refinement.',
    image: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881b00e2082f46e0752ce_livings-img-3--d.avif',
    slides: [
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/69496c26d804e38b9dd91b28_crown%20jewel%20bedroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/69496c26d804e38b9dd91b28_crown%20jewel%20bedroom.avif',
        label: 'BEDROOM',
        area: 250,
        areaText: 'total bedroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47402aa95d10fd8ad47_crown%20jewel%20bathroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47402aa95d10fd8ad47_crown%20jewel%20bathroom.avif',
        label: 'BATHROOM',
        area: 120,
        areaText: 'total bathroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4743f9a9b7f00045ec8_crown%20jewel%20living%20room.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4743f9a9b7f00045ec8_crown%20jewel%20living%20room.avif',
        label: 'LIVING ROOM',
        area: 520,
        areaText: 'total living room area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a474f62ffe68d1fe2a12_crown%20jewel%20office.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a474f62ffe68d1fe2a12_crown%20jewel%20office.avif',
        label: 'OFFICE',
        area: 160,
        areaText: 'total office area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47465eb8bfb8c30a5e5_crown%20jewel%20kitchen.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47465eb8bfb8c30a5e5_crown%20jewel%20kitchen.avif',
        label: 'KITCHEN',
        area: 180,
        areaText: 'total kitchen area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4745244867434b327b3_crown%20jewel%20penthouse.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4745244867434b327b3_crown%20jewel%20penthouse.avif',
        label: 'PENTHOUSE',
        area: 2000,
        areaText: 'total area (sq. ft.)'
      }
    ]
  },
  {
    id: 2,
    title: 'Aurelia Garden Suites',
    shortDescription: 'Ground-level sanctuaries offering serene private gardens and a seamless blend of indoor comfort and outdoor tranquility.',
    description: 'These ground-level suites are designed as serene garden sanctuaries, where soft daylight, flowing layouts, and rich natural textures create an atmosphere of quiet retreat. With private landscaped terraces, generous living areas, and exclusive wellness-oriented amenities.',
    image: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881b0422731c7d2c5fcac_livings-img-2--d.avif',
    slides: [
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596aa4843891ed4c197_aurelia%20garden%20bedroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596aa4843891ed4c197_aurelia%20garden%20bedroom.avif',
        label: 'BEDROOM',
        area: 220,
        areaText: 'total bedroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596bd4ee6e6d41c3c7f_aurelia%20garden%20bathroom.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596bd4ee6e6d41c3c7f_aurelia%20garden%20bathroom.avif',
        label: 'BATHROOM',
        area: 105,
        areaText: 'total bathroom area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5964f921296552502fa_aurelia%20garden%20living%20room.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5964f921296552502fa_aurelia%20garden%20living%20room.avif',
        label: 'LIVING ROOM',
        area: 440,
        areaText: 'total living room area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5966a0dace32b234526_aurelia%20garden%20office.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5966a0dace32b234526_aurelia%20garden%20office.avif',
        label: 'OFFICE',
        area: 130,
        areaText: 'total office area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a59637c2fa65bcba1a63_aurelia%20garden%20kitchen.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a59637c2fa65bcba1a63_aurelia%20garden%20kitchen.avif',
        label: 'KITCHEN',
        area: 175,
        areaText: 'total kitchen area (sq. ft.)'
      },
      {
        main: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5962d26df51ec9745a8_aurelia%20garden%20garden.avif',
        thumb: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5962d26df51ec9745a8_aurelia%20garden%20garden.avif',
        label: 'GARDEN SUITE',
        area: 1620,
        areaText: 'total area (sq. ft.)'
      }
    ]
  }
];

export const beliefs: Belief[] = [
  {
    id: 1,
    title: 'Holistic well-being',
    description: 'Bespoke spaces designed to nurture the mind, body, and soul.'
  },
  {
    id: 2,
    title: 'Discretion & exclusivity',
    description: 'Prestige coastal sanctuary with dedicated privacy safeguards.'
  },
  {
    id: 3,
    title: 'Cultural enrichment',
    description: 'Curated social salons and library lounges for high dialogue.'
  },
  {
    id: 4,
    title: 'Community & connection',
    description: 'Harmonious areas fostering genuine human synergy and discourse.'
  },
  {
    id: 5,
    title: 'Sustainable elegance',
    description: 'Eco-conscious engineering unified with flawless luxury.'
  }
];

export const amenities: Amenity[] = [
  {
    id: 0,
    title: 'Wellness-centered amenities',
    description: 'From private fitness studios to guided meditation sessions, our amenities are designed to enhance your well-being and foster a sense of harmony.',
    bigImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881e61a7e42ff6909d76b_amenities-img-1--big.avif',
    smallImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881e6a674c6a8d122c34d_amenities-img-1--small.avif'
  },
  {
    id: 1,
    title: 'Art INSPIRED SPACES',
    description: 'From artful communal lounges to thoughtfully curated design details, every environment celebrates a rich sense of place.',
    bigImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881f24c53d654d7f00751_amenities-img-3--big.avif',
    smallImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881f1049ac7d72bb5f66f_amenities-img-3--small.avif'
  },
  {
    id: 2,
    title: 'NATURE-INFUSED RETREATS',
    description: 'Garden pathways, quiet courtyards, and softly landscaped outdoor rooms provide moments of calm and the restorative beauty of nature.',
    bigImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881ec1f8b80b2102e2e7b_amenities-img-2--big.avif',
    smallImage: 'https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/693881eb51e7ae892329f6f6_amenities-img-2--small.avif'
  }
];

export const faqItems: FaqItem[] = [
  {
    id: 1,
    question: 'What types of homes are available?',
    answer: 'Walen offers a selection of refined living spaces, including garden suites, duplex residences, and a signature penthouse. Each home is thoughtfully designed to balance elegance, comfort, and a deep connection to the surrounding landscape.'
  },
  {
    id: 2,
    question: 'What makes Walen Residence unique?',
    answer: 'Walen combines timeless architectural design, a wellness-focused lifestyle, and a serene coastal-mountain setting. Every space is thoughtfully crafted to inspire calm, elevate daily living, and create a sense of refined harmony.'
  },
  {
    id: 3,
    question: 'What wellness amenities are available to residents?',
    answer: 'Residents enjoy access to a private fitness studio, a spa and wellness center, a meditation lounge, rooftop gardens, walking paths, and landscaped courtyards — all created to support balance, vitality, and thoughtful living.'
  },
  {
    id: 4,
    question: 'How private and secure is the community?',
    answer: 'Walen Residence is designed as an intimate, low-density environment with a strong focus on privacy. The community offers controlled access, discreet internal pathways, and homes positioned to ensure tranquility and personal space.'
  }
];
