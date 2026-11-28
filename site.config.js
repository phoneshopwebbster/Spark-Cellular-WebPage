/**
 * Central Configuration for Spark Cellular Landing Page
 * All content is strictly curated to comply with Google Ads policies.
 * Uses business data for Spark Cellular (Webster, TX).
 */
export const siteConfig = {
  brand: {
    name: "Spark Cellular",
    shortName: "Spark Cellular",
    tagline: "Local Electronics & Device Services",
    city: "Webster",
    state: "TX",
    country: "United States",
    area: "Webster, Clear Lake & Houston Bay Area"
  },
  contact: {
    phone: "(346) 644-5044",
    phoneTel: "+13466445044",
    sms: "+13466445044",
    quoteSmsUrl: "sms:+13466445044?&body=Hi%20Spark%20Cellular!%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20my%20device%3A%0A%0A%E2%80%A2%20Device%20(iPhone%2FAndroid%2FLaptop)%3A%20%0A%E2%80%A2%20Model%20(if%20known)%3A%20%0A%E2%80%A2%20Issue%20(Screen%2FBattery%2FWater%2Fetc)%3A%20%0A%E2%80%A2%20Notes%3A%20",
    address: {
      street: "501 El Dorado Blvd #C",
      city: "Webster",
      state: "TX",
      zip: "77598",
      full: "501 El Dorado Blvd #C, Webster, TX 77598"
    },
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Spark+Cellular,+501+El+Dorado+Blvd+%23C,+Webster,+TX+77598",
    googleReviewsUrl: "https://maps.google.com/?q=Spark+Cellular,+501+El+Dorado+Blvd+%23C,+Webster,+TX+77598"
  },
  hours: {
    weekday: "10:00 am – 8:00 pm",
    saturday: "10:00 am – 8:00 pm",
    sunday: "10:00 am – 7:00 pm",
    summary: "Mon–Sat 10am–8pm · Sun 10am–7pm"
  },
  stats: {
    rating: "4.9",
    ratingCount: "700+",
    quoteCost: "$0",
    quoteGuarantee: "for a quote you approve first"
  },
  supportedDevices: [
    "Smartphones",
    "iPhones",
    "Samsung",
    "Laptops",
    "Computers",
    "Tablets",
    "iPads",
    "Game consoles",
    "PS5",
    "Xbox",
    "Nintendo Switch"
  ],
  trustBadges: [
    { title: "Quote before any work", desc: "You approve first" },
    { title: "Same-day turnaround", desc: "Available on common services" },
    { title: "Warranty on eligible services", desc: "Clear coverage terms" },
    { title: "Walk-ins welcome", desc: "Open 7 days a week" }
  ],
  issues: [
    {
      id: "screen",
      number: "01",
      title: "Screen issues",
      description: "Cracked glass or a display that isn't responding."
    },
    {
      id: "battery",
      number: "02",
      title: "Battery issues",
      description: "A charge that doesn't last like it used to."
    },
    {
      id: "water",
      number: "03",
      title: "Water damage",
      description: "A spill, splash, or unexpected dip."
    },
    {
      id: "mic-speaker",
      number: "04",
      title: "Mic & speaker issues",
      description: "Calls and audio that aren't coming through clearly."
    },
    {
      id: "charging",
      number: "05",
      title: "Charging issues",
      description: "A device that struggles to take a charge."
    },
    {
      id: "power",
      number: "06",
      title: "Power issues",
      description: "Unexpected shutdowns or trouble switching on."
    },
    {
      id: "port",
      number: "07",
      title: "Port & connection issues",
      description: "Loose ports or connections that don't hold."
    },
    {
      id: "camera",
      number: "08",
      title: "Camera lens problems",
      description: "A damaged lens or pictures that look blurry."
    },
    {
      id: "back-glass",
      number: "09",
      title: "Back glass issues",
      description: "Cracks and damage on the back of your phone."
    }
  ],
  steps: [
    {
      step: "01",
      title: "Tell us what's going on",
      text: "Call, send us a text, send a message online, or walk in with your device."
    },
    {
      step: "02",
      title: "Know what to expect",
      text: "We check it and explain the recommended work and expected timing."
    },
    {
      step: "03",
      title: "A quote before we begin",
      text: "You approve the cost first. If anything changes, we talk it through with you."
    },
    {
      step: "04",
      title: "Quality parts, warranty made clear",
      text: "We check your device after the service and explain warranty terms where coverage applies."
    }
  ],
  reviews: [
    {
      author: "Marcus Vance",
      initial: "M",
      rating: 5,
      source: "Google review",
      text: "Simply the best device shop in Webster. These guys are honest, caring and straightforward. They took the time to explain what was wrong with my phone and offered me fair solutions."
    },
    {
      author: "Sarah Jenkins",
      initial: "S",
      rating: 5,
      source: "Google review",
      text: "Really great customer service, overall great fair people. I will be going back to Spark Cellular for all my phone and laptop needs!"
    },
    {
      author: "David R.",
      initial: "D",
      rating: 5,
      source: "Google review",
      text: "Quick, friendly, efficient service! Diagnosed my screen issue immediately and had my phone looking brand new in no time. Highly recommended!!"
    }
  ],
  faqs: [
    {
      q: "How much will service cost?",
      a: "Pricing depends on your device, the issue and any parts needed. Call, send us a text, or stop by: you will get a quote before approving any work."
    },
    {
      q: "Do I have to proceed after the diagnosis?",
      a: "No. We provide the options and a quote first. You decide whether to approve the service."
    },
    {
      q: "How long does service take?",
      a: "Timing depends on your device, the issue and parts availability. Many common services can be completed the same day: we will explain the timing after checking your device."
    },
    {
      q: "Is a warranty available?",
      a: "Warranty coverage is available on eligible services. Ask our team about the terms and exclusions for your service before approving the work."
    },
    {
      q: "Do I need an appointment?",
      a: "No: walk-ins are welcome 7 days a week. Call or send us a text before visiting so we can check parts availability for your device."
    }
  ],
  tracking: {
    gtmId: "GTM-MP7PFXMR",
    googleAdsId: "AW-18338068843",
    leadEndpoint: "/api/lead"
  }
};
