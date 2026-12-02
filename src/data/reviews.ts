export interface CustomerStory {
  id: string;
  image: string;
  imageAlt: string;
  quote: string;
  author: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  initial: string;
  rating: number;
  text: string;
}

export const CARDORA_GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=cardora&oq=cardora&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQRRg8MgYIAhBFGDwyDwgDEC4YChivARjHARiABDILCAQQABgKGAsYgAQyCwgFEAAYChgLGIAEMgsIBhAAGAoYCxiABDIGCAcQRRg80gEIMjgxMGowajeoAgiwAgHxBRTGNHBoyF19&sourceid=chrome&ie=UTF-8&zx=1764666449357&no_sw_cr=1#lrd=0x882b3f8957c9a033:0x9a07057d8dafccb0,1,,,,";

export const CARDORA_FINANCE_IFRAME_URL =
  "https://cardora.zopsoftware.com/api/templates/render/27";

// Customer stories displayed on the homepage
export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: "story-sedan",
    image: "/images/story-sebastian.jpg",
    imageAlt: "Happy Cardora customer holding car keys beside his blue sedan",
    quote:
      "The process was simple and stress-free. I got approved the same day and I'm back on the road!",
    author: "Michael R.",
  },
  {
    id: "story-suv",
    image: "/images/story-nicola.jpg",
    imageAlt: "Smiling Cardora customer with her white SUV topped with a green bow",
    quote:
      "I never thought getting a car could be this easy. Cardora made it happen for me!",
    author: "Andrea M.",
  },
  {
    id: "story-truck",
    image: "/images/story-avinash.jpg",
    imageAlt: "Tradesman leaning proudly beside his pickup truck from Cardora",
    quote:
      "As a trades worker, I needed a reliable truck fast. Cardora got me approved and into the perfect truck for work.",
    author: "Dave P.",
  },
];

// Full verbatim Google Reviews displayed on cardora.ca
export const CARDORA_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "avinash",
    author: "Avinash Ramlal",
    initial: "A",
    rating: 5,
    text: "I was in the market for a new truck. I recently purchased my GMC Sierra 1500 from Cardora. I had the pleasure of dealing with Derik. Derik was informative, patient and was so helpful when it came to the whole process. Even though I had a few setbacks, he made sure everything went smoothly and helped me throughout the process. I really appreciate his support and would highly recommend Cardora!",
  },
  {
    id: "nicola",
    author: "Nicola Harrison",
    initial: "N",
    rating: 5,
    text: "I recently purchased my Toyota RAV4 from Cardora. I had the pleasure of dealing with Derik. This was such an amazing experience. Derik was informative, patient and was so helpful. I had a bit of a set back during the process but Derik was understanding, supportive, and helped me work through everything. He made the experience much easier, and I truly appreciate his help. I would definitely recommend Cardora!",
  },
  {
    id: "chantie",
    author: "Chantié M",
    initial: "C",
    rating: 5,
    text: "Firstly, this is such an amazing place, 10/10 would come back to purchase a vehicle. The customer service is great. Sania is amazing! both representatives at the front were super easy to talk to, everyone has an amazing personality, such a warm and welcoming environment.",
  },
  {
    id: "sebastian",
    author: "Sebastian Palacios",
    initial: "S",
    rating: 5,
    text: "Amazing experience at Cardora Dealership! The staff was professional, honest, and very helpful throughout the entire process. They made buying a vehicle smooth and stress free, answered all my questions, and went above and beyond to make sure everything went smoothly. I highly recommend Cardora to anyone looking to purchase a vehicle!",
  },
  {
    id: "ciera",
    author: "Ciera",
    initial: "C",
    rating: 5,
    text: "If you’re ever looking for a car and need everything done with professionalism. Ask for Andy he is the best! The team is amazing you will not be disappointed!",
  },
  {
    id: "kudus",
    author: "kudus rasheed",
    initial: "K",
    rating: 5,
    text: "Nice doing business with you, I have a very smooth deal with him ✅ thank you once again",
  },
];
