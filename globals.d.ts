interface Window {
  invokeNative?: (native: string, ...args: unknown[]) => unknown;
}
