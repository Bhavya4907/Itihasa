// Only a local development server can opt into the single-user editorial prototype.
export const localEditorialEnabled =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_ENABLE_LOCAL_EDITORIAL === "true";
