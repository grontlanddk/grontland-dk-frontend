/** Google Business Profile rating shown on the site. Update by hand as reviews grow. */
export type GoogleReviews = {
  /** Average rating, 0–5. */
  rating: number;
  /** Number of reviews behind the average. */
  count: number;
  /** Public Google listing. */
  url: string;
};

export const GOOGLE_REVIEWS: GoogleReviews = {
  rating: 5.0,
  count: 1,
  url: "https://maps.google.com/?cid=11745197987800095230",
};
