

import { sql } from "../../../db";
import type {
  CreateIssuePayload,
  Issue,
} from "./issue.interface";

export const createIssue = async (
  payload: CreateIssuePayload,
  reporterId: number
): Promise<Issue> => {

  const {
    title,
    description,
    type,
  } = payload;

  const result = await sql`
    INSERT INTO issues (
      title,
      description,
      type,
      reporter_id
    )
    VALUES (
      ${title},
      ${description},
      ${type},
      ${reporterId}
    )
    RETURNING *;
  `;

  return result[0] as Issue;
};