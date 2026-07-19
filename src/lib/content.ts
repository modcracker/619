export interface Neighborhood {
  id: string;
  name: string;
  description: string;
  tags: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Famous619 {
  name: string;
  category: string;
  description: string;
}

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: "downtown",
    name: "Downtown",
    description: "The architectural high-rise heart of San Diego, featuring the historic Gaslamp Quarter and waterfront views.",
    tags: ["Marina", "Gaslamp", "East Village"]
  },
  {
    id: "barrio-logan",
    name: "Barrio Logan",
    description: "A monumental cultural epicenter of Chicano art, boasting Chicano Park's world-famous murals and creative spaces.",
    tags: ["Arts District", "Murals", "Culture"]
  },
  {
    id: "logan-heights",
    name: "Logan Heights",
    description: "One of San Diego's oldest and most historic residential enclaves, rich in heritage and community pride.",
    tags: ["Community", "Heritage", "Historic"]
  },
  {
    id: "north-park",
    name: "North Park",
    description: "A legendary cultural hub characterized by dense walkability, experimental craft breweries, and indie style.",
    tags: ["Craft Beer", "Music", "Trendy"]
  },
  {
    id: "south-park",
    name: "South Park",
    description: "A quiet, historic residential neighborhood celebrated for craftsman-era bungalows and cozy family-owned bistros.",
    tags: ["Bungalows", "Local Shops", "Cozy"]
  },
  {
    id: "hillcrest",
    name: "Hillcrest",
    description: "The vibrant, diverse epicenter of San Diego's LGBTQ+ community, thriving with colorful block cafes and active nightlife.",
    tags: ["Inclusive", "Nightlife", "Cuisine"]
  },
  {
    id: "golden-hill",
    name: "Golden Hill",
    description: "A majestic hilltop district showcasing vintage Victoria-era architecture and views of downtown's harbor sparks.",
    tags: ["Views", "Victorian", "Eclectic"]
  },
  {
    id: "coronado",
    name: "Coronado",
    description: "An iconic, historic peninsula resort community hosting the world-famous Hotel del Coronado and naval aviation heritage.",
    tags: ["Beach Front", "Peninsula", "Resort"]
  },
  {
    id: "chula-vista",
    name: "Chula Vista",
    description: "The scenic 'Beautiful View' South Bay city, blending coastal ecological reserves with rapid economic growth.",
    tags: ["South Bay", "Coastal", "Parks"]
  },
  {
    id: "national-city",
    name: "National City",
    description: "San Diego County's second-oldest city, featuring massive maritime shipyards, rich naval legacy, and Mile of Cars.",
    tags: ["Maritime", "Navy Hub", "Historic"]
  },
  {
    id: "lemon-grove",
    name: "Lemon Grove",
    description: "Home of the giant 'World's Largest Lemon' landmark and boasting a sun-drenched, friendly suburban soul.",
    tags: ["Sun-Drenched", "The Lemon", "Suburban"]
  },
  {
    id: "la-mesa",
    name: "La Mesa",
    description: "Called the 'Jewel of the Hills,' this central hub offers a pristine historic village and popular weekly farmers markets.",
    tags: ["The Village", "Hills", "Community"]
  },
  {
    id: "el-cajon",
    name: "El Cajon",
    description: "A wide inland valley city surrounded by mountain ranges, serving as a diverse multi-cultural and aviation pillar.",
    tags: ["Valley", "Diversity", "Aviation"]
  },
  {
    id: "santee",
    name: "Santee",
    description: "A high-growth city in East County offering pristine lakes, massive trail parks, and an energetic outdoor lifestyle.",
    tags: ["Lakes", "Active", "Trails"]
  },
  {
    id: "spring-valley",
    name: "Spring Valley",
    description: "A rolling residential suburb of historic ranches, scenic ridges, and spacious rural-feeling family retreats.",
    tags: ["Ridges", "Ranches", "Panoramic"]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What cities and communities are in the 619 area code?",
    answer: "The 619 area code primarily serves the city of San Diego and its immediate southern and eastern suburbs. This includes Chula Vista, National City, Coronado, El Cajon, La Mesa, Lemon Grove, Imperial Beach, Santee, and unincorporated communities such as Spring Valley, Lakeside, and Alpine. It represents the historic urban core and the South Bay of San Diego County."
  },
  {
    question: "Is 619 considered a good or prestigious area code in San Diego?",
    answer: "Yes, 619 is considered highly prestigious and desirable. It is San Diego County's original and most historic area code. Carrying a 619 number is a powerful badge of local authenticity and civic pride, signal-boosting that an individual or business has deep-rooted, established ties to the heart of San Diego's urban, cultural, and coastal core."
  },
  {
    question: "When did the 619 area code first start?",
    answer: "The 619 area code was officially activated on November 5, 1984, in a split from the historic 213 area code. Originally, it covered a massive portion of Southern California, including the entirety of San Diego, desert cities like Palm Springs, and the Imperial Valley. Over the years, splits consolidated 619 into San Diego's core metropolitan area."
  },
  {
    question: "What are the other active area codes in San Diego?",
    answer: "San Diego County is served by three primary area codes: 619, which covers the downtown core, South Bay, and East County; 858, which serves the affluent northern coastal and inland neighborhoods (like La Jolla, Del Mar, and Miramar); and 760 (along with its overlay 442), which serves inland North County and desert communities."
  },
  {
    question: "Why do San Diegans feel so passionate about the 619 area code?",
    answer: "San Diegans embrace the 619 area code as a powerful element of cultural identity. Pop-culture references, custom merchandise, street art in Barrio Logan, and local legends like pro wrestler Rey Mysterio have elevated '619' from a utility phone routing number to an enduring symbol of coastal pride, neighborhood connection, and local street credibility."
  },
  {
    question: "Where is the 619 area code located and what state is it in?",
    answer: "The 619 area code is located in Southern California, in the United States. It covers the metropolitan core of San Diego County — including the city of San Diego, the South Bay, and East County communities — right along the Pacific coast near the U.S.–Mexico border."
  },
  {
    question: "What time zone is the 619 area code in?",
    answer: "The 619 area code is in the Pacific Time Zone (PT). Like the rest of California, the region observes Pacific Daylight Time (UTC−7) from spring to fall and Pacific Standard Time (UTC−8) in the winter."
  },
  {
    question: "Is 619 a scam area code, and why am I getting spam calls from it?",
    answer: "No — 619 is a legitimate, long-established San Diego area code, not a scam code. However, scammers sometimes 'spoof' local 619 numbers so their calls look familiar and are more likely to be answered. If you receive an unexpected 619 call, don't share personal or financial information, let unknown numbers go to voicemail, and block or report persistent spam callers through your phone's tools or the FTC at reportfraud.ftc.gov."
  },
  {
    question: "How do I call a 619 number from outside the United States?",
    answer: "To call a 619 number from abroad, dial your country's international exit code, then the U.S. country code 1, then 619, followed by the 7-digit local number (for example, from the UK: 00 1 619 XXX XXXX). Within the U.S. and Canada, simply dial 1-619 plus the local number."
  }
];

export const FAMOUS_619S: Famous619[] = [
  {
    name: "The San Diego Padres",
    category: "Sports & Culture",
    description: "Representing downtown San Diego's Petco Park. The team has been a foundational pillar of 619 pride since they joined MLB in 1969."
  },
  {
    name: "Qualcomm Inc.",
    category: "Innovation & Business",
    description: "The global semiconductor powerhouse founded in San Diego, driving cell phone communication tech and establishing the local innovation economy."
  },
  {
    name: "Rey Mysterio",
    category: "Local Icon",
    description: "The iconic WWE wrestler born in Chula Vista who popularized the '619' worldwide by matching his high-flying signature move to the 619 digits."
  },
  {
    name: "San Diego State University (SDSU)",
    category: "Institutions",
    description: "The academic engine of the 619, producing generations of local leaders, athletes, and entrepreneurs from its beautiful hilltop campus since 1897."
  },
  {
    name: "Balboa Park & Zoo",
    category: "Historic Landmarks",
    description: "The crown jewel of San Diego's cultural landscape. Home to historic Spanish Renaissance architecture, pristine gardens, and the world-renowned zoo."
  }
];
