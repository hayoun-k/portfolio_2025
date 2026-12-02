// How long the greeting has already been on screen when the page script starts.
// On a fast load the script runs as the page first paints, and the opening plays in full.
// On a slow one the greeting has been read for a while already, so the opening must not
// retype what is on screen or hold the cloth back any longer.
const fcp = performance.getEntriesByName("first-contentful-paint")[0];

export const greetingShownMs = fcp ? Math.max(0, performance.now() - fcp.startTime) : 0;

// Past this, retyping the visible greeting would read as a flash, not a type-in.
export const ARRIVED_LATE = greetingShownMs > 300;
