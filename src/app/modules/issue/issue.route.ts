import { Router } from "express";

import * as IssueController from "./issue.controller";

import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("contributor", "maintainer"),
  IssueController.createIssue
);

router.get(
  "/",
  IssueController.getAllIssues
);

router.get(
  "/:id",
  IssueController.getSingleIssue
);

router.patch(
  "/:id",
  authenticate,
  IssueController.updateIssue
);

router.delete(
  "/:id",
  authenticate,
  authorize("maintainer"),
  IssueController.deleteIssue
);

export default router;