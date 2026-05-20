import BaseEntity from "./BaseEntity";

export interface Opportunity extends BaseEntity {
    title: string;
    issuer: string;
    rate: string;
    duration: string;
    type: 'Bond' | 'IPO' | 'Investment';
    description: string;
    subscriptionModality?: string;
}
