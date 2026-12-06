export type ReviewSeed = {
  authorName: string;
  rating: number;
  comment: string;
  source: "google" | "website";
  isApproved: boolean;
  daysAgo: number;
};

/**
 * Public reviews shown when the database is unavailable. Only approved,
 * non-sensitive display names are stored. New website submissions are held
 * for moderation and displayed with an initial rather than a full surname.
 */
export const REVIEWS: ReviewSeed[] = [
  {
    authorName: "Jack F.",
    rating: 5,
    comment:
      "I am very pleased with Instant Services' attention to detail and work ethic. You can tell they want to leave a repair or installation with pride, knowing they have done a good job. They worked hard to correct a potentially dangerous historic installation and made sure every corner was covered. Thank you!",
    source: "google",
    isApproved: true,
    daysAgo: 310,
  },
  {
    authorName: "Amina S.",
    rating: 5,
    comment:
      "Najmul is brilliant — a great fault finder. I have used him so many times for all our electrical work and for our premises certificates. Amazing. Glad I found someone at last who can fix any electrical problem. 10/10.",
    source: "google",
    isApproved: true,
    daysAgo: 400,
  },
  {
    authorName: "S. A. Sarker",
    rating: 5,
    comment:
      "My kitchen outlet was broken. A few electricians had already tried to resolve the issue, but Nazmul did it in about 30 minutes. He is a skilled professional and very efficient. I am so appreciative. Thanks, Instant Services 247 LTD.",
    source: "google",
    isApproved: true,
    daysAgo: 420,
  },
  {
    authorName: "Jeba H.",
    rating: 5,
    comment:
      "Very good, experienced electrician who put up lights in my house. He was friendly and easy going, and I now recommend him to family and friends.",
    source: "google",
    isApproved: true,
    daysAgo: 440,
  },
  {
    authorName: "Chris T.",
    rating: 5,
    comment:
      "Brilliant electrician — great, effective and efficient service. Thank you very much. Will definitely be using again.",
    source: "google",
    isApproved: true,
    daysAgo: 470,
  },
  {
    authorName: "Rishika D.",
    rating: 5,
    comment: "Great service and polite staff.",
    source: "google",
    isApproved: true,
    daysAgo: 1000,
  },
  {
    authorName: "Foyaz A.",
    rating: 5,
    comment: "Professional service, very responsive and honest.",
    source: "google",
    isApproved: true,
    daysAgo: 1040,
  },
  {
    authorName: "Manny B.",
    rating: 5,
    comment: "Simply the best.",
    source: "google",
    isApproved: true,
    daysAgo: 1060,
  },
  {
    authorName: "Celest A.",
    rating: 5,
    comment:
      "Arrived promptly at the set time and provided a good service. I would use him again.",
    source: "google",
    isApproved: true,
    daysAgo: 1090,
  },
  {
    authorName: "Nilufa Y.",
    rating: 5,
    comment:
      "Excellent service from Instant Services 247 Ltd. They are simply brilliant at fault finding and fixing, whether domestic or commercial. A nice, clean transaction and the best value of all types of electrical work. I will use them again and recommend them to my network.",
    source: "google",
    isApproved: true,
    daysAgo: 1120,
  },
  {
    authorName: "Thomas A.",
    rating: 5,
    comment:
      "I am extremely grateful for Najmul's excellent professional work. I would not have known what to do without his help, timing and professional advice. He carefully considered my health needs, did a great job and did not overcharge. Excellent work.",
    source: "google",
    isApproved: true,
    daysAgo: 1400,
  },
  {
    authorName: "Print Lab",
    rating: 5,
    comment: "Nice service and support.",
    source: "google",
    isApproved: true,
    daysAgo: 1100,
  },
  {
    authorName: "Richard B.",
    rating: 5,
    comment:
      "Great service from Syed — prompt and professional, and I received my certificate the same day.",
    source: "google",
    isApproved: true,
    daysAgo: 1080,
  },
  {
    authorName: "Balwinder S.",
    rating: 1,
    comment:
      "Partly completed, then asked for more money to install the SPD as promised.",
    source: "google",
    isApproved: true,
    daysAgo: 1500,
  },
  {
    authorName: "Adriano",
    rating: 5,
    comment:
      "Great job from Najmul! Hard worker and his work is super professional.",
    source: "google",
    isApproved: true,
    daysAgo: 1520,
  },
  {
    authorName: "Abu S.",
    rating: 5,
    comment:
      "Brilliant work and recommended for any electrical work in the future.",
    source: "google",
    isApproved: true,
    daysAgo: 1540,
  },
  {
    authorName: "Ratul M.",
    rating: 5,
    comment: "Electrician Najmul Hasan was brilliant!",
    source: "google",
    isApproved: true,
    daysAgo: 1560,
  },
  {
    authorName: "Nadim H.",
    rating: 4,
    comment: "Great work.",
    source: "google",
    isApproved: true,
    daysAgo: 1580,
  },
  {
    authorName: "Sarah M.",
    rating: 5,
    comment:
      "Called at 9pm with no power in the kitchen. An electrician arrived within the hour, found a faulty socket and fixed it the same night. Fantastic service.",
    source: "website",
    isApproved: false,
    daysAgo: 6,
  },
  {
    authorName: "James O.",
    rating: 4,
    comment:
      "Good communication and a tidy job replacing our consumer unit. The certificate arrived the next day.",
    source: "website",
    isApproved: false,
    daysAgo: 14,
  },
];

export const APPROVED_REVIEWS = REVIEWS.filter((review) => review.isApproved);
