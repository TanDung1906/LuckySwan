/** Points of a full test where the duckling gets bigger. A swan has 850. */
export const marks = [300, 500, 700, 850];
/** The most a test can give, at the end of the lake. */
export const MOST = 990;

/** The next lily pad after these points, or nothing at the end. */
export const nextStop = (total: number) => [...marks, MOST].find((mark) => mark > total);
