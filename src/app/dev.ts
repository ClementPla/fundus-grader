/**
 * Developer mode. When true, the session header shows a "Dev: auto-grade"
 * button that fills the grading form with random values and submits it,
 * going through the same code paths as a real reader (events, AI reveal,
 * keep/update decision) so the results DB can be inspected end to end.
 *
 * MUST be false for any build given to readers.
 */
export const DEV = false;
