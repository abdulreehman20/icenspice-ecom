/**
 * Google reviews shown on the storefront.
 * Swap this array for a future live Google Reviews sync without changing the carousel API.
 */
export type Review = {
  id: string;
  authorName: string;
  authorInitials: string;
  rating: number;
  text: string;
  relativeTime: string;
  source: "google";
};

export const reviews: Review[] = [
  {
    id: "rev-1",
    authorName: "Human",
    authorInitials: "HU",
    rating: 4,
    text: "Zinger Max was delicious and very filling. The server was polite and seemed like a nice guy too.",
    relativeTime: "2 months ago",
    source: "google",
  },
  {
    id: "rev-2",
    authorName: "Erum Workaholic",
    authorInitials: "EW",
    rating: 5,
    text: "I visited this place for the first time and ordered Mix Grill and I definitely recommend it.",
    relativeTime: "5 months ago",
    source: "google",
  },
  {
    id: "rev-3",
    authorName: "Nazish Ansari",
    authorInitials: "NA",
    rating: 5,
    text: "Fresh, delicious food with friendly staff, clean place, and quick service. Highly recommend Ice N Spice!",
    relativeTime: "5 months ago",
    source: "google",
  },
  {
    id: "rev-4",
    authorName: "Kabeerovic",
    authorInitials: "KA",
    rating: 5,
    text: "Crispy, well-cooked broast with fast 10-min service, fresh food, and good packaging. Recommended 👍",
    relativeTime: "3 years ago",
    source: "google",
  },
  {
    id: "rev-5",
    authorName: "Umair Khan",
    authorInitials: "UK",
    rating: 4,
    text: "Tried their Arabic wrap and it tasted awesome! Great experience with both indoor and open-air dining.",
    relativeTime: "a month ago",
    source: "google",
  },
  {
    id: "rev-6",
    authorName: "khalid munir",
    authorInitials: "KM",
    rating: 5,
    text: "Favorite Zinger Burger for over 15 years with the same standard! Always love the Accident burger too.",
    relativeTime: "2 years ago",
    source: "google",
  },
  {
    id: "rev-7",
    authorName: "umair merchant",
    authorInitials: "UM",
    rating: 3,
    text: "Good food quality, hygienic environment, and family atmosphere, though service delivery was quite slow.",
    relativeTime: "7 years ago",
    source: "google",
  },
  {
    id: "rev-8",
    authorName: "haniya irfan",
    authorInitials: "HI",
    rating: 4,
    text: "Great place for dinner with friends and family. Impressive taste—try the platter and Chicken Shashlik!",
    relativeTime: "5 months ago",
    source: "google",
  },
  {
    id: "rev-9",
    authorName: "Ismail javeed",
    authorInitials: "IJ",
    rating: 5,
    text: "Very good and tasty food reasonable price",
    relativeTime: "4 years ago",
    source: "google",
  },
  {
    id: "rev-10",
    authorName: "Omer Ali",
    authorInitials: "OA",
    rating: 3,
    text: "Lack of proper sitting arrangements, I found it bit conjusted, food was good though",
    relativeTime: "4 years ago",
    source: "google",
  },
];
