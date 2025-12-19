export interface Hero {
    id: string;
    name: string;
    description: string;
    color: string;
    imageSrc: string;
    voiceSrc: string;
}

export interface Player {
    id: number;
    name: string;
    assignedHero: Hero | null;
}

export interface SpinResult {
    playerId: number;
    hero: Hero;
}
