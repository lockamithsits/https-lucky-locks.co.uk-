export type Review = {
  name: string;
  when: string;
  text: string;
  reply?: string;
};

/**
 * 24 REAL verbatim Google reviews, owner-pasted 2026-11-08, newest first.
 * 7 texts are truncated in the source ("… More") — shown AS SUPPLIED, never completed.
 * GBP attribute price tags (£50–100 / £100–150) are NOT shown: they are listing
 * metadata, not review text, and the site publishes no £ figures.
 * Review-quoted times/prices inside the quoted text are CUSTOMER WORDS ONLY.
 */
export const REVIEWS: Review[] = [
  {
    name: "Sophia Pusey",
    when: "6 days ago",
    text: "Very efficient service and affordable. Would definitely recommend. Thank you Phillip",
    reply: "Thank you!😁",
  },
  {
    name: "Stock",
    when: "a week ago",
    text: "Arrived very quickly, opened the door in moments and was half the price of the next quote, absolutely phenomenal service",
    reply: "Thank you very much!",
  },
  {
    name: "Liv Cundy",
    when: "2 weeks ago",
    text: "Very swift and professional",
    reply: "Thanks very much!",
  },
  {
    name: "Nancy Breton",
    when: "a month ago",
    text: "Very quick service, they are kind and get the job done well. Will happily use them again if I ever need to. … More",
    reply: "Thanks very much.",
  },
  {
    name: "Bertie IP",
    when: "2 months ago",
    text: "Phillip was super communicative when we first spoke about the problem, and then solved the issue with diligence. Hassle free and really friendly throughout. Thanks for your help! … More",
    reply: "Thank you for the positive review.",
  },
  {
    name: "SP",
    when: "2 months ago",
    text: "Super fast, great communication, incredibly friendly and understanding, transparent pricing and most importantly got me back in my flat in no time. Highly recommend!",
    reply: "Thanks very much.",
  },
  {
    name: "Kola Sliwinska",
    when: "2 months ago",
    text: "The best service ever! Super reliable and literally saved my life when I locked myself out:) … More",
    reply: "Thank you!",
  },
  {
    name: "Luke",
    when: "5 months ago",
    text: "Locked myself out of my flat 10pm on a Saturday night. Lucky Locks answered straight away and were here within 15 minutes. Responsive and efficient and for a good price",
    reply: "Thank you!",
  },
  {
    name: "abigail mcmahon",
    when: "6 months ago",
    text: "Great service. So efficient and a good price too. Fixed a lock that had been misaligned. Fixed within 5 mins!",
    reply: "Thanks very much.",
  },
  {
    name: "Filly G",
    when: "6 months ago",
    text: "You never want to be in a position to need an emergency callout but such a relief having reliable locksmith when you do. I found him online and he picked up call straight away, gave me a quote on the phone and arrived within 10mins. 8pm on … More",
    reply: "Happy to help! Thanks for the review.",
  },
  {
    name: "Mih Balo",
    when: "10 months ago",
    text: "Amazing job🫡",
  },
  {
    name: "Kimberley Uguru",
    when: "11 months ago",
    text: "Unlocked my door instantly and was very polite, even asked if he should remove his shoes when coming in. Upfront with how much it would cost when I called and seemed to be the standard charge for a locksmith",
    reply: "Thanks very much for the review. 🙂",
  },
  {
    name: "Lindsay Batty-Smith",
    when: "a year ago",
    text: "Philip has been a hero today when 2 oldies locked themselves out. He was here in minutes and did a great job. Can't recommend more highly. We will recommend you to everyone. Thank you Philip.",
    reply: "Happy to help! Thanks.",
  },
  {
    name: "Lesley Harding",
    when: "a year ago",
    text: "A big thank you to Phillip. Locked my keys inside the flat, arrived within 5 mins, done a great quick job. Very polite, helpful and … More",
    reply: "Thanks very much!",
  },
  {
    name: "Fez Tunc",
    when: "a year ago",
    text: "Amazing service. Was stuck outside and lucky locks arrived within 15mins and got me in the house. … More",
    reply: "Thanks very much!",
  },
  {
    name: "Jane Headley",
    when: "a year ago",
    text: "I had a great experience with Lucky Locks. I popped out to walk the dog during my lunch break but the door wouldn't open when I came back. They arrived quickly as I was supposed to be working from home and were very … More",
    reply: "Thank you very much!",
  },
  {
    name: "Renwar Karim",
    when: "a year ago",
    text: "Philip was very fast from receiving my call to arriving on my doorstep and he successfully got me back into my flat using a method that caused no damage to the door or lock. Lifesaver!! Thank you",
    reply: "Thanks very much!",
  },
  {
    name: "James Pham",
    when: "a year ago",
    text: "Super fast + reliable and honest business. Everyone should recommend this company to their friends and family.",
    reply: "Thanks very much!",
  },
  {
    name: "Yakup Sahin",
    when: "a year ago",
    text: "I have been recommended this company from a friend. I can say I have received a Great service. Good luck",
    reply: "Thanks so much. And Happy New Year!",
  },
  {
    name: "J G",
    when: "a year ago",
    text: "Was able to accommodate time change requests and was very good at finding solutions. Would recommend him to anyone with locksmith issues",
    reply: "Thanks very much.",
  },
  {
    name: "Edward Thomas",
    when: "a year ago",
    text: "Came quick and was a lovely bloke. Recommend.",
    reply: "Thanks very much mate.",
  },
  {
    name: "Diogo Filipe",
    when: "a year ago",
    text: "Efficient and reliable at very affordable rates that can be negotiated.",
    reply: "Thanks very much.",
  },
  {
    name: "Mobayode Yoloye",
    when: "a year ago",
    text: "Very efficient, professional and gets the job done",
    reply: "Thank you.",
  },
  {
    name: "UNKNOWN",
    when: "a year ago",
    text: "Great. Quick and professional.",
  },
];
