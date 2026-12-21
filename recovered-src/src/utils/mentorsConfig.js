/**
 * Centralized configuration for mentor images across different routes
 * Each route contains an array of all mentor image paths used for that route
 */

export const mentorsConfig = {
  // Generalist Fellowship page (13 images)
  "/6-month-ai-generalist-fellowship": [
    "/Mentors/aigfmentors/aigfnm1.webp",
    "/Mentors/aigfmentors/aigfnm2.webp",
    "/Mentors/aigfmentors/aigfnm3.webp",
    "/Mentors/aigfmentors/aigfnm4.webp",
    "/Mentors/aigfmentors/aigfnm5.webp",
    "/Mentors/aigfmentors/aigfnm6.webp",
    "/Mentors/aigfmentors/aigfnm7.webp",
    "/Mentors/aigfmentors/aigfnm8.webp",
    "/Mentors/aigfmentors/aigfnm9.webp",
    "/Mentors/aigfmentors/aigfnm10.webp",
    "/Mentors/aigfmentors/aigfnm11.webp",
    "/Mentors/aigfmentors/aigfnm12.webp",
    "/Mentors/aigfmentors/aigfnm13.webp",
  ],

  // Engineer Fellowship page (5 images)
  "/6-month-ai-engineering": [
    "/Mentors/aiefmentors/aiefnm1.webp",
    "/Mentors/aiefmentors/aiefnm2.webp",
    "/Mentors/aiefmentors/aiefnm3.webp",
    "/Mentors/aiefmentors/aiefnm4.webp",
    "/Mentors/aiefmentors/aiefnm5.webp",
  ],

  "/2-day-ai-mastermind": [
    "/Mentors/mmnm1.webp",
    "/Mentors/aiefmentors/aiefnm5.webp",
    "/Mentors/aigfmentors/aigfnm2.webp",
    "/Mentors/aigfmentors/aigfnm5.webp",
    "/Mentors/aigfmentors/aigfnm13.webp",
  ],
  "/2-day-ai-engineering-mastermind": [
    "/Mentors/aigfmentors/aigfnm8.webp",
    "/Mentors/aiefmentors/aiefnm5.webp",
    "/Mentors/mmnm1.webp",
  ],
  "/engineering-accelerator": [
    "/Mentors/aigfmentors/aigfnm8.webp",
    "/Mentors/aiefmentors/aiefnm5.webp",
    "/Mentors/mmnm1.webp",
    "/Mentors/aigfmentors/aigfnm8.webp",
    "/Mentors/aiefmentors/aiefnm3.webp",
  ],
};


/**
 * Get mentor images array for a given route path
 * @param {string} pathname - The route pathname (e.g., "/6-month-ai-generalist-fellowship")
 * @returns {Array<string>} Array of mentor image paths
 */
export const getMentorsConfig = (pathname) => {
  return mentorsConfig[pathname] || [];
};
