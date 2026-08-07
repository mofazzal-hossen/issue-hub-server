import type { CreateIssuePayload } from "./issue.interface";

export const validateCreateIssue = (
  payload: CreateIssuePayload
): void => {
  const { title, description, type } = payload;

  if (!title?.trim()) {
    throw new Error("Title is required");
  }

  if (title.length > 150) {
    throw new Error("Title cannot exceed 150 characters");
  }

  if (!description?.trim()) {
    throw new Error("Description is required");
  }

  if (description.length < 20) {
    throw new Error(
      "Description must be at least 20 characters"
    );
  }

  if (!["bug", "feature_request"].includes(type)) {
    throw new Error("Invalid issue type");
  }
};