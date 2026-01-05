export type ErrorViewModel = {
  title: string;
  message: string;
  severity: "info" | "warning" | "error";
};

const DEFAULT_VM: ErrorViewModel = {
  title: "We couldn’t complete your sign-in",
  message: "Please try again. If this keeps happening, contact support with your reference ID.",
  severity: "error",
};

export function mapAuth0Error(errorCode?: string): ErrorViewModel {
  switch ((errorCode ?? "").toLowerCase()) {
    case "access_denied":
      return {
        title: "Access denied",
        message: "This account is not allowed to sign in for this application. Contact support if you believe this is a mistake.",
        severity: "warning"
      };
    case "unauthorized":
      return {
        title: "We couldn’t verify this request",
        message: "Please try again. If the issue continues, contact support.",
        severity: "error"
      };
    case "invalid_request":
      return {
        title: "Invalid request",
        message: "Something in the sign-in request was missing or incorrect. Please try again.",
        severity: "error"
      };
    case "server_error":
      return {
        title: "Service temporarily unavailable",
        message: "Sign-in is temporarily unavailable. Please try again in a few minutes.",
        severity: "error"
      };
    default:
      return DEFAULT_VM;
  }
}
