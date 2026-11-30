import type { PublicationStatus } from '../data/publications'

// Interface labels for the reserved Research and publications section. Titles, authors and venues are
// never translated. Move these into the locale JSON files when the section is populated.
interface PublicationLabels { heading: string; lead: string; status: Record<PublicationStatus, string> }

const LABELS: Record<string, PublicationLabels> = {
  en: { heading: 'Research and publications', lead: 'Papers, preprints and technical reports, with status, authorship and venue stated exactly.', status: { draft: 'Draft', review: 'Under review', preprint: 'Preprint', accepted: 'Accepted', published: 'Published' } },
  de: { heading: 'Forschung und Veröffentlichungen', lead: 'Paper, Preprints und technische Berichte mit exakt angegebenem Status, Autorenschaft und Veröffentlichungsort.', status: { draft: 'Entwurf', review: 'In Begutachtung', preprint: 'Preprint', accepted: 'Angenommen', published: 'Veröffentlicht' } },
  fr: { heading: 'Recherche et publications', lead: 'Articles, prépublications et rapports techniques, avec statut, auteurs et support indiqués avec précision.', status: { draft: 'Brouillon', review: 'En évaluation', preprint: 'Prépublication', accepted: 'Accepté', published: 'Publié' } },
  hi: { heading: 'शोध और प्रकाशन', lead: 'शोध-पत्र, प्रीप्रिंट और तकनीकी रिपोर्ट, जिनमें स्थिति, लेखक और प्रकाशन-स्थल सटीक रूप से बताए गए हैं।', status: { draft: 'मसौदा', review: 'समीक्षाधीन', preprint: 'प्रीप्रिंट', accepted: 'स्वीकृत', published: 'प्रकाशित' } },
  mr: { heading: 'संशोधन आणि प्रकाशने', lead: 'शोधनिबंध, प्रीप्रिंट आणि तांत्रिक अहवाल; स्थिती, लेखक आणि प्रकाशनस्थळ अचूकपणे नमूद केले आहेत.', status: { draft: 'मसुदा', review: 'पुनरावलोकनाधीन', preprint: 'प्रीप्रिंट', accepted: 'स्वीकृत', published: 'प्रकाशित' } },
}

export const publicationLabels = (lang: string): PublicationLabels => LABELS[lang] ?? LABELS.en
