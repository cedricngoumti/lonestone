import BaseEntity from "./BaseEntity";

export interface Term extends BaseEntity {
    term: string;
    definition: string;
}
