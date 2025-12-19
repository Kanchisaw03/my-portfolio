import type { Specimen, Capability } from '../types';

export const specimens: Specimen[] = [
    {
        id: 'quantum-ledger',
        number: '01',
        title: 'Quantum Ledger',
        description: 'API-based ledger and transaction system designed for reliability and scale.',
        focus: ['Backend Architecture', 'API Design', 'Data Integrity'],
        status: 'Stable',
        context: 'A robust financial transaction system built to handle high-volume operations with complete data integrity.',
        outcomes: ['Processed 10k+ transactions', 'Zero data inconsistencies', 'RESTful API architecture'],
        chapters: {
            origin: {
                problem: 'Financial systems need absolute reliability—every transaction must be traceable and accurate.',
                audience: 'Internal teams managing high-volume transaction workflows.',
                why: 'To build trust in data through predictable, verifiable operations.',
            },
            systemLayers: [
                { name: 'Client Interface' },
                { name: 'API Gateway' },
                { name: 'Validation & Rules Engine' },
                { name: 'Ledger Logic' },
                { name: 'Data Store' },
            ],
            decisions: [
                {
                    title: 'Chose REST over GraphQL',
                    reason: 'Predictable scaling and simpler client contracts',
                    tradeoff: 'Less query flexibility',
                },
                {
                    title: 'Stateless API design',
                    reason: 'Horizontal scalability',
                    tradeoff: 'More responsibility on client',
                },
                {
                    title: 'Validation at API boundary',
                    reason: 'Data integrity',
                    tradeoff: 'Slight performance overhead',
                },
                {
                    title: 'Simple auth strategy (token-based)',
                    reason: 'Focus on core ledger logic',
                    tradeoff: 'Limited role granularity',
                },
            ],
            currentState: {
                status: 'Stable',
                worksWell: ['Transaction reliability', 'API consistency', 'Error handling'],
                refactorNext: ['Add real-time webhooks', 'Expand audit logging'],
            },
        },
    },
    {
        id: 'sukoon-ai',
        number: '02',
        title: 'Sukoon AI',
        description: 'AI-powered mental wellness concept focusing on empathy and ethical design.',
        focus: ['AI Logic', 'Ethical UX', 'Empathy-Driven Design'],
        status: 'Iterating',
        context: 'An exploration into how AI can provide meaningful mental health support while respecting user boundaries.',
        outcomes: ['Empathy-first interaction model', 'Privacy-focused architecture', 'Calm UI patterns'],
        chapters: {
            origin: {
                problem: 'Mental wellness tools often feel clinical or invasive—users need calm, not more noise.',
                audience: 'Individuals seeking gentle, private emotional support.',
                why: 'To prove AI can be kind without being manipulative.',
            },
            systemLayers: [
                { name: 'User Intent Layer' },
                { name: 'Prompt Mediation Layer' },
                { name: 'AI Reasoning Core' },
                { name: 'Safety & Tone Filter' },
                { name: 'Response Output' },
            ],
            decisions: [
                {
                    title: 'Limited AI responses by intent categories',
                    reason: 'Prevent harmful or misleading output',
                    tradeoff: 'Reduced conversational freedom',
                },
                {
                    title: 'No persistent user profiling',
                    reason: 'Emotional safety and privacy',
                    tradeoff: 'Less personalization',
                },
                {
                    title: 'Soft language rules baked into prompts',
                    reason: 'Emotional sensitivity',
                    tradeoff: 'Less "clever" responses',
                },
            ],
            currentState: {
                status: 'Iterating',
                worksWell: ['Tone consistency', 'User trust signals', 'Boundary respect'],
                refactorNext: ['Expand intent categories', 'Improve edge case handling'],
            },
        },
    },
    {
        id: 'ecommerce-platform',
        number: '03',
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution with scalable frontend and backend systems.',
        focus: ['Frontend Systems', 'Backend APIs', 'Scalability'],
        status: 'Stable',
        context: 'A complete shopping experience from product discovery to checkout, built for performance.',
        outcomes: ['Responsive product catalog', 'Secure payment integration', 'Order management system'],
        chapters: {
            origin: {
                problem: 'E-commerce sites often feel bloated—fast, clean, and trustworthy is rare.',
                audience: 'Online shoppers who value speed and clarity.',
                why: 'To demonstrate full-stack coordination at production scale.',
            },
            systemLayers: [
                { name: 'UI Components' },
                { name: 'State Management' },
                { name: 'API Communication' },
                { name: 'Business Logic' },
                { name: 'Database' },
            ],
            decisions: [
                {
                    title: 'Component-driven UI architecture',
                    reason: 'Maintainability at scale',
                    tradeoff: 'Initial setup time',
                },
                {
                    title: 'Client-side state for cart',
                    reason: 'Faster UX',
                    tradeoff: 'Sync complexity',
                },
                {
                    title: 'Separated public vs admin logic',
                    reason: 'Security and clarity',
                    tradeoff: 'More routing logic',
                },
            ],
            currentState: {
                status: 'Stable',
                worksWell: ['Page load speed', 'Checkout flow', 'Product filtering'],
                refactorNext: ['Add wishlist feature', 'Improve search relevance'],
            },
        },
    },
    {
        id: 'ai-python-concept',
        number: '04',
        title: 'AI Python Agent',
        description: 'Conceptual AI agent that analyzes data patterns and suggests optimizations.',
        focus: ['Data Analysis', 'Behavioral Insights', 'Python Architecture'],
        status: 'Concept',
        context: 'An experimental agent designed to process user and city behavior data, providing actionable insights.',
        outcomes: ['Pattern recognition algorithms', 'Insight generation engine', 'Modular architecture'],
        chapters: {
            origin: {
                problem: 'Raw data is useless without interpretation—decision-makers need actionable signals.',
                audience: 'Analysts and planners working with behavioral datasets.',
                why: 'To explore how AI can surface meaning from noise.',
            },
            systemLayers: [
                { name: 'Input Signals' },
                { name: 'Data Interpretation' },
                { name: 'Decision Logic' },
                { name: 'Suggestion Engine' },
                { name: 'Feedback Loop' },
            ],
            decisions: [
                {
                    title: 'Modular agent architecture',
                    reason: 'Easy experimentation',
                    tradeoff: 'More abstraction',
                    isExploratory: true,
                },
                {
                    title: 'Rule-guided AI output',
                    reason: 'Trust and explainability',
                    tradeoff: 'Reduced autonomy',
                    isExploratory: true,
                },
            ],
            currentState: {
                status: 'Conceptual Experiment',
                worksWell: ['Architecture clarity', 'Modular thinking'],
            },
        },
    },
];

export const capabilities: Capability[] = [
    {
        id: 'component-systems',
        title: 'Designing scalable component systems',
        description: 'Building reusable, maintainable UI architectures that grow with your product.',
        enables: 'Maintainable UI at scale',
        linkedSpecimens: ['ecommerce-platform', 'sukoon-ai'],
    },
    {
        id: 'backend-apis',
        title: 'Structuring backend APIs',
        description: 'Creating robust, well-documented APIs that power reliable applications.',
        enables: 'Reliable data flow and integrations',
        linkedSpecimens: ['quantum-ledger', 'ecommerce-platform'],
    },
    {
        id: 'ai-integration',
        title: 'Integrating AI into real products',
        description: 'Thoughtfully embedding AI capabilities that enhance rather than overwhelm.',
        enables: 'Intelligent features with ethical boundaries',
        linkedSpecimens: ['sukoon-ai', 'ai-python-concept'],
    },
    {
        id: 'calm-interfaces',
        title: 'Building calm, user-friendly interfaces',
        description: 'Designing experiences that feel natural, accessible, and genuinely helpful.',
        enables: 'User trust and engagement',
        linkedSpecimens: ['sukoon-ai', 'ecommerce-platform'],
    },
];
