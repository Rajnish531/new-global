export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  country?: string;
  service: string;
  /** Set to true only when the quote has been approved for publication. */
  approved: boolean;
};

/**
 * Client feedback is published only with written permission from the client.
 * Add an entry here with `approved: true` once the quote has been signed off
 * and it will appear on the homepage and the About page automatically.
 */
export const testimonials: Testimonial[] = [];

export const approvedTestimonials = testimonials.filter(
  (testimonial) => testimonial.approved,
);
