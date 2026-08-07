

import type { CreateIssuePayload, UpdateIssuePayload } from "./issue.interface";

export const createIssue = async (
    payload: CreateIssuePayload,
    reporterId: number
) => {

};

export const getAllIssues = async () => { };

export const getSingleIssue = async (
    id: number
) => { };

export const updateIssue = async (

    id: number,
    payload: UpdateIssuePayload,
    userId: number,
    role: string
) => { }

export const deleteIssue = async(
id: number
)=>{}