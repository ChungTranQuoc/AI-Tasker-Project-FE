import type { Skill } from "./skill";
 
//map theo response BE
export type JobPost = {
    jobPostId: number;
    clientId: number;
    title: string;  
    requirementDescription: string;
    businessGoal: string;
    mainFeatures: string;
    budgets: number;
    timeLine: string;
    jobpostStatus: string;
    skills : Skill[];
}

// form filter
export type JobPostFilter = {
    categoryId?: number;
    skillIds: number[];
    feeForm: number;
    feeTo: number;
}


//body gửi lên be bao gồm cả form filter
export type JobPostFilterRequest = {
    page: number; // be là 0 , fe là 1  
    size: number;
    sortBy: string;
    sortDirection: "ASCENDING" | "DESCENDING";
    search: string;
    filter: JobPostFilter;
}