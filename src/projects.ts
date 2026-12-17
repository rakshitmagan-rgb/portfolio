import theobroma from './assets/theobroma.webp'
import bella from './assets/bella.webp'
import techora from './assets/techora.webp'
import igg from './assets/igg.webp'
import nbt from './assets/nbt.webp'

export type Project = {
  slug: string; look: string; name: string; category: string; tagline: string; description: string; objective: string
  details: string[]; stack: [string, string[]][]; note: string; sticker: string; image: string
  link?: { label: string; url: string }
}

export const projects: Project[] = [
  { slug: 'theobroma', look: 'bakery', name: 'Theobroma', category: 'Freelance / client project', tagline: 'Making people hungry through a screen.',
    description: 'A real freelance website for Theobroma, a bakery and patisserie brand: a digital storefront that puts the products up front and makes browsing them easy.',
    objective: 'Give the bakery’s product range a clear, approachable home online.',
    details: ['Presents the brand’s products', 'Makes the bakery’s range easy to browse'],
    stack: [['The order', ['HTML', 'CSS', 'JavaScript']]], note: 'Do not open this one before lunch.', sticker: 'Real client. Real work.', image: theobroma,
    link: { label: 'Visit theobroma.in', url: 'https://theobroma.in/collections' } },
  { slug: 'perfume-bella', look: 'scent', name: 'Perfume Bella', category: 'E-commerce / full-stack', tagline: 'You can’t sniff a screen. We tried anyway.',
    description: 'An online perfume shop for discovering fragrances and buying them, with the whole flow behind it: storefront, payment, order handling and delivery.',
    objective: 'Connect product discovery to a real shopping and order-processing workflow.',
    details: ['Product-focused storefront', 'Payment processing', 'Order handling', 'Delivery integration'],
    stack: [['Top notes', ['Next.js', 'TypeScript', 'Tailwind CSS']], ['Heart notes', ['Node.js', 'PostgreSQL', 'Prisma', 'Redis']], ['Base notes', ['Razorpay API', 'Delhivery API']]],
    note: 'Lingers longer than the bugs.', sticker: 'Eau de checkout', image: bella },
  { slug: 'techora', look: 'studio', name: 'Techora', category: 'Freelance / client project', tagline: 'Got a project? Let’s talk pixels.',
    description: 'A freelance client project for a startup focused on website-related services: a professional online presence where potential customers can explore the offering, book an appointment or start a conversation about their website ideas. The goal was to make the first step from idea to discussion effortless.',
    objective: 'Help prospective customers understand the services and take the next step.',
    details: ['A clear introduction to the startup', 'Its website-related services', '“Book an Appointment” action', '“Discuss Your Project” action'],
    stack: [['Front of house', ['React', 'TypeScript', 'Vite', 'Tailwind CSS']], ['Back room', ['Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication']]],
    note: 'Bring the napkin sketch.', sticker: 'Real client. Real conversations.', image: techora },
  { slug: 'installation-guide-generator', look: 'manual', name: 'Installation Guide Generator', category: 'Developer tool / AI-assisted utility', tagline: 'Skip the 14 tabs.',
    description: 'Search for an application and get installation instructions for your operating system, with download links, instead of piecing them together across websites.',
    objective: 'Make application installation instructions easier to find.',
    details: ['Check the JSON knowledge base', 'If needed, retrieve information from trusted sources', 'Use Ollama to help structure the guide', 'Hand over the steps with official download links'],
    stack: [['Requirements', ['HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'Ollama', 'JSON']]],
    note: 'Written by someone who has closed the wrong tab.', sticker: 'Read the manual. This one’s short.', image: igg },
  { slug: 'notmebot', look: 'lab', name: 'NotMeBot', category: 'Experimental AI / Discord bot', tagline: 'Me, but available.',
    description: 'A conversational digital twin for Discord. The idea: learn my tone, vocabulary, expressions and habits, then reply roughly the way I would when I’m not around.',
    objective: 'Explore how familiar communication patterns might shape a conversational stand-in.',
    details: ['Tone and vocabulary', 'Expressions and habits', 'Memory of communication patterns', 'Replies in my usual style'],
    stack: [['Lab equipment', ['Python', 'Discord.py', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'LLM API']]],
    note: 'What could possibly go wrong.', sticker: 'Brain cells were definitely used', image: nbt },
]
