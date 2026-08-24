import type { Experience } from "@/types/experience";

export const EXPERIENCES: Experience[] = [
  {
    id: "adventure-bangkok-thailand",
    title: "Canyon Trekking Adventure in Bangkok (Waivers Signed, Feelings Not Insured)",
    description: "Strap in for canyon trekking in Bangkok — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Thailand looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Bangkok, Thailand",
    price: 71,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/adventure-bangkok-thailand/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"I cried. It was probably the wind.\" — Sensitive Traveler",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "adventure-bangkok-thailand-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "adventure-bangkok-thailand-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "adventure-bangkok-thailand-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "adventure-bangkok-thailand-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "culture-bangkok-thailand",
    title: "Old Town Heritage Walk in Bangkok (Gift Shop Exit Mandatory)",
    description: "Join a walk through Bangkok's old town led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Thailand — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Bangkok, Thailand",
    price: 47,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/culture-bangkok-thailand/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"I came for the photo, I stayed out of confusion.\" — Tourist",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "culture-bangkok-thailand-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "culture-bangkok-thailand-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "culture-bangkok-thailand-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "food-bangkok-thailand",
    title: "Street Food Tasting Tour in Bangkok (Portion Sizes Optimistic)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a street food through Bangkok. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Thailand's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Bangkok, Thailand",
    price: 63,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/food-bangkok-thailand/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"I have never laughed or suffered more simultaneously.\" — Local Legend",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "food-bangkok-thailand-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "food-bangkok-thailand-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "food-bangkok-thailand-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "food-bangkok-thailand-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "wellness-bangkok-thailand",
    title: "Sunrise Yoga Retreat in Bangkok (Chakras Realigned, Legally)",
    description: "Surrender your phone, your posture, and possibly your dignity for a sunrise yoga experience in Bangkok. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Thailand has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Bangkok, Thailand",
    price: 89,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/wellness-bangkok-thailand/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Booked it twice by accident. No regrets either time.\" — Loyal Fan",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "wellness-bangkok-thailand-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "wellness-bangkok-thailand-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "wellness-bangkok-thailand-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "nature-bangkok-thailand",
    title: "Glacier Expedition in Bangkok (Bugs Included, Free Of Charge)",
    description: "Venture into the glacier around Bangkok, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Thailand scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Bangkok, Thailand",
    price: 110,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/nature-bangkok-thailand/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Five stars. Would not survive a sixth.\" — Adventurer",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "nature-bangkok-thailand-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "nature-bangkok-thailand-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "nature-bangkok-thailand-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "nature-bangkok-thailand-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "adventure-split-croatia",
    title: "Sea Kayaking Adventure in Split (Bring Your Own Adrenaline, Ours Ran Out)",
    description: "Strap in for sea kayaking in Split — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Croatia looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Split, Croatia",
    price: 78,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/adventure-split-croatia/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Told everyone back home. They didn't believe me.\" — Storyteller",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "adventure-split-croatia-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "adventure-split-croatia-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "adventure-split-croatia-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "culture-split-croatia",
    title: "Temple Heritage Walk in Split (Historically Accurate, Probably)",
    description: "Join a walk through Split's temple led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Croatia — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Split, Croatia",
    price: 54,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/culture-split-croatia/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Somehow exactly what I didn't know I needed.\" — Convert",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "culture-split-croatia-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "culture-split-croatia-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "culture-split-croatia-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "culture-split-croatia-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "food-split-croatia",
    title: "Night Market Tasting Tour in Split (Mystery Ingredient Included)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a night market through Split. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Croatia's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Split, Croatia",
    price: 70,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/food-split-croatia/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"My travel insurance agent has some questions.\" — Thrill Seeker",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "food-split-croatia-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "food-split-croatia-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "food-split-croatia-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "wellness-split-croatia",
    title: "Thermal Spa Retreat in Split (Phones Confiscated For Your Own Good)",
    description: "Surrender your phone, your posture, and possibly your dignity for a thermal spa experience in Split. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Croatia has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Split, Croatia",
    price: 96,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/wellness-split-croatia/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"My feet are still recovering. My soul, however, thrives.\" — Optimist",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "wellness-split-croatia-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "wellness-split-croatia-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "wellness-split-croatia-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "wellness-split-croatia-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "nature-split-croatia",
    title: "Rainforest Canopy Expedition in Split (Nature, Surprisingly Nature-y)",
    description: "Venture into the rainforest canopy around Split, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Croatia scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Split, Croatia",
    price: 117,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/nature-split-croatia/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Booked on a whim. Left with a personality change.\" — New Person",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "nature-split-croatia-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "nature-split-croatia-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "nature-split-croatia-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "adventure-lisbon-portugal",
    title: "Desert Safari Adventure in Lisbon (Certified By Nobody In Particular)",
    description: "Strap in for desert safari in Lisbon — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Portugal looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Lisbon, Portugal",
    price: 85,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/adventure-lisbon-portugal/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Underpromised, wildly overdelivered, mildly concerning.\" — Realist",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "adventure-lisbon-portugal-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "adventure-lisbon-portugal-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "adventure-lisbon-portugal-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "adventure-lisbon-portugal-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "culture-lisbon-portugal",
    title: "Colonial Quarter Heritage Walk in Lisbon (Now With Extra Legends)",
    description: "Join a walk through Lisbon's colonial quarter led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Portugal — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Lisbon, Portugal",
    price: 61,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/culture-lisbon-portugal/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Would recommend, mostly out of spite.\" — Verified Traveler",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "culture-lisbon-portugal-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "culture-lisbon-portugal-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "culture-lisbon-portugal-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "food-lisbon-portugal",
    title: "Wine & Tapas Tasting Tour in Lisbon (Spice Level: Regret)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a wine & tapas through Lisbon. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Portugal's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Lisbon, Portugal",
    price: 77,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/food-lisbon-portugal/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"I cried. It was probably the wind.\" — Sensitive Traveler",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "food-lisbon-portugal-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "food-lisbon-portugal-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "food-lisbon-portugal-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "food-lisbon-portugal-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "wellness-lisbon-portugal",
    title: "Guided Meditation Retreat in Lisbon (Inner Peace Not Guaranteed, Nap Is)",
    description: "Surrender your phone, your posture, and possibly your dignity for a guided meditation experience in Lisbon. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Portugal has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Lisbon, Portugal",
    price: 103,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/wellness-lisbon-portugal/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"I came for the photo, I stayed out of confusion.\" — Tourist",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "wellness-lisbon-portugal-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "wellness-lisbon-portugal-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "wellness-lisbon-portugal-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "nature-lisbon-portugal",
    title: "Coastal Cliffs Expedition in Lisbon (Views Guaranteed, Wi-Fi Not)",
    description: "Venture into the coastal cliffs around Lisbon, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Portugal scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Lisbon, Portugal",
    price: 124,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/nature-lisbon-portugal/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"I have never laughed or suffered more simultaneously.\" — Local Legend",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "nature-lisbon-portugal-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "nature-lisbon-portugal-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "nature-lisbon-portugal-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "nature-lisbon-portugal-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "adventure-kyoto-japan",
    title: "Via Ferrata Climbing Adventure in Kyoto (Safety Third)",
    description: "Strap in for via ferrata climbing in Kyoto — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Japan looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Kyoto, Japan",
    price: 92,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/adventure-kyoto-japan/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"The brochure undersold this by a lot, honestly.\" — Believer",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "adventure-kyoto-japan-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "adventure-kyoto-japan-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "adventure-kyoto-japan-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "culture-kyoto-japan",
    title: "Artisan Market Heritage Walk in Kyoto (Facts May Be Slightly Embellished)",
    description: "Join a walk through Kyoto's artisan market led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Japan — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Kyoto, Japan",
    price: 68,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/culture-kyoto-japan/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Genuinely can't stop thinking about it. Send help.\" — Anonymous",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "culture-kyoto-japan-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "culture-kyoto-japan-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "culture-kyoto-japan-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "culture-kyoto-japan-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "food-kyoto-japan",
    title: "Spice Market Tasting Tour in Kyoto (Napkins Recommended, Dignity Not)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a spice market through Kyoto. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Japan's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Kyoto, Japan",
    price: 84,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/food-kyoto-japan/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Told everyone back home. They didn't believe me.\" — Storyteller",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "food-kyoto-japan-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "food-kyoto-japan-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "food-kyoto-japan-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "wellness-kyoto-japan",
    title: "Ayurvedic Massage Retreat in Kyoto (Zen Level: Mild To Aggressive)",
    description: "Surrender your phone, your posture, and possibly your dignity for a ayurvedic massage experience in Kyoto. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Japan has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Kyoto, Japan",
    price: 110,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/wellness-kyoto-japan/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Somehow exactly what I didn't know I needed.\" — Convert",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "wellness-kyoto-japan-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "wellness-kyoto-japan-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "wellness-kyoto-japan-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "wellness-kyoto-japan-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "nature-kyoto-japan",
    title: "Volcano Crater Expedition in Kyoto (Guide Narrates Like A Documentary, Deadpan)",
    description: "Venture into the volcano crater around Kyoto, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Japan scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Kyoto, Japan",
    price: 131,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/nature-kyoto-japan/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"My travel insurance agent has some questions.\" — Thrill Seeker",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "nature-kyoto-japan-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "nature-kyoto-japan-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "nature-kyoto-japan-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "adventure-cape-town-south-africa",
    title: "Whitewater Rafting Adventure in Cape Town (As Seen On Nobody's Instagram (Yet))",
    description: "Strap in for whitewater rafting in Cape Town — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. South Africa looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Cape Town, South Africa",
    price: 99,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/adventure-cape-town-south-africa/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Ten out of ten, negative one regrets.\" — Math Enthusiast",
    imageCaption: "Photo taken before anyone got tired.",
    reviews: [
      {
        id: "adventure-cape-town-south-africa-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "adventure-cape-town-south-africa-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "adventure-cape-town-south-africa-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "adventure-cape-town-south-africa-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "culture-cape-town-south-africa",
    title: "Royal Palace Heritage Walk in Cape Town (Guide Studied This For Exactly One Semester)",
    description: "Join a walk through Cape Town's royal palace led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see South Africa — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Cape Town, South Africa",
    price: 30,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/culture-cape-town-south-africa/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Better than my last three relationships, honestly.\" — A Regular",
    imageCaption: "This is what marketing looked like on a good day.",
    reviews: [
      {
        id: "culture-cape-town-south-africa-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "culture-cape-town-south-africa-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "culture-cape-town-south-africa-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "food-cape-town-south-africa",
    title: "Cooking Class Tasting Tour in Cape Town (Calorie Counting Not Invited)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a cooking class through Cape Town. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. South Africa's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Cape Town, South Africa",
    price: 31,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/food-cape-town-south-africa/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Underpromised, wildly overdelivered, mildly concerning.\" — Realist",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "food-cape-town-south-africa-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "food-cape-town-south-africa-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "food-cape-town-south-africa-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "food-cape-town-south-africa-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "wellness-cape-town-south-africa",
    title: "Forest Bathing Retreat in Cape Town (Namaste Or Else)",
    description: "Surrender your phone, your posture, and possibly your dignity for a forest bathing experience in Cape Town. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. South Africa has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Cape Town, South Africa",
    price: 117,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/wellness-cape-town-south-africa/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Would recommend, mostly out of spite.\" — Verified Traveler",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "wellness-cape-town-south-africa-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "wellness-cape-town-south-africa-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "wellness-cape-town-south-africa-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "nature-cape-town-south-africa",
    title: "Fjord Expedition in Cape Town (Mosquitoes Formed A Welcoming Committee)",
    description: "Venture into the fjord around Cape Town, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of South Africa scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Cape Town, South Africa",
    price: 138,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/nature-cape-town-south-africa/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"I cried. It was probably the wind.\" — Sensitive Traveler",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "nature-cape-town-south-africa-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "nature-cape-town-south-africa-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "nature-cape-town-south-africa-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "nature-cape-town-south-africa-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "adventure-reykjavik-iceland",
    title: "Paragliding Adventure in Reykjavik (Guide Has Definitely Done This Before)",
    description: "Strap in for paragliding in Reykjavik — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Iceland looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Reykjavik, Iceland",
    price: 106,
    rating: 4.3,
    imageUrl: "https://picsum.photos/seed/adventure-reykjavik-iceland/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"10/10, my group chat has not recovered.\" — Repeat Customer",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "adventure-reykjavik-iceland-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "adventure-reykjavik-iceland-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "adventure-reykjavik-iceland-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "culture-reykjavik-iceland",
    title: "Street Art Heritage Walk in Reykjavik (Ancient, Or At Least Old-ish)",
    description: "Join a walk through Reykjavik's street art led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Iceland — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Reykjavik, Iceland",
    price: 37,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/culture-reykjavik-iceland/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"The guide lied about 'almost there' at least four times.\" — Skeptic",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "culture-reykjavik-iceland-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "culture-reykjavik-iceland-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "culture-reykjavik-iceland-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "culture-reykjavik-iceland-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "food-reykjavik-iceland",
    title: "Rooftop Dining Tasting Tour in Reykjavik (Chef Refuses To Share The Recipe)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a rooftop dining through Reykjavik. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Iceland's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Reykjavik, Iceland",
    price: 38,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/food-reykjavik-iceland/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"The brochure undersold this by a lot, honestly.\" — Believer",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "food-reykjavik-iceland-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "food-reykjavik-iceland-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "food-reykjavik-iceland-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "wellness-reykjavik-iceland",
    title: "Sound Healing Retreat in Reykjavik (Serenity Now, Questions Later)",
    description: "Surrender your phone, your posture, and possibly your dignity for a sound healing experience in Reykjavik. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Iceland has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Reykjavik, Iceland",
    price: 124,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/wellness-reykjavik-iceland/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Genuinely can't stop thinking about it. Send help.\" — Anonymous",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "wellness-reykjavik-iceland-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "wellness-reykjavik-iceland-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "wellness-reykjavik-iceland-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "wellness-reykjavik-iceland-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "nature-reykjavik-iceland",
    title: "Wetland Expedition in Reykjavik (Weather Forecast: Optimistic Lies)",
    description: "Venture into the wetland around Reykjavik, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Iceland scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Reykjavik, Iceland",
    price: 145,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/nature-reykjavik-iceland/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Told everyone back home. They didn't believe me.\" — Storyteller",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "nature-reykjavik-iceland-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "nature-reykjavik-iceland-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "nature-reykjavik-iceland-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "adventure-mexico-city-mexico",
    title: "Mountain Biking Adventure in Mexico City (Terms And Conditions May Involve Screaming)",
    description: "Strap in for mountain biking in Mexico City — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Mexico looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Mexico City, Mexico",
    price: 113,
    rating: 4.1,
    imageUrl: "https://picsum.photos/seed/adventure-mexico-city-mexico/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Left my dignity somewhere back at the start.\" — First-Timer",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "adventure-mexico-city-mexico-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "adventure-mexico-city-mexico-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "adventure-mexico-city-mexico-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "adventure-mexico-city-mexico-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "culture-mexico-city-mexico",
    title: "Ancient Ruins Heritage Walk in Mexico City (Photo Ops Guaranteed, Wisdom Optional)",
    description: "Join a walk through Mexico City's ancient ruins led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Mexico — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Mexico City, Mexico",
    price: 44,
    rating: 4.3,
    imageUrl: "https://picsum.photos/seed/culture-mexico-city-mexico/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Would trade my Wi-Fi for this again in a heartbeat.\" — Digital Nomad",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "culture-mexico-city-mexico-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "culture-mexico-city-mexico-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "culture-mexico-city-mexico-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "food-mexico-city-mexico",
    title: "Seafood Feast Tasting Tour in Mexico City (Leftovers Are A Myth Here)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a seafood feast through Mexico City. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Mexico's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Mexico City, Mexico",
    price: 45,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/food-mexico-city-mexico/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Ten out of ten, negative one regrets.\" — Math Enthusiast",
    imageCaption: "Photo taken before anyone got tired.",
    reviews: [
      {
        id: "food-mexico-city-mexico-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "food-mexico-city-mexico-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "food-mexico-city-mexico-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "food-mexico-city-mexico-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "wellness-mexico-city-mexico",
    title: "Hot Spring Retreat in Mexico City (Your Aura Has Been Noted)",
    description: "Surrender your phone, your posture, and possibly your dignity for a hot spring experience in Mexico City. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Mexico has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Mexico City, Mexico",
    price: 131,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/wellness-mexico-city-mexico/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Better than my last three relationships, honestly.\" — A Regular",
    imageCaption: "This is what marketing looked like on a good day.",
    reviews: [
      {
        id: "wellness-mexico-city-mexico-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "wellness-mexico-city-mexico-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "wellness-mexico-city-mexico-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "nature-mexico-city-mexico",
    title: "Desert Dunes Expedition in Mexico City (Zero Filter Needed, Ten Filters Used Anyway)",
    description: "Venture into the desert dunes around Mexico City, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Mexico scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Mexico City, Mexico",
    price: 152,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/nature-mexico-city-mexico/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Underpromised, wildly overdelivered, mildly concerning.\" — Realist",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "nature-mexico-city-mexico-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "nature-mexico-city-mexico-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "nature-mexico-city-mexico-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "nature-mexico-city-mexico-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "adventure-marrakech-morocco",
    title: "Jungle Zipline Adventure in Marrakech (Mild Peril, Excellent Snacks)",
    description: "Strap in for jungle zipline in Marrakech — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Morocco looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Marrakech, Morocco",
    price: 120,
    rating: 3.9,
    imageUrl: "https://picsum.photos/seed/adventure-marrakech-morocco/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Booked it twice by accident. No regrets either time.\" — Loyal Fan",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "adventure-marrakech-morocco-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "adventure-marrakech-morocco-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "adventure-marrakech-morocco-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "culture-marrakech-morocco",
    title: "Traditional Music Heritage Walk in Marrakech (Museum Gift Shop Not Included In Price)",
    description: "Join a walk through Marrakech's traditional music led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Morocco — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Marrakech, Morocco",
    price: 51,
    rating: 4.1,
    imageUrl: "https://picsum.photos/seed/culture-marrakech-morocco/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Five stars. Would not survive a sixth.\" — Adventurer",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "culture-marrakech-morocco-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "culture-marrakech-morocco-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "culture-marrakech-morocco-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "culture-marrakech-morocco-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "food-marrakech-morocco",
    title: "Farm-to-Table Tasting Tour in Marrakech (Your Cardiologist Wasn't Consulted)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a farm-to-table through Marrakech. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Morocco's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Marrakech, Morocco",
    price: 52,
    rating: 4.3,
    imageUrl: "https://picsum.photos/seed/food-marrakech-morocco/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"10/10, my group chat has not recovered.\" — Repeat Customer",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "food-marrakech-morocco-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "food-marrakech-morocco-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "food-marrakech-morocco-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "wellness-marrakech-morocco",
    title: "Breathwork Retreat in Marrakech (Silence Is Mandatory, Enlightenment Optional)",
    description: "Surrender your phone, your posture, and possibly your dignity for a breathwork experience in Marrakech. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Morocco has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Marrakech, Morocco",
    price: 138,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/wellness-marrakech-morocco/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"The guide lied about 'almost there' at least four times.\" — Skeptic",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "wellness-marrakech-morocco-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "wellness-marrakech-morocco-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "wellness-marrakech-morocco-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "wellness-marrakech-morocco-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "nature-marrakech-morocco",
    title: "Waterfall Expedition in Marrakech (Silence Broken Only By Your Complaining)",
    description: "Venture into the waterfall around Marrakech, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Morocco scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Marrakech, Morocco",
    price: 159,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/nature-marrakech-morocco/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"The brochure undersold this by a lot, honestly.\" — Believer",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "nature-marrakech-morocco-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "nature-marrakech-morocco-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "nature-marrakech-morocco-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "adventure-queenstown-new-zealand",
    title: "Volcano Hiking Adventure in Queenstown (Insurance Not Included, Regret Is Free)",
    description: "Strap in for volcano hiking in Queenstown — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. New Zealand looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Queenstown, New Zealand",
    price: 127,
    rating: 3.7,
    imageUrl: "https://picsum.photos/seed/adventure-queenstown-new-zealand/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"My feet are still recovering. My soul, however, thrives.\" — Optimist",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "adventure-queenstown-new-zealand-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "adventure-queenstown-new-zealand-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "adventure-queenstown-new-zealand-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "adventure-queenstown-new-zealand-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "culture-queenstown-new-zealand",
    title: "Local Festival Heritage Walk in Queenstown (Every Building Has A Tragic Backstory)",
    description: "Join a walk through Queenstown's local festival led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see New Zealand — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Queenstown, New Zealand",
    price: 58,
    rating: 3.9,
    imageUrl: "https://picsum.photos/seed/culture-queenstown-new-zealand/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Booked on a whim. Left with a personality change.\" — New Person",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "culture-queenstown-new-zealand-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "culture-queenstown-new-zealand-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "culture-queenstown-new-zealand-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "food-queenstown-new-zealand",
    title: "Coffee Roastery Tasting Tour in Queenstown (Locally Sourced, Suspiciously Delicious)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a coffee roastery through Queenstown. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. New Zealand's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Queenstown, New Zealand",
    price: 59,
    rating: 4.1,
    imageUrl: "https://picsum.photos/seed/food-queenstown-new-zealand/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Left my dignity somewhere back at the start.\" — First-Timer",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "food-queenstown-new-zealand-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "food-queenstown-new-zealand-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "food-queenstown-new-zealand-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "food-queenstown-new-zealand-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "wellness-queenstown-new-zealand",
    title: "Float Therapy Retreat in Queenstown (Stress May Increase Trying To Relax)",
    description: "Surrender your phone, your posture, and possibly your dignity for a float therapy experience in Queenstown. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. New Zealand has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Queenstown, New Zealand",
    price: 50,
    rating: 4.3,
    imageUrl: "https://picsum.photos/seed/wellness-queenstown-new-zealand/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Would trade my Wi-Fi for this again in a heartbeat.\" — Digital Nomad",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "wellness-queenstown-new-zealand-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "wellness-queenstown-new-zealand-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "wellness-queenstown-new-zealand-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "nature-queenstown-new-zealand",
    title: "Alpine Lake Expedition in Queenstown (Wildlife May Or May Not Cooperate)",
    description: "Venture into the alpine lake around Queenstown, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of New Zealand scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Queenstown, New Zealand",
    price: 61,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/nature-queenstown-new-zealand/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Ten out of ten, negative one regrets.\" — Math Enthusiast",
    imageCaption: "Photo taken before anyone got tired.",
    reviews: [
      {
        id: "nature-queenstown-new-zealand-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "nature-queenstown-new-zealand-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "nature-queenstown-new-zealand-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "nature-queenstown-new-zealand-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "adventure-hoi-an-vietnam",
    title: "Scuba Diving Adventure in Hoi An (Ambulance On Speed Dial, Just In Case)",
    description: "Strap in for scuba diving in Hoi An — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Vietnam looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Hoi An, Vietnam",
    price: 134,
    rating: 5,
    imageUrl: "https://picsum.photos/seed/adventure-hoi-an-vietnam/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"I came for the photo, I stayed out of confusion.\" — Tourist",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "adventure-hoi-an-vietnam-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "adventure-hoi-an-vietnam-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "adventure-hoi-an-vietnam-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "culture-hoi-an-vietnam",
    title: "Medina Heritage Walk in Hoi An (Locals Have Seen This A Thousand Times)",
    description: "Join a walk through Hoi An's medina led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Vietnam — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Hoi An, Vietnam",
    price: 65,
    rating: 3.7,
    imageUrl: "https://picsum.photos/seed/culture-hoi-an-vietnam/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"I have never laughed or suffered more simultaneously.\" — Local Legend",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "culture-hoi-an-vietnam-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "culture-hoi-an-vietnam-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "culture-hoi-an-vietnam-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "culture-hoi-an-vietnam-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "food-hoi-an-vietnam",
    title: "Family Kitchen Tasting Tour in Hoi An (One Bite Will Ruin All Other Food For You)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a family kitchen through Hoi An. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Vietnam's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Hoi An, Vietnam",
    price: 66,
    rating: 3.9,
    imageUrl: "https://picsum.photos/seed/food-hoi-an-vietnam/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Booked it twice by accident. No regrets either time.\" — Loyal Fan",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "food-hoi-an-vietnam-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "food-hoi-an-vietnam-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "food-hoi-an-vietnam-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "wellness-hoi-an-vietnam",
    title: "Tai Chi Retreat in Hoi An (Certified Vibes Only)",
    description: "Surrender your phone, your posture, and possibly your dignity for a tai chi experience in Hoi An. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Vietnam has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Hoi An, Vietnam",
    price: 57,
    rating: 4.1,
    imageUrl: "https://picsum.photos/seed/wellness-hoi-an-vietnam/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Five stars. Would not survive a sixth.\" — Adventurer",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "wellness-hoi-an-vietnam-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "wellness-hoi-an-vietnam-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "wellness-hoi-an-vietnam-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "wellness-hoi-an-vietnam-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "nature-hoi-an-vietnam",
    title: "Coral Reef Expedition in Hoi An (Instagram Vs Reality: Reality Wins This Time)",
    description: "Venture into the coral reef around Hoi An, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Vietnam scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Hoi An, Vietnam",
    price: 68,
    rating: 4.3,
    imageUrl: "https://picsum.photos/seed/nature-hoi-an-vietnam/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"10/10, my group chat has not recovered.\" — Repeat Customer",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "nature-hoi-an-vietnam-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "nature-hoi-an-vietnam-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "nature-hoi-an-vietnam-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "adventure-santorini-greece",
    title: "Hot-Air Ballooning Adventure in Santorini (Thrills Guaranteed, Dignity Not)",
    description: "Strap in for hot-air ballooning in Santorini — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Greece looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Santorini, Greece",
    price: 141,
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/adventure-santorini-greece/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Somehow exactly what I didn't know I needed.\" — Convert",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "adventure-santorini-greece-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "adventure-santorini-greece-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "adventure-santorini-greece-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "adventure-santorini-greece-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "culture-santorini-greece",
    title: "Folk Dance Heritage Walk in Santorini (Culturally Enriching, Allegedly)",
    description: "Join a walk through Santorini's folk dance led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Greece — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Santorini, Greece",
    price: 27,
    rating: 5,
    imageUrl: "https://picsum.photos/seed/culture-santorini-greece/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"My travel insurance agent has some questions.\" — Thrill Seeker",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "culture-santorini-greece-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "culture-santorini-greece-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "culture-santorini-greece-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "food-santorini-greece",
    title: "Dumpling Making Tasting Tour in Santorini (Ingredients List: Classified)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a dumpling making through Santorini. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Greece's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Santorini, Greece",
    price: 73,
    rating: 3.7,
    imageUrl: "https://picsum.photos/seed/food-santorini-greece/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"My feet are still recovering. My soul, however, thrives.\" — Optimist",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "food-santorini-greece-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "food-santorini-greece-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "food-santorini-greece-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "food-santorini-greece-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "wellness-santorini-greece",
    title: "Hammam Ritual Retreat in Santorini (Judgment-Free Zone (Mostly))",
    description: "Surrender your phone, your posture, and possibly your dignity for a hammam ritual experience in Santorini. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Greece has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Santorini, Greece",
    price: 64,
    rating: 3.9,
    imageUrl: "https://picsum.photos/seed/wellness-santorini-greece/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Booked on a whim. Left with a personality change.\" — New Person",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "wellness-santorini-greece-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "wellness-santorini-greece-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "wellness-santorini-greece-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "nature-santorini-greece",
    title: "Canyon Expedition in Santorini (Sunscreen Mandatory, Regret Optional)",
    description: "Venture into the canyon around Santorini, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Greece scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Santorini, Greece",
    price: 75,
    rating: 4.1,
    imageUrl: "https://picsum.photos/seed/nature-santorini-greece/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Left my dignity somewhere back at the start.\" — First-Timer",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "nature-santorini-greece-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "nature-santorini-greece-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "nature-santorini-greece-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "nature-santorini-greece-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "adventure-cusco-peru",
    title: "Rock Climbing Adventure in Cusco (Extreme-ish)",
    description: "Strap in for rock climbing in Cusco — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Peru looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Cusco, Peru",
    price: 148,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/adventure-cusco-peru/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Would recommend, mostly out of spite.\" — Verified Traveler",
    imageCaption: "This is what marketing looked like on a good day.",
    reviews: [
      {
        id: "adventure-cusco-peru-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "adventure-cusco-peru-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "adventure-cusco-peru-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "culture-cusco-peru",
    title: "Museum Quarter Heritage Walk in Cusco (Selfie Stick Recommended)",
    description: "Join a walk through Cusco's museum quarter led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Peru — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Cusco, Peru",
    price: 34,
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/culture-cusco-peru/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"I cried. It was probably the wind.\" — Sensitive Traveler",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "culture-cusco-peru-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "culture-cusco-peru-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "culture-cusco-peru-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "culture-cusco-peru-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "food-cusco-peru",
    title: "Chocolate Workshop Tasting Tour in Cusco (Second Helpings Practically Mandatory)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a chocolate workshop through Cusco. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Peru's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Cusco, Peru",
    price: 80,
    rating: 5,
    imageUrl: "https://picsum.photos/seed/food-cusco-peru/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"I came for the photo, I stayed out of confusion.\" — Tourist",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "food-cusco-peru-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "food-cusco-peru-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "food-cusco-peru-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "wellness-cusco-peru",
    title: "Mindfulness Retreat in Cusco (Detox From Reality, Not Just Toxins)",
    description: "Surrender your phone, your posture, and possibly your dignity for a mindfulness experience in Cusco. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Peru has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Cusco, Peru",
    price: 71,
    rating: 3.7,
    imageUrl: "https://picsum.photos/seed/wellness-cusco-peru/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"I have never laughed or suffered more simultaneously.\" — Local Legend",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "wellness-cusco-peru-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "wellness-cusco-peru-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "wellness-cusco-peru-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "wellness-cusco-peru-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "nature-cusco-peru",
    title: "National Park Expedition in Cusco (Untouched By Man, Touched By Your Selfie Stick)",
    description: "Venture into the national park around Cusco, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Peru scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Cusco, Peru",
    price: 82,
    rating: 3.9,
    imageUrl: "https://picsum.photos/seed/nature-cusco-peru/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Booked it twice by accident. No regrets either time.\" — Loyal Fan",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "nature-cusco-peru-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "nature-cusco-peru-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "nature-cusco-peru-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "adventure-banff-canada",
    title: "Sandboarding Adventure in Banff (Now With 12% More Danger)",
    description: "Strap in for sandboarding in Banff — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Canada looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Banff, Canada",
    price: 155,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/adventure-banff-canada/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Genuinely can't stop thinking about it. Send help.\" — Anonymous",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "adventure-banff-canada-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "adventure-banff-canada-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "adventure-banff-canada-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "adventure-banff-canada-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "culture-banff-canada",
    title: "Riverside History Heritage Walk in Banff (You Will Forget The Fact By Dinner)",
    description: "Join a walk through Banff's riverside history led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Canada — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Banff, Canada",
    price: 41,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/culture-banff-canada/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Told everyone back home. They didn't believe me.\" — Storyteller",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "culture-banff-canada-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "culture-banff-canada-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "culture-banff-canada-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "food-banff-canada",
    title: "Craft Brewery Tasting Tour in Banff (Not Sponsored By Your Gym)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a craft brewery through Banff. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Canada's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Banff, Canada",
    price: 87,
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/food-banff-canada/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Somehow exactly what I didn't know I needed.\" — Convert",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "food-banff-canada-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "food-banff-canada-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "food-banff-canada-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "food-banff-canada-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "wellness-banff-canada",
    title: "Beachside Yoga Retreat in Banff (Your Chi Called, It's On Its Way)",
    description: "Surrender your phone, your posture, and possibly your dignity for a beachside yoga experience in Banff. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Canada has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Banff, Canada",
    price: 78,
    rating: 5,
    imageUrl: "https://picsum.photos/seed/wellness-banff-canada/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"My travel insurance agent has some questions.\" — Thrill Seeker",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "wellness-banff-canada-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "wellness-banff-canada-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "wellness-banff-canada-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "nature-banff-canada",
    title: "Mangrove Forest Expedition in Banff (Actual Nature, No Filter Required)",
    description: "Venture into the mangrove forest around Banff, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Canada scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Banff, Canada",
    price: 89,
    rating: 3.7,
    imageUrl: "https://picsum.photos/seed/nature-banff-canada/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"My feet are still recovering. My soul, however, thrives.\" — Optimist",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "nature-banff-canada-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "nature-banff-canada-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "nature-banff-canada-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "nature-banff-canada-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "adventure-ubud-indonesia",
    title: "Horseback Trail Riding Adventure in Ubud (Bragging Rights Included)",
    description: "Strap in for horseback trail riding in Ubud — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Indonesia looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Ubud, Indonesia",
    price: 162,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/adventure-ubud-indonesia/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Better than my last three relationships, honestly.\" — A Regular",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "adventure-ubud-indonesia-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "adventure-ubud-indonesia-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "adventure-ubud-indonesia-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "culture-ubud-indonesia",
    title: "Sacred Sites Heritage Walk in Ubud (Tour Guide Moonlights As A Historian)",
    description: "Join a walk through Ubud's sacred sites led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Indonesia — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Ubud, Indonesia",
    price: 48,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/culture-ubud-indonesia/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Underpromised, wildly overdelivered, mildly concerning.\" — Realist",
    imageCaption: "Photo taken before anyone got tired.",
    reviews: [
      {
        id: "culture-ubud-indonesia-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "culture-ubud-indonesia-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "culture-ubud-indonesia-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "culture-ubud-indonesia-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "food-ubud-indonesia",
    title: "Fishing Village Lunch Tasting Tour in Ubud (Guaranteed To Ruin Your Diet Plans)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a fishing village lunch through Ubud. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Indonesia's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Ubud, Indonesia",
    price: 34,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/food-ubud-indonesia/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Would recommend, mostly out of spite.\" — Verified Traveler",
    imageCaption: "This is what marketing looked like on a good day.",
    reviews: [
      {
        id: "food-ubud-indonesia-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "food-ubud-indonesia-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "food-ubud-indonesia-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "wellness-ubud-indonesia",
    title: "Digital Detox Retreat in Ubud (Guided Breathing, In Case You Forgot How)",
    description: "Surrender your phone, your posture, and possibly your dignity for a digital detox experience in Ubud. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Indonesia has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Ubud, Indonesia",
    price: 85,
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/wellness-ubud-indonesia/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"I cried. It was probably the wind.\" — Sensitive Traveler",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "wellness-ubud-indonesia-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "wellness-ubud-indonesia-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "wellness-ubud-indonesia-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "wellness-ubud-indonesia-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "nature-ubud-indonesia",
    title: "Savanna Expedition in Ubud (Beautiful Views, Questionable Trail Markings)",
    description: "Venture into the savanna around Ubud, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Indonesia scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Ubud, Indonesia",
    price: 96,
    rating: 5,
    imageUrl: "https://picsum.photos/seed/nature-ubud-indonesia/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"I came for the photo, I stayed out of confusion.\" — Tourist",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "nature-ubud-indonesia-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "nature-ubud-indonesia-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "nature-ubud-indonesia-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "adventure-amalfi-italy",
    title: "Cave Exploration Adventure in Amalfi (Your Mother Would Not Approve)",
    description: "Strap in for cave exploration in Amalfi — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Italy looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Amalfi, Italy",
    price: 169,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/adventure-amalfi-italy/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"The guide lied about 'almost there' at least four times.\" — Skeptic",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "adventure-amalfi-italy-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "adventure-amalfi-italy-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "adventure-amalfi-italy-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "adventure-amalfi-italy-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "culture-amalfi-italy",
    title: "Pottery Village Heritage Walk in Amalfi (Authenticity Not Fully Guaranteed)",
    description: "Join a walk through Amalfi's pottery village led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Italy — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Amalfi, Italy",
    price: 55,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/culture-amalfi-italy/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"The brochure undersold this by a lot, honestly.\" — Believer",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "culture-amalfi-italy-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "culture-amalfi-italy-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "culture-amalfi-italy-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "food-amalfi-italy",
    title: "Vineyard Picnic Tasting Tour in Amalfi (Silence While Eating, Involuntarily)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a vineyard picnic through Amalfi. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Italy's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Amalfi, Italy",
    price: 41,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/food-amalfi-italy/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Genuinely can't stop thinking about it. Send help.\" — Anonymous",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "food-amalfi-italy-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "food-amalfi-italy-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "food-amalfi-italy-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "food-amalfi-italy-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "wellness-amalfi-italy",
    title: "Aromatherapy Retreat in Amalfi (Crystals Not Included, Vibes Are)",
    description: "Surrender your phone, your posture, and possibly your dignity for a aromatherapy experience in Amalfi. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Italy has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Amalfi, Italy",
    price: 92,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/wellness-amalfi-italy/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Told everyone back home. They didn't believe me.\" — Storyteller",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "wellness-amalfi-italy-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "wellness-amalfi-italy-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "wellness-amalfi-italy-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "nature-amalfi-italy",
    title: "Highlands Expedition in Amalfi (Guide Insists It's 'Not Much Further')",
    description: "Venture into the highlands around Amalfi, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Italy scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Amalfi, Italy",
    price: 103,
    rating: 4.8,
    imageUrl: "https://picsum.photos/seed/nature-amalfi-italy/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Somehow exactly what I didn't know I needed.\" — Convert",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "nature-amalfi-italy-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "nature-amalfi-italy-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "nature-amalfi-italy-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "nature-amalfi-italy-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "adventure-cartagena-colombia",
    title: "Surf Camp Adventure in Cartagena (Slightly Illegal In Three Countries)",
    description: "Strap in for surf camp in Cartagena — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Colombia looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Cartagena, Colombia",
    price: 176,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/adventure-cartagena-colombia/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Would trade my Wi-Fi for this again in a heartbeat.\" — Digital Nomad",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "adventure-cartagena-colombia-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "adventure-cartagena-colombia-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "adventure-cartagena-colombia-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "culture-cartagena-colombia",
    title: "Storytelling Circle Heritage Walk in Cartagena (Every Plaque Has A Typo)",
    description: "Join a walk through Cartagena's storytelling circle led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Colombia — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Cartagena, Colombia",
    price: 62,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/culture-cartagena-colombia/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Ten out of ten, negative one regrets.\" — Math Enthusiast",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "culture-cartagena-colombia-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "culture-cartagena-colombia-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "culture-cartagena-colombia-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "culture-cartagena-colombia-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "food-cartagena-colombia",
    title: "Smokehouse BBQ Tasting Tour in Cartagena (Chef's Secret Dies With Him)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a smokehouse bbq through Cartagena. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Colombia's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Cartagena, Colombia",
    price: 48,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/food-cartagena-colombia/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Better than my last three relationships, honestly.\" — A Regular",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "food-cartagena-colombia-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "food-cartagena-colombia-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "food-cartagena-colombia-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "wellness-cartagena-colombia",
    title: "Reiki Healing Retreat in Cartagena (Inner Child May Cry)",
    description: "Surrender your phone, your posture, and possibly your dignity for a reiki healing experience in Cartagena. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Colombia has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Cartagena, Colombia",
    price: 99,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/wellness-cartagena-colombia/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Underpromised, wildly overdelivered, mildly concerning.\" — Realist",
    imageCaption: "Photo taken before anyone got tired.",
    reviews: [
      {
        id: "wellness-cartagena-colombia-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "wellness-cartagena-colombia-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "wellness-cartagena-colombia-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "wellness-cartagena-colombia-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "nature-cartagena-colombia",
    title: "Island Hopping Expedition in Cartagena (Nature's Gym, No Membership Required)",
    description: "Venture into the island hopping around Cartagena, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Colombia scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Cartagena, Colombia",
    price: 110,
    rating: 4.6,
    imageUrl: "https://picsum.photos/seed/nature-cartagena-colombia/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Would recommend, mostly out of spite.\" — Verified Traveler",
    imageCaption: "This is what marketing looked like on a good day.",
    reviews: [
      {
        id: "nature-cartagena-colombia-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "nature-cartagena-colombia-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "nature-cartagena-colombia-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "adventure-jaipur-india",
    title: "Night Safari Adventure in Jaipur (Cowards Welcome, Judged Silently)",
    description: "Strap in for night safari in Jaipur — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. India looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Jaipur, India",
    price: 63,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/adventure-jaipur-india/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Five stars. Would not survive a sixth.\" — Adventurer",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "adventure-jaipur-india-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "adventure-jaipur-india-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "adventure-jaipur-india-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "adventure-jaipur-india-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "culture-jaipur-india",
    title: "Handicraft Workshop Heritage Walk in Jaipur (History Class You Actually Paid For)",
    description: "Join a walk through Jaipur's handicraft workshop led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see India — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Jaipur, India",
    price: 69,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/culture-jaipur-india/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"10/10, my group chat has not recovered.\" — Repeat Customer",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "culture-jaipur-india-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "culture-jaipur-india-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "culture-jaipur-india-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "food-jaipur-india",
    title: "Noodle Alley Tasting Tour in Jaipur (You Will Ask For The Recipe And Be Denied)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a noodle alley through Jaipur. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. India's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Jaipur, India",
    price: 55,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/food-jaipur-india/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"The guide lied about 'almost there' at least four times.\" — Skeptic",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "food-jaipur-india-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "food-jaipur-india-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "food-jaipur-india-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "food-jaipur-india-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "wellness-jaipur-india",
    title: "Onsen Soak Retreat in Jaipur (Meditation Interrupted By Your Own Thoughts)",
    description: "Surrender your phone, your posture, and possibly your dignity for a onsen soak experience in Jaipur. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. India has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Jaipur, India",
    price: 106,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/wellness-jaipur-india/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"The brochure undersold this by a lot, honestly.\" — Believer",
    imageCaption: "Photographer refused hazard pay.",
    reviews: [
      {
        id: "wellness-jaipur-india-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "wellness-jaipur-india-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "wellness-jaipur-india-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "nature-jaipur-india",
    title: "Cave System Expedition in Jaipur (You Will Pretend You're Not Tired)",
    description: "Venture into the cave system around Jaipur, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of India scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Jaipur, India",
    price: 117,
    rating: 4.4,
    imageUrl: "https://picsum.photos/seed/nature-jaipur-india/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Genuinely can't stop thinking about it. Send help.\" — Anonymous",
    imageCaption: "Accuracy not guaranteed, ambiance is.",
    reviews: [
      {
        id: "nature-jaipur-india-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "nature-jaipur-india-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "nature-jaipur-india-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "nature-jaipur-india-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "adventure-tbilisi-georgia",
    title: "Ice Trekking Adventure in Tbilisi (Guide's Insurance Is Better Than Yours)",
    description: "Strap in for ice trekking in Tbilisi — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Georgia looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Tbilisi, Georgia",
    price: 70,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/adventure-tbilisi-georgia/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Booked on a whim. Left with a personality change.\" — New Person",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "adventure-tbilisi-georgia-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "adventure-tbilisi-georgia-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "adventure-tbilisi-georgia-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "culture-tbilisi-georgia",
    title: "Historic Fortress Heritage Walk in Tbilisi (Souvenirs Cost More Than The History Itself)",
    description: "Join a walk through Tbilisi's historic fortress led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Georgia — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Tbilisi, Georgia",
    price: 31,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/culture-tbilisi-georgia/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Left my dignity somewhere back at the start.\" — First-Timer",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "culture-tbilisi-georgia-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "culture-tbilisi-georgia-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "culture-tbilisi-georgia-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "culture-tbilisi-georgia-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "food-tbilisi-georgia",
    title: "Cheese & Charcuterie Tasting Tour in Tbilisi (Warning: Emotional Attachment To Soup Likely)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a cheese & charcuterie through Tbilisi. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Georgia's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Tbilisi, Georgia",
    price: 62,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/food-tbilisi-georgia/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Would trade my Wi-Fi for this again in a heartbeat.\" — Digital Nomad",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "food-tbilisi-georgia-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "food-tbilisi-georgia-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "food-tbilisi-georgia-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "wellness-tbilisi-georgia",
    title: "Herbal Bath Retreat in Tbilisi (Spiritual Awakening, Terms Apply)",
    description: "Surrender your phone, your posture, and possibly your dignity for a herbal bath experience in Tbilisi. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Georgia has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Tbilisi, Georgia",
    price: 113,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/wellness-tbilisi-georgia/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Ten out of ten, negative one regrets.\" — Math Enthusiast",
    imageCaption: "Photographic accuracy: aspirational.",
    reviews: [
      {
        id: "wellness-tbilisi-georgia-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "wellness-tbilisi-georgia-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "wellness-tbilisi-georgia-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "wellness-tbilisi-georgia-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "nature-tbilisi-georgia",
    title: "Salt Flat Expedition in Tbilisi (Postcard-Worthy, Blister-Guaranteed)",
    description: "Venture into the salt flat around Tbilisi, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Georgia scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Tbilisi, Georgia",
    price: 124,
    rating: 4.2,
    imageUrl: "https://picsum.photos/seed/nature-tbilisi-georgia/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Better than my last three relationships, honestly.\" — A Regular",
    imageCaption: "This photo has more likes than the guide has certifications.",
    reviews: [
      {
        id: "nature-tbilisi-georgia-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "nature-tbilisi-georgia-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "nature-tbilisi-georgia-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "adventure-zanzibar-tanzania",
    title: "Cliff Jumping Adventure in Zanzibar (Not Responsible For Sudden Life Realizations)",
    description: "Strap in for cliff jumping in Zanzibar — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Tanzania looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Zanzibar, Tanzania",
    price: 77,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/adventure-zanzibar-tanzania/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"I have never laughed or suffered more simultaneously.\" — Local Legend",
    imageCaption: "Taken seconds before it started raining.",
    reviews: [
      {
        id: "adventure-zanzibar-tanzania-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "adventure-zanzibar-tanzania-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "adventure-zanzibar-tanzania-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "adventure-zanzibar-tanzania-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "culture-zanzibar-tanzania",
    title: "Grand Bazaar Heritage Walk in Zanzibar (Legends Exaggerated For Your Enjoyment)",
    description: "Join a walk through Zanzibar's grand bazaar led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Tanzania — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Zanzibar, Tanzania",
    price: 38,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/culture-zanzibar-tanzania/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"Booked it twice by accident. No regrets either time.\" — Loyal Fan",
    imageCaption: "Stock photo. Actual location may be nicer.",
    reviews: [
      {
        id: "culture-zanzibar-tanzania-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "culture-zanzibar-tanzania-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "culture-zanzibar-tanzania-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "food-zanzibar-tanzania",
    title: "Sunset Tapas Tasting Tour in Zanzibar (Just One More Bite (Lied))",
    description: "This is not a meal, it's a lifestyle intervention disguised as a sunset tapas through Zanzibar. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Tanzania's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Zanzibar, Tanzania",
    price: 69,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/food-zanzibar-tanzania/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"Five stars. Would not survive a sixth.\" — Adventurer",
    imageCaption: "Not photoshopped, just lucky lighting.",
    reviews: [
      {
        id: "food-zanzibar-tanzania-review-1",
        author: "Elena Petrova",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "food-zanzibar-tanzania-review-2",
        author: "Jonas Weber",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "food-zanzibar-tanzania-review-3",
        author: "Noah Kim",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "food-zanzibar-tanzania-review-4",
        author: "Omar Haddad",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "wellness-zanzibar-tanzania",
    title: "Silent Retreat Retreat in Zanzibar (Wellness Guaranteed Or Your Stress Back)",
    description: "Surrender your phone, your posture, and possibly your dignity for a silent retreat experience in Zanzibar. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Tanzania has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Zanzibar, Tanzania",
    price: 120,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/wellness-zanzibar-tanzania/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"10/10, my group chat has not recovered.\" — Repeat Customer",
    imageCaption: "Individual results may vary. This photo did not.",
    reviews: [
      {
        id: "wellness-zanzibar-tanzania-review-1",
        author: "Tomás Silva",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "wellness-zanzibar-tanzania-review-2",
        author: "Diego Fernández",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "wellness-zanzibar-tanzania-review-3",
        author: "Yuki Tanaka",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "nature-zanzibar-tanzania",
    title: "Cloud Forest Expedition in Zanzibar (Majestic Views, Mediocre Cell Service)",
    description: "Venture into the cloud forest around Zanzibar, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Tanzania scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Zanzibar, Tanzania",
    price: 131,
    rating: 4,
    imageUrl: "https://picsum.photos/seed/nature-zanzibar-tanzania/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"The guide lied about 'almost there' at least four times.\" — Skeptic",
    imageCaption: "Picture unrelated. Emotionally, at least.",
    reviews: [
      {
        id: "nature-zanzibar-tanzania-review-1",
        author: "Isabela Costa",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "nature-zanzibar-tanzania-review-2",
        author: "Amara Okafor",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "nature-zanzibar-tanzania-review-3",
        author: "Chloe Dubois",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "nature-zanzibar-tanzania-review-4",
        author: "Tomás Silva",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "adventure-seville-spain",
    title: "Off-Road Jeep Expedition Adventure in Seville (Danger Level: Instagram Caption)",
    description: "Strap in for off-road jeep expedition in Seville — an activity our guides insist is \"very safe\" while avoiding eye contact. You'll sign a waiver, receive gear that has definitely been used before, and be reassured that the screaming is normal. Spain looks incredible from up here, assuming you can open your eyes long enough to notice. Bragging rights included; feeling in your legs afterward not guaranteed.",
    category: "Adventure",
    destination: "Seville, Spain",
    price: 84,
    rating: 4.5,
    imageUrl: "https://picsum.photos/seed/adventure-seville-spain/1200/800",
    duration: "Half-day",
    reviewSnippet: "\"My travel insurance agent has some questions.\" — Thrill Seeker",
    imageCaption: "Filter used: none. Luck used: plenty.",
    reviews: [
      {
        id: "adventure-seville-spain-review-1",
        author: "Maya Chen",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "adventure-seville-spain-review-2",
        author: "Ethan Brooks",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "adventure-seville-spain-review-3",
        author: "Marcus Webb",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  },
  {
    id: "culture-seville-spain",
    title: "Cathedral Quarter Heritage Walk in Seville (Walking Distance, Emotional Distance Varies)",
    description: "Join a walk through Seville's cathedral quarter led by a guide who studied local history for \"roughly a semester\" and has strong, unverified opinions about most of it. Expect at least one fact that's technically true, several that are aspirationally true, and a gift shop exit you cannot avoid. It's a genuinely lovely way to see Spain — just don't fact-check anything out loud.",
    category: "Culture",
    destination: "Seville, Spain",
    price: 45,
    rating: 4.7,
    imageUrl: "https://picsum.photos/seed/culture-seville-spain/1200/800",
    duration: "Full-day",
    reviewSnippet: "\"My feet are still recovering. My soul, however, thrives.\" — Optimist",
    imageCaption: "Colors slightly enhanced by pure vibes.",
    reviews: [
      {
        id: "culture-seville-spain-review-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2 weeks ago",
        comment: "Exceeded expectations, which were admittedly very low."
      },
      {
        id: "culture-seville-spain-review-2",
        author: "Lucas Meyer",
        rating: 4,
        date: "3 weeks ago",
        comment: "My travel companion still won't stop talking about it."
      },
      {
        id: "culture-seville-spain-review-3",
        author: "Aisha Rahman",
        rating: 5,
        date: "1 month ago",
        comment: "My group chat is still processing what happened."
      },
      {
        id: "culture-seville-spain-review-4",
        author: "Maya Chen",
        rating: 2,
        date: "2 months ago",
        comment: "The 'small group' had eleven strangers and one opinion about it."
      }
    ]
  },
  {
    id: "food-seville-spain",
    title: "Bakery Trail Tasting Tour in Seville (Food Baby Included, Free Of Charge)",
    description: "This is not a meal, it's a lifestyle intervention disguised as a bakery trail through Seville. Portions are aggressive, the chef will not share the recipe under any circumstances, and you will make a noise you're not proud of at least once. Spain's food scene did not ask to be this good, and yet here we are, all slightly overwhelmed and ordering seconds.",
    category: "Food",
    destination: "Seville, Spain",
    price: 76,
    rating: 4.9,
    imageUrl: "https://picsum.photos/seed/food-seville-spain/1200/800",
    duration: "2 hours",
    reviewSnippet: "\"Booked on a whim. Left with a personality change.\" — New Person",
    imageCaption: "No filter, several regrets.",
    reviews: [
      {
        id: "food-seville-spain-review-1",
        author: "Sofia Rossi",
        rating: 4,
        date: "1 month ago",
        comment: "Ten out of ten, no notes, several bruises."
      },
      {
        id: "food-seville-spain-review-2",
        author: "Ingrid Larsson",
        rating: 5,
        date: "2 months ago",
        comment: "Better than advertised, which is a first for a vacation activity."
      },
      {
        id: "food-seville-spain-review-3",
        author: "Rahul Verma",
        rating: 2,
        date: "3 months ago",
        comment: "I paid for an adventure and received a cautionary tale."
      }
    ]
  },
  {
    id: "wellness-seville-spain",
    title: "Sunset Meditation Retreat in Seville (Om Sweet Om)",
    description: "Surrender your phone, your posture, and possibly your dignity for a sunset meditation experience in Seville. You'll be guided through breathing you technically already knew how to do, achieve a state best described as \"aggressively relaxed,\" and leave questioning several of your life choices — in a good way. Spain has clearly been doing this longer than you've been stressed about doing it.",
    category: "Wellness",
    destination: "Seville, Spain",
    price: 127,
    rating: 3.6,
    imageUrl: "https://picsum.photos/seed/wellness-seville-spain/1200/800",
    duration: "3 hours",
    reviewSnippet: "\"Left my dignity somewhere back at the start.\" — First-Timer",
    imageCaption: "Actual view may include more tourists.",
    reviews: [
      {
        id: "wellness-seville-spain-review-1",
        author: "Fatima Al-Sayed",
        rating: 5,
        date: "3 months ago",
        comment: "Simple, unforgettable, mildly life-altering."
      },
      {
        id: "wellness-seville-spain-review-2",
        author: "Kwame Mensah",
        rating: 4,
        date: "6 months ago",
        comment: "Would do it again just to see everyone's reactions."
      },
      {
        id: "wellness-seville-spain-review-3",
        author: "Nina Kowalski",
        rating: 5,
        date: "2 days ago",
        comment: "A perfect afternoon, minus the part where I nearly cried."
      },
      {
        id: "wellness-seville-spain-review-4",
        author: "Sofia Rossi",
        rating: 2,
        date: "1 week ago",
        comment: "Guide was 40 minutes late and 0% apologetic about it."
      }
    ]
  },
  {
    id: "nature-seville-spain",
    title: "River Delta Expedition in Seville (Certified Untamed (Mostly))",
    description: "Venture into the river delta around Seville, where the views are real, the bugs are numerous, and the guide narrates everything in the calm voice of someone who has definitely seen worse. It's genuinely, obnoxiously beautiful — the kind of Spain scenery that ruins your desktop wallpaper choices forever. Bring sunscreen; bring low expectations for your Wi-Fi.",
    category: "Nature",
    destination: "Seville, Spain",
    price: 138,
    rating: 3.8,
    imageUrl: "https://picsum.photos/seed/nature-seville-spain/1200/800",
    duration: "Multi-day",
    reviewSnippet: "\"Would trade my Wi-Fi for this again in a heartbeat.\" — Digital Nomad",
    imageCaption: "Slightly more scenic than the actual bus ride there.",
    reviews: [
      {
        id: "nature-seville-spain-review-1",
        author: "Omar Haddad",
        rating: 4,
        date: "2 days ago",
        comment: "Absolutely worth it. My legs disagree, but my heart is thrilled."
      },
      {
        id: "nature-seville-spain-review-2",
        author: "Freya Andersen",
        rating: 5,
        date: "1 week ago",
        comment: "The kind of experience you brag about for years."
      },
      {
        id: "nature-seville-spain-review-3",
        author: "Priya Sharma",
        rating: 2,
        date: "2 weeks ago",
        comment: "Overpriced for the amount of standing around we did."
      }
    ]
  }
];

export const CATEGORIES = Array.from(
  new Set(EXPERIENCES.map((experience) => experience.category))
).sort();

export const DESTINATIONS = Array.from(
  new Set(EXPERIENCES.map((experience) => experience.destination))
).sort();

