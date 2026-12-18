import type {LocalizedText} from '@/types/content';

// Texte fourni par Fodé dans le récapitulatif actualisé.
// Les 5 phrases d'origine sont regroupées en 3 paragraphes pour la lisibilité.
export const aboutData: {
  paragraphs: LocalizedText[];
  facts: LocalizedText[];
} = {
  paragraphs: [
    {
      fr: "Titulaire d'une Licence en Informatique, je possède une expérience diversifiée dans les opérations de collecte et de contrôle de données, la supervision d'équipes, la relation clientèle et la formation informatique. Mon parcours m'a permis de développer des compétences en organisation, gestion des données, communication professionnelle, encadrement et utilisation des outils numériques.",
      en: "Holder of a degree in Computer Science, I have diversified experience in data collection and control operations, team supervision, customer relations and IT training. My background has helped me develop skills in organization, data management, professional communication, leadership and the use of digital tools."
    },
    {
      fr: "En parallèle de mon parcours académique et professionnel, je développe mes compétences en Data Analyse, Data Science, programmation avec Python, développement web avec React et Intelligence Artificielle. Passionné par les technologies et l'innovation, je travaille également sur plusieurs projets numériques et entrepreneuriaux visant à concevoir des solutions adaptées aux besoins des entreprises et des utilisateurs.",
      en: 'Alongside my academic and professional path, I am developing my skills in data analysis, data science, Python programming, web development with React and artificial intelligence. Passionate about technology and innovation, I also work on several digital and entrepreneurial projects aimed at designing solutions tailored to the needs of businesses and users.'
    },
    {
      fr: "Mon ambition est de construire une carrière internationale en combinant plusieurs domaines de l'informatique, de l'analyse des données, de l'intelligence artificielle et de l'entrepreneuriat technologique.",
      en: 'My ambition is to build an international career combining several fields of computer science, data analysis, artificial intelligence and technology entrepreneurship.'
    }
  ],
  facts: [
    {
      fr: 'Licence en Informatique — octobre 2024',
      en: 'BSc in Computer Science — October 2024'
    },
    {fr: '3 expériences professionnelles', en: '3 professional experiences'},
    {fr: 'Basé à Conakry, Guinée', en: 'Based in Conakry, Guinea'}
  ]
};
