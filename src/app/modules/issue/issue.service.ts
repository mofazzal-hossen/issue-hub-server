import { sql } from "../../../db";
// import { validateCreateIssue } from "./issue.validation";

import type {
  CreateIssuePayload,
  Issue,
} from "./issue.interface";
import { validateCreateIssue } from "./validation";

export const createIssue = async (
  payload: CreateIssuePayload,
  reporterId: number
): Promise<Issue> => {

  // 1. Validate Request Body
  validateCreateIssue(payload);

  const {
    title,
    description,
    type,
  } = payload;

  // 2. Optional: Check Reporter Exists
  const reporter = await sql`
    SELECT id
    FROM users
    WHERE id = ${reporterId};
  `;

  if (reporter.length === 0) {
    throw new Error("Reporter not found");
  }

  // 3. Insert Issue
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

  // 4. Return Created Issue
  return result[0] as Issue;
};