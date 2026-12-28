export interface Clause {
	whereValue: string;
	conditionValue: string;
	input: string;
	trophyPercentage: string;
}

export interface Card {
	population: any
	id: number;
	season: number;
	name: string;
	type: string;
	motto: string;
	category: string;
	region: string;
	flag: string;
	banner?: string
	cardcategory: string;
	description: string;
	badges: { [key: string]: string } | string;
	trophies: { [key: string]: string } | string;
	cte: boolean;
}
