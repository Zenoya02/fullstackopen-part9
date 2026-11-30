import axios from 'axios';

interface ValidationIssue {
  path: (string | number)[];
  message: string;
}

const isValidationIssueList = (value: unknown): value is ValidationIssue[] =>
  Array.isArray(value) &&
  value.every((issue) => typeof issue === 'object' && issue !== null && 'message' in issue);

// narrows the axios error so that the reason from the backend can be shown
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === 'object' && data !== null && 'error' in data) {
      if (isValidationIssueList(data.error)) {
        return data.error
          .map((issue) => `Error: incorrect ${issue.path.join('.')}: ${issue.message}`)
          .join(', ');
      }
    }

    return error.message;
  }

  return 'Unknown error';
};
