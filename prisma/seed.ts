import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const img = {
  hero: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
  about: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=80",
  youth: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80",
  education: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80",
  health: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
  work: "https://images.unsplash.com/photo-1461532257246-777de18cd58b?auto=format&fit=crop&w=1400&q=80",
  community: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1400&q=80",
  hands: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=80",
  circle: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=80",
  class: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1400&q=80",
};

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.donation.deleteMany();
  await prisma.financeEntry.deleteMany();
  await prisma.annualReport.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.volunteerApplication.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.partner.deleteMany();
  await prisma.galleryImage.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.impactStat.deleteMany();
  await prisma.event.deleteMany();
  await prisma.story.deleteMany();
  await prisma.programImage.deleteMany();
  await prisma.program.deleteMany();
  await prisma.campaignImage.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.user.deleteMany();

  const password = process.env.ADMIN_SEED_PASSWORD || "FixerAdmin#2026";
  const admin = await prisma.user.create({
    data: {
      name: "Foundation Admin",
      email: "admin@thefixerfoundation.org",
      passwordHash: await bcrypt.hash(password, 10),
      role: "ADMIN",
    },
  });

  await prisma.siteSetting.create({
    data: {
      id: 1,
      name: "The Fixer Foundation",
      tagline: "Be the fix, empowering you!",
      email: "thefixerfoundation@gmail.com",
      phones: ["0595569259", "0541985985", "0503222491"],
      address: "Trinity Avenue, East Legon, Accra, Ghana",
      website: "https://www.thefixerfoundation.org",
      registrationNumber: "",
      heroEyebrow: "East Legon · Accra",
      heroTitle: "Be the fix. Empower the people beside you.",
      heroSubtitle:
        "The Fixer Foundation helps young people and families in Accra learn a skill, stay in school, get basic care, and earn with dignity.",
      heroImage: img.hero,
      aboutImage: img.about,
      about:
        "We are a community foundation based on Trinity Avenue, East Legon. The work is practical: Saturday classes, short skills labs, neighbourhood health days, and support for people building a small livelihood.\n\nWe would rather do a few things well, close to home, than promise a programme we cannot staff or account for.",
      history:
        "The foundation grew out of neighbours who were already helping with school fees, repairs, and clinic visits, and wanted that help to be organised.\n\nEast Legon is the office. The work reaches Madina, nearby schools, and communities that ask us in. This history is a starting point for the real story you should write in settings.",
      mission: "We equip people with skills, support, and a fair chance to repair what is holding them back.",
      vision: "A city where young people can learn, work, and look after one another without waiting to be rescued.",
      values: [
        { title: "Dignity", text: "People are partners in the work, not props for a campaign." },
        { title: "Closeness", text: "We stay near enough to know whether a class, a clinic, or a grant actually helped." },
        { title: "Open books", text: "Gifts and spending that we are willing to stand behind are published." },
        { title: "Usefulness", text: "A programme earns its place by being something a person can use on Monday." },
      ],
      impactIntro:
        "These figures describe the sample year loaded with the site. Replace them with numbers you can defend, and keep the public ledger in step with the gifts you receive.",
      givingNote:
        "You will pay in Ghana cedis on Paystack, which accepts card, bank, and mobile money. A reference is shown when the gift succeeds.",
      privacy:
        "We collect the name, email, and phone you give us when you donate, volunteer, write to us, or join the update list.\n\nDonation payments are processed by Paystack. We store the amount, reference, status, and whether you asked to be anonymous. We do not store card numbers.\n\nPhotos uploaded by the team are stored on Cloudinary. Volunteer applications and contact messages are visible only to signed-in staff.\n\nYou can ask us to correct or delete a message, application, or newsletter address by writing to thefixerfoundation@gmail.com. Gift records that have been published for accountability may be anonymised rather than erased.",
      terms:
        "Gifts are voluntary. A completed Paystack payment is a donation to The Fixer Foundation, not a purchase.\n\nIf a payment is taken twice for the same gift, write to us with both references and we will help you sort it out with Paystack.\n\nProgramme descriptions, stories, and figures on this site are updated by the team. Sample content shipped with the website should be replaced before public launch.",
      facebook: "",
      instagram: "",
      twitter: "",
      linkedin: "",
      youtube: "",
    },
  });

  const [youth, school] = await Promise.all([
    prisma.campaign.create({
      data: {
        title: "Skills lab fund",
        slug: "skills-lab-fund",
        summary: "Tools, tutors, and six Saturday sessions for a cohort learning repair and retail.",
        body: "The lab runs for six Saturdays. The budget covers facilitator stipends, a shared tool kit, transport for two guest makers, and a small materials grant for each participant who finishes.\n\nGifts to this appeal are tagged to the campaign so the public page can show progress against the goal.",
        image: img.youth,
        goalAmount: 2500000,
        endsAt: new Date("2027-03-31T17:00:00.000Z"),
      },
    }),
    prisma.campaign.create({
      data: {
        title: "Keep a desk in school",
        slug: "keep-a-desk-in-school",
        summary: "Fees, books, and a term of Saturday catch-up for pupils at risk of dropping out.",
        body: "The school support fund pays what a household cannot cover this term: a fee balance, a set of books, or the Saturday class that keeps a pupil level with the room.\n\nWe publish how much came in. The ledger shows when that money is spent on programmes.",
        image: img.education,
        goalAmount: 1800000,
        endsAt: new Date("2027-01-31T17:00:00.000Z"),
      },
    }),
  ]);

  await prisma.program.createMany({
    data: [
      {
        title: "Youth skills lab",
        slug: "youth-skills-lab",
        summary: "A six-week lab in repair, customer care, and the first steps of a tiny business.",
        body: "Participants meet on Saturdays. Mornings are for a practical skill. Afternoons are for pricing, records, and how to talk to a customer without underselling the work.\n\nThe current cohort is capped so the facilitators know who showed up and who needs a tool they cannot yet buy.",
        image: img.youth,
        location: "East Legon and Madina",
        category: "Youth",
        featured: true,
        sortOrder: 1,
      },
      {
        title: "School support",
        slug: "school-support",
        summary: "Fee gaps, books, and Saturday classes for pupils who are one bill away from leaving.",
        body: "Teachers and parents tell us who is close to dropping out for a reason we can actually fix. We do not publish the names of pupils.\n\nSupport is a term at a time. The household knows what was paid and what we cannot cover.",
        image: img.education,
        location: "Schools around East Legon",
        category: "Education",
        featured: true,
        sortOrder: 2,
      },
      {
        title: "Community health days",
        slug: "community-health-days",
        summary: "A monthly outdoor clinic for checks, health talks, and referrals.",
        body: "Nurses and volunteers set up for a morning. We offer basic checks, a short talk, and a written referral when someone needs a facility we are not.\n\nWe count attendance. We do not pretend a health day replaces a hospital.",
        image: img.health,
        location: "Trinity Avenue and invited communities",
        category: "Health",
        sortOrder: 3,
      },
      {
        title: "Livelihood starter grants",
        slug: "livelihood-starter-grants",
        summary: "Small grants and coaching for women restarting trade after a hard year.",
        body: "A starter grant is paired with two coaching sessions: one on stock, one on separating household cash from business cash.\n\nGrants are recorded in the ledger under Programmes when they are paid out.",
        image: img.work,
        location: "Accra",
        category: "Livelihoods",
        sortOrder: 4,
      },
    ],
  });

  const seededPrograms = await prisma.program.findMany();
  const extraPhotos: Record<string, string[]> = {
    "youth-skills-lab": [img.circle, img.hands, img.class],
    "school-support": [img.class, img.community],
    "community-health-days": [img.hands, img.community],
    "livelihood-starter-grants": [img.circle, img.community],
  };
  await prisma.programImage.createMany({
    data: seededPrograms.flatMap((program) =>
      (extraPhotos[program.slug] ?? []).map((image, index) => ({
        programId: program.id,
        image,
        sortOrder: index,
      })),
    ),
  });

  await prisma.story.createMany({
    data: [
      {
        title: "Eighteen people finished the repair lab",
        slug: "eighteen-finished-the-repair-lab",
        excerpt: "The Saturday cohort in Madina stayed long enough to price a job and keep a simple cash book.",
        body: "The lab was never meant to mint entrepreneurs in six weeks. It was meant to leave people with a skill they can sell and a notebook that shows whether the week made money.\n\nEighteen participants finished. Eleven are trading on their own or with a relative's stall. The others asked for a second materials grant, which we do not have yet. That gap is why the skills lab appeal is open.",
        image: img.circle,
        author: "Programmes team",
        category: "Youth",
        featured: true,
        publishedAt: new Date("2026-11-02T09:00:00.000Z"),
      },
      {
        title: "What a Saturday class is for",
        slug: "what-a-saturday-class-is-for",
        excerpt: "Catch-up hours for pupils who missed school during a family emergency, not a second school.",
        body: "The class runs for two hours. Volunteers take literacy and basic maths. A teacher from a partner school sets the week's focus.\n\nWe stopped calling it a scholarship programme. It is a seat, a book, and an adult who notices if a child stops coming.",
        image: img.class,
        author: "Programmes team",
        category: "Education",
        publishedAt: new Date("2026-10-12T09:00:00.000Z"),
      },
      {
        title: "Health day notes from Trinity Avenue",
        slug: "health-day-notes",
        excerpt: "One hundred and forty neighbours came through. Twenty-two left with a referral, not a slogan.",
        body: "Blood pressure checks took most of the morning. The talk was on staying with a prescription instead of stopping when the symptoms ease.\n\nTwenty-two people left with a referral written down. We followed up on twelve the next week. The rest are the work still in front of the volunteers.",
        image: img.health,
        author: "Health volunteers",
        category: "Health",
        publishedAt: new Date("2026-09-20T09:00:00.000Z"),
      },
    ],
  });

  await prisma.event.createMany({
    data: [
      {
        title: "Open Saturday at the skills lab",
        slug: "open-saturday-skills-lab",
        summary: "Watch a session, meet facilitators, and ask what the next cohort needs.",
        body: "Doors open at 9. The teaching block starts at 10 and is not a show. Stay if you want to help with tools or the register.\n\nChildren are welcome with an adult.",
        image: img.youth,
        location: "Trinity Avenue, East Legon",
        startsAt: new Date("2026-12-13T09:00:00.000Z"),
        endsAt: new Date("2026-12-13T13:00:00.000Z"),
      },
      {
        title: "December health day",
        slug: "december-health-day",
        summary: "Checks, a short talk, and referrals. Volunteers should arrive half an hour early.",
        body: "We need ushers, a registration table, and two people who can keep the queue calm. Clinical work is for the nurses on the rota.\n\nIf you want to volunteer, use the form and choose Health.",
        image: img.health,
        location: "Trinity Avenue, East Legon",
        startsAt: new Date("2026-12-20T08:00:00.000Z"),
        endsAt: new Date("2026-12-20T12:30:00.000Z"),
      },
      {
        title: "Partner breakfast",
        slug: "partner-breakfast",
        summary: "A short briefing on the 2026 books and the 2027 skills cohort.",
        body: "This is for organisations already giving time or money, and for those considering it. We will walk through the published ledger and the appeals still open.",
        image: img.community,
        location: "East Legon",
        startsAt: new Date("2027-01-17T08:30:00.000Z"),
        endsAt: new Date("2027-01-17T10:30:00.000Z"),
      },
    ],
  });

  await prisma.teamMember.createMany({
    data: [
      { name: "Abena Owusu", role: "Executive Director", bio: "Holds the programme calendar and the relationships with schools and clinics. Sample profile for you to replace.", email: "abena@thefixerfoundation.org", sortOrder: 1 },
      { name: "Kwame Mensah", role: "Programmes Lead", bio: "Runs the skills lab and the Saturday classes. Sample profile for you to replace.", email: "kwame@thefixerfoundation.org", sortOrder: 2 },
      { name: "Efua Darko", role: "Finance and accountability", bio: "Posts the ledger and reconciles gifts against the bank. Sample profile for you to replace.", email: "efua@thefixerfoundation.org", sortOrder: 3 },
      { name: "Joseph Addo", role: "Volunteer coordinator", bio: "Reads applications and builds the rota for health days. Sample profile for you to replace.", email: "joseph@thefixerfoundation.org", sortOrder: 4 },
      { name: "Dr. Lena Asare", role: "Board chair", bio: "Asks whether a new idea can be staffed and accounted for. Sample profile for you to replace.", board: true, sortOrder: 5 },
      { name: "Samuel Boateng", role: "Treasurer", bio: "Reviews the published accounts before they go on the site. Sample profile for you to replace.", board: true, sortOrder: 6 },
      { name: "Nana Adjei", role: "Board member", bio: "Connects the foundation to neighbourhood associations. Sample profile for you to replace.", board: true, sortOrder: 7 },
    ],
  });

  await prisma.partner.createMany({
    data: [
      { name: "Legon Scholars Trust", tier: "Education", summary: "Introduces pupils who need a term of support and lends a teacher for Saturday planning.", sortOrder: 1 },
      { name: "East Legon Cooperative", tier: "Livelihoods", summary: "Hosts coaching sessions and topped up the skills lab with a manual gift in the sample books.", sortOrder: 2 },
      { name: "Accra Care Circle", tier: "Health", summary: "Sends nurses for the monthly health day and keeps the referral list honest.", sortOrder: 3 },
      { name: "Madina Makers", tier: "Skills", summary: "Lends benches and a facilitator for the repair sessions.", sortOrder: 4 },
    ],
  });

  await prisma.impactStat.createMany({
    data: [
      { label: "People through programmes this year", value: "640", suffix: "", sortOrder: 1 },
      { label: "Skills-lab graduates", value: "18", suffix: "", sortOrder: 2 },
      { label: "Health-day visits", value: "140", suffix: "", sortOrder: 3 },
      { label: "Volunteer hours logged", value: "1,200", suffix: "+", sortOrder: 4 },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      { quote: "They told us what the money was for, and then they showed the ledger. That is why we came back.", name: "Akosua Boateng", role: "Neighbour and donor", sortOrder: 1 },
      { quote: "The Saturday class did not try to be a school. It noticed when my nephew stopped attending.", name: "Yaa Mensah", role: "Parent", sortOrder: 2 },
      { quote: "I finished the lab with a price list and a cash book. That was the useful part.", name: "Kojo Owusu", role: "Skills lab participant", sortOrder: 3 },
    ],
  });

  await prisma.galleryImage.createMany({
    data: [
      { title: "Saturday session", image: img.circle, caption: "A cohort in discussion. Replace with your own photograph.", album: "Skills", sortOrder: 1 },
      { title: "Classroom", image: img.class, caption: "Illustrative classroom photograph.", album: "Education", sortOrder: 2 },
      { title: "Prep for a health day", image: img.health, caption: "Illustrative clinical photograph.", album: "Health", sortOrder: 3 },
      { title: "At the stall", image: img.work, caption: "Illustrative livelihood photograph.", album: "Livelihoods", sortOrder: 4 },
      { title: "Neighbours", image: img.community, caption: "A community meeting.", album: "Community", sortOrder: 5 },
      { title: "Hands in", image: img.hands, caption: "Volunteers before a session.", album: "Community", sortOrder: 6 },
    ],
  });

  await prisma.faq.createMany({
    data: [
      { question: "How do I donate?", answer: "Choose an amount on the donate page. Paystack will ask for card, bank, or mobile money. You get a reference on screen when the gift succeeds.", sortOrder: 1 },
      { question: "Is the payment secure?", answer: "Card details are handled by Paystack, not stored on this website. We keep the amount, your email, and the reference.", sortOrder: 2 },
      { question: "Can I give without my name on the site?", answer: "Yes. Tick anonymous. The amount still counts. Your email stays in the admin record so we can answer a question about the gift.", sortOrder: 3 },
      { question: "How are funds used?", answer: "The accountability page lists published income and expenses, and compares gifts received with ledger lines marked Donations. A difference means money is received and not yet posted, or posted and not yet received.", sortOrder: 4 },
      { question: "Can I volunteer?", answer: "Yes. Tell us the area and when you are free. Someone will update the application in the admin inbox.", sortOrder: 5 },
      { question: "Where are you?", answer: "Trinity Avenue, East Legon, Accra. Call 0595569259, 0541985985, or 0503222491, or write to thefixerfoundation@gmail.com.", sortOrder: 6 },
    ],
  });

  await prisma.donation.createMany({
    data: [
      { reference: "SAMPLE-AMA-500", amount: 50000, name: "Ama Serwaa", email: "ama.sample@example.com", campaignId: youth.id, status: "SUCCESS", channel: "paystack", paidAt: new Date("2026-12-02T10:00:00.000Z"), createdAt: new Date("2026-12-02T10:00:00.000Z") },
      { reference: "SAMPLE-ANON-2000", amount: 200000, name: "Anonymous giver", email: "anon.sample@example.com", anonymous: true, campaignId: school.id, status: "SUCCESS", channel: "paystack", paidAt: new Date("2026-11-12T10:00:00.000Z"), createdAt: new Date("2026-11-12T10:00:00.000Z") },
      { reference: "SAMPLE-KOFI-150", amount: 15000, name: "Kofi Boateng", email: "kofi.sample@example.com", status: "SUCCESS", channel: "paystack", paidAt: new Date("2026-10-03T10:00:00.000Z"), createdAt: new Date("2026-10-03T10:00:00.000Z") },
      { reference: "SAMPLE-COOP-10000", amount: 1000000, name: "East Legon Cooperative", email: "coop.sample@example.com", status: "SUCCESS", channel: "bank", message: "Skills lab materials", campaignId: youth.id, paidAt: new Date("2026-09-18T10:00:00.000Z"), createdAt: new Date("2026-09-18T10:00:00.000Z") },
      { reference: "SAMPLE-ANON-250", amount: 25000, name: "Anonymous giver", email: "anon2.sample@example.com", anonymous: true, status: "SUCCESS", channel: "paystack", paidAt: new Date("2026-12-05T10:00:00.000Z"), createdAt: new Date("2026-12-05T10:00:00.000Z") },
      { reference: "SAMPLE-PENDING-100", amount: 10000, name: "Esi Quaye", email: "esi.sample@example.com", status: "PENDING", channel: "paystack", createdAt: new Date("2026-12-08T08:00:00.000Z") },
    ],
  });

  await prisma.financeEntry.createMany({
    data: [
      { type: "INCOME", category: "Donations", amount: 1290000, description: "Gifts received and posted for 2026, matching the sample donation list.", entryDate: new Date("2026-12-06T00:00:00.000Z"), published: true, reference: "DON-2026", createdById: admin.id },
      { type: "INCOME", category: "Grants", amount: 2000000, description: "Unrestricted grant recorded for the sample year.", entryDate: new Date("2026-03-15T00:00:00.000Z"), published: true, reference: "GRANT-2026", createdById: admin.id },
      { type: "EXPENSE", category: "Programmes", amount: 800000, description: "Youth skills lab: facilitators, tools, and materials.", entryDate: new Date("2026-11-30T00:00:00.000Z"), published: true, reference: "PRG-SKILLS", createdById: admin.id },
      { type: "EXPENSE", category: "Programmes", amount: 600000, description: "School support: fees and books for the sample term.", entryDate: new Date("2026-10-20T00:00:00.000Z"), published: true, reference: "PRG-SCHOOL", createdById: admin.id },
      { type: "EXPENSE", category: "Programmes", amount: 400000, description: "Health days: supplies and volunteer transport.", entryDate: new Date("2026-09-30T00:00:00.000Z"), published: true, reference: "PRG-HEALTH", createdById: admin.id },
      { type: "EXPENSE", category: "Operations", amount: 250000, description: "Office, airtime, and local travel.", entryDate: new Date("2026-08-31T00:00:00.000Z"), published: true, reference: "OPS-2026", createdById: admin.id },
      { type: "EXPENSE", category: "Administration", amount: 350000, description: "Coordination stipends and accounting support.", entryDate: new Date("2026-07-31T00:00:00.000Z"), published: true, reference: "ADM-2026", createdById: admin.id },
      { type: "INCOME", category: "Donations", amount: 800000, description: "Gifts posted for 2025.", entryDate: new Date("2025-11-30T00:00:00.000Z"), published: true, reference: "DON-2025", createdById: admin.id },
      { type: "INCOME", category: "Grants", amount: 1000000, description: "Grant recorded for 2025.", entryDate: new Date("2025-04-01T00:00:00.000Z"), published: true, reference: "GRANT-2025", createdById: admin.id },
      { type: "EXPENSE", category: "Programmes", amount: 1200000, description: "Programme delivery in 2025.", entryDate: new Date("2025-10-15T00:00:00.000Z"), published: true, reference: "PRG-2025", createdById: admin.id },
      { type: "EXPENSE", category: "Operations", amount: 200000, description: "Operations in 2025.", entryDate: new Date("2025-09-01T00:00:00.000Z"), published: true, reference: "OPS-2025", createdById: admin.id },
      { type: "EXPENSE", category: "Administration", amount: 200000, description: "Administration in 2025.", entryDate: new Date("2025-08-01T00:00:00.000Z"), published: true, reference: "ADM-2025", createdById: admin.id },
    ],
  });

  await prisma.annualReport.create({
    data: {
      year: 2025,
      title: "Notes on 2025",
      summary: "A short sample report. Income posted was GHS 18,000 and expenses GHS 16,000. Replace this with your real annual note, and upload the PDF if you have one.",
      published: true,
    },
  });

  await prisma.volunteerApplication.createMany({
    data: [
      { name: "Adwoa Frimpong", email: "adwoa.sample@example.com", phone: "0244000000", area: "Education", availability: "Saturday mornings", message: "I can take a literacy table for the catch-up class.", status: "NEW" },
      { name: "Malik Hussein", email: "malik.sample@example.com", phone: "0200000000", area: "Health", availability: "One Sunday a month", message: "Happy to run registration, not clinical work.", status: "REVIEWING" },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Selorm Agbeko",
      email: "selorm.sample@example.com",
      phone: "0550000000",
      subject: "Visit with a church group",
      message: "We would like to see a Saturday session before we decide on a partnership. Sample message.",
    },
  });

  await prisma.newsletterSubscriber.createMany({
    data: [{ email: "neighbour.sample@example.com" }, { email: "teacher.sample@example.com" }],
  });

  await prisma.auditLog.create({
    data: { userId: admin.id, action: "seed", entity: "Site", summary: "Loaded sample content" },
  });

  console.log("Seeded The Fixer Foundation");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
