import BaseEntity from "./BaseEntity";

export interface Article extends BaseEntity {
    title: string;
    content: string;
    category: 'News' | 'Education';
    isPremium: boolean;
    isSponsored?: boolean;
    author?: string;
}
