import { db } from "./firebase.js";
import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const seedUsers = [
  {
    uid: "seed-user-1",
    name: "Aarav Mehta",
    email: "aarav.mehta@civicsense.ai",
    photoURL: "AM",
    role: "citizen",
    reputation: 1420,
    createdAt: new Date("2025-01-15")
  },
  {
    uid: "seed-user-2",
    name: "Priya Sharma",
    email: "priya.sharma@civicsense.ai",
    photoURL: "PS",
    role: "citizen",
    reputation: 1280,
    createdAt: new Date("2025-02-10")
  },
  {
    uid: "seed-user-3",
    name: "Rohan Das",
    email: "rohan.das@civicsense.ai",
    photoURL: "RD",
    role: "citizen",
    reputation: 1150,
    createdAt: new Date("2025-03-01")
  }
];

const seedReports = [
  {
    id: "seed-report-1",
    title: "Large pothole on Grand Boulevard",
    category: "roads",
    status: "resolved",
    severity: "Medium",
    location: "Oak Street, Ward 5",
    lat: 19.0760,
    lng: 72.8777,
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600&auto=format&fit=crop",
    ai_cat: "Road Damage (AI Classified - 98%)",
    votes: 45,
    verified: true,
    votedUsers: [],
    timeline: [
      { title: "Reported by citizen", date: "Jun 20", done: true },
      { title: "AI categorized", date: "Jun 20", done: true },
      { title: "Under review by ward engineer", date: "Jun 21", done: true },
      { title: "Repairs dispatched", date: "Jun 22", done: true },
      { title: "Resolved & Verified", date: "Jun 25", done: true }
    ],
    comments: [
      { author: "CivicSense AI", text: "Logged in ward ledger database: Pothole width 1.2m, depth 15cm." },
      { author: "Ward Engineer", text: "Pothole filled with composite asphalt mix on June 25." }
    ],
    createdAt: new Date("2026-06-20T10:00:00")
  },
  {
    id: "seed-report-2",
    title: "Open sewage drain on Oak Street",
    category: "sanitation",
    status: "critical",
    severity: "Critical",
    location: "Oak Street, Ward 5",
    lat: 19.0720,
    lng: 72.8750,
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?q=80&w=600&auto=format&fit=crop",
    ai_cat: "Sanitation & Litter (AI Classified - 95%)",
    votes: 34,
    verified: true,
    votedUsers: [],
    timeline: [
      { title: "Reported by citizen", date: "Jun 27", done: true },
      { title: "AI categorized", date: "Jun 27", done: true },
      { title: "Under review by ward engineer", date: "Jun 28", done: true },
      { title: "Repairs dispatched", date: "Pending", done: false },
      { title: "Resolved & Verified", date: "Pending", done: false }
    ],
    comments: [
      { author: "CivicSense AI", text: "Logged in ward ledger database: Open drain cover poses hazard." }
    ],
    createdAt: new Date("2026-06-27T08:30:00")
  },
  {
    id: "seed-report-3",
    title: "Broken streetlight, Hillcrest Lane",
    category: "utility",
    status: "Under Review",
    severity: "Low",
    location: "Hillcrest Lane, Sector 3",
    lat: 19.0780,
    lng: 72.8760,
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=600&auto=format&fit=crop",
    ai_cat: "Broken Streetlight (AI Classified - 96%)",
    votes: 8,
    verified: true,
    votedUsers: [],
    timeline: [
      { title: "Reported by citizen", date: "Jun 28", done: true },
      { title: "AI categorized", date: "Jun 28", done: true },
      { title: "Under review by ward engineer", date: "Pending", done: false },
      { title: "Repairs dispatched", date: "Pending", done: false },
      { title: "Resolved & Verified", date: "Pending", done: false }
    ],
    comments: [],
    createdAt: new Date("2026-06-28T14:20:00")
  },
  {
    id: "seed-report-4",
    title: "Water pipe burst, Maple Avenue",
    category: "water",
    status: "pending",
    severity: "High",
    location: "Maple Avenue, Sector 12",
    lat: 19.0745,
    lng: 72.8790,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600&auto=format&fit=crop",
    ai_cat: "Water Leakage (AI Classified - 97%)",
    votes: 19,
    verified: true,
    votedUsers: [],
    timeline: [
      { title: "Reported by citizen", date: "Jun 26", done: true },
      { title: "AI categorized", date: "Jun 26", done: true },
      { title: "Under review by ward engineer", date: "Pending", done: false },
      { title: "Repairs dispatched", date: "Pending", done: false },
      { title: "Resolved & Verified", date: "Pending", done: false }
    ],
    comments: [
      { author: "CivicSense AI", text: "Logged in ward ledger database: Significant drinking water waste." }
    ],
    createdAt: new Date("2026-06-26T11:45:00")
  }
];

async function seedDatabaseIfEmpty() {
  try {
    const usersSnap = await getDocs(collection(db, "users"));
    if (usersSnap.empty) {
      console.log("Seeding users collection...");
      for (const u of seedUsers) {
        await setDoc(doc(db, "users", u.uid), u);
      }
    }

    const reportsSnap = await getDocs(collection(db, "reports"));
    if (reportsSnap.empty) {
      console.log("Seeding reports collection...");
      for (const r of seedReports) {
        // Extract comments and save them separately
        const comments = r.comments;
        const reportToSave = { ...r };
        delete reportToSave.comments;
        
        await setDoc(doc(db, "reports", r.id), {
          ...reportToSave,
          createdAt: serverTimestamp()
        });

        // Add seed comments to collection
        for (const c of comments) {
          await addDoc(collection(db, "comments"), {
            reportId: r.id,
            author: c.author,
            authorUid: "seed-user",
            text: c.text,
            createdAt: serverTimestamp()
          });
        }
      }
      console.log("Database seeded successfully!");
    }
  } catch (err) {
    console.error("Database seeding failed:", err);
  }
}

export { seedDatabaseIfEmpty };
