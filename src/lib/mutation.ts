/** react-query v3 reports a running mutation as `isLoading`, TanStack Query v5 as `isPending`. */
type PendingFlag = { isLoading: boolean } | { isPending: boolean };

export type MinimalMutationResult<TData = unknown, TError = unknown> = {
  isIdle: boolean;
  isSuccess: boolean;
  isError: boolean;
  data?: TData;
  error?: TError | null;
} & PendingFlag;

export const isMutationPending = (mutation: PendingFlag): boolean =>
  'isPending' in mutation ? mutation.isPending : mutation.isLoading;
