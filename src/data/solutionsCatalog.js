export const SOLUTION_CATEGORIES = [
  {
    id: 'acids-and-bases',
    title: 'Acids and Bases',
    icon: 'flask',
    catalogueAvailable: true,
    groups: [
      {
        name: 'BASES',
        items: [
          'Ammonium Hydroxide (in solution)',
          'Calcium Hydroxide',
          'Potassium Hydroxide',
          'Sodium Hydroxide',
        ],
      },
      {
        name: 'MINERAL ACIDS',
        items: [
          'Boric Acid',
          'Chromic Acid',
          'Hydrochloric Acid',
          'Hydrofluoric Acid',
          'Nitric Acid',
          'Phosphoric Acid',
          'Sulphamic Acid',
          'Sulphuric Acid',
        ],
      },
      {
        name: 'ORGANIC ACIDS',
        items: [
          'Acetic Acid',
          'Citric Acid',
          'Formic Acid',
          'LABSA',
          'Oxalic Acid',
        ],
      },
    ],
  },
  {
    id: 'salts-compounds',
    title: 'Salts, Organic and Inorganic Compounds',
    icon: 'molecule',
    catalogueAvailable: false,
    placeholderNote:
      'Company-approved product catalogue for Salts, Organic and Inorganic Compounds to be added here.',
  },
  {
    id: 'solvents',
    title: 'Solvents',
    icon: 'beaker',
    catalogueAvailable: false,
    placeholderNote:
      'Company-approved product catalogue for Solvents to be added here.',
  },
  {
    id: 'water-treatment',
    title: 'Water Treatment and Process Additives',
    icon: 'droplets',
    catalogueAvailable: false,
    placeholderNote:
      'Company-approved product catalogue for Water Treatment and Process Additives to be added here.',
  },
];
