export const portfolioWork = [
  { slug: "paydible", title: "Paydible", field: "Payment verification", status: "In development", line: "Check the payment before handing over the goods.", body: "Merchants can receive a convincing screenshot for a transfer that never arrived. Paydible checks a forwarded proof against bank alerts.", detail: "The first parser targets FNB alerts. Verification logic lives in a shared package used by the web app and API.", tools: "Next.js, NestJS, Clerk, TypeScript", href: "https://paydible.com", photo: "/leo/lisbon-3.jpg" },
  { slug: "stayline", title: "Stayline", field: "Guest-house bookings", status: "In development", line: "From a WhatsApp enquiry to a booked room.", body: "Small guest houses take enquiries over chat. Stayline brings availability, booking requests and front-desk approvals into one place.", detail: "Owners can block dates and review bookings through chat. Commands that change a booking ask for confirmation. The next stage is live WhatsApp delivery.", tools: "Next.js, Supabase, PostgreSQL, Zod", photo: "/leo/lisbon.jpg" },
  { slug: "paycount", title: "Paycount", field: "Merchant payments", status: "Pre-launch", line: "A charge screen for the phone a trader already owns.", body: "An Android app for creating a charge, accepting a QR payment and keeping a sales record.", detail: "I built a charge screen, a ledger schema and a payment rail interface. Launch depends on a payment partner.", tools: "Expo, Supabase, Edge Functions", photo: "/leo/lisbon-5.jpg" },
];

export const otherWork = [
  ["Waybros Namibia", "Brand identity for a logistics company.", "https://www.asiliforge.tech/work/waybros"],
  ["Ascend Windhoek", "A virtual tour of Windhoek landmarks in 3D and 360°.", "https://research-v2.vercel.app"],
  ["User and Contact Management", "Registration, authentication and contact management.", "https://github.com/ZeroTR-2003/React-ASP.NETCore-Web-App"],
  ["Live Auctioneer", "A real-time auction app built with Node.js and Socket.IO."],
  ["TenderPilot", "Tender management built with NestJS and Next.js."],
  ["RefBrief", "Referee briefings with Next.js and the Gemini API."],
];
