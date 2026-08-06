export type IssueType = "bug" | "feature_request";

export type IssueStatus =
  | "open"
  | "in_progress"
  | "resolved";

export interface CreateIssuePayload {
  title: string;
  description: string;
  type: IssueType;
}