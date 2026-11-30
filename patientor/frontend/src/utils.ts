import axios from "axios";

interface ValidationIssue {
  path: (string | number)[];
  message: string;
}

const isValidationIssueList = (value: unknown): value is ValidationIssue[] =>
  Array.isArray(value) &&
  value.every((issue) => typeof issue === "object" && issue !== null && "message" in issue);

// turns an error from the backend into a message for the user
export const getErrorMessage = (e: unknown): string => {
  if (axios.isAxiosError(e)) {
    const data: unknown = e.response?.data;

    if (typeof data === "string") {
      return data;
    }

    // the backend sends the zod validation issues in the field error
    if (typeof data === "object" && data !== null && "error" in data) {
      const error = data.error;
      if (isValidationIssueList(error)) {
        return error
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join(", ");
      }
    }

    return e.message;
  }

  return "Unknown error";
};

export const assertNever = (value: never): never => {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
};
