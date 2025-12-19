export interface SystemLayer {
    name: string;
    description?: string;
}

export interface Decision {
    title: string;
    reason: string;
    tradeoff: string;
    isExploratory?: boolean; // For concept-stage projects
}

export interface SpecimenChapters {
    origin: {
        problem: string;
        audience: string;
        why: string;
    };
    systemLayers: SystemLayer[];
    decisions: Decision[];
    currentState: {
        status: string;
        worksWell: string[];
        refactorNext?: string[];
    };
}

export interface Specimen {
    id: string;
    number: string;
    title: string;
    description: string;
    focus: string[];
    status: 'Stable' | 'Iterating' | 'Concept';
    context?: string;
    outcomes?: string[];
    chapters: SpecimenChapters;
}

export interface Capability {
    id: string;
    title: string;
    description: string;
    enables: string;
    linkedSpecimens: string[];
}
