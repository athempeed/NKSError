export type Auth0ErrorQuery = {
  application?: string;
  user?:string,
  errorCode?:string,
  error?: string;
  error_description?: string;
  state?: string;
  extras: Record<string, string>;
};

export function parseQuery(search: string): Auth0ErrorQuery {
  const params = new URLSearchParams(search);
  const extras: Record<string, string> = {};

  params.forEach((value, key) => {
    extras[key] = value;
  });

  return {
    application: params.get("application") ?? undefined,
    user: params.get("user") ?? undefined,
    errorCode: params.get("error_code") ?? undefined,
    error: params.get("error") ?? undefined,
    error_description: params.get("error_description") ?? undefined,
    state: params.get("state") ?? undefined,
    extras
  };
}
