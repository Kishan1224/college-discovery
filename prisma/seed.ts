import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const colleges = [
  "IIT Bombay","IIT Delhi","IIT Madras","IIT Kanpur","IIT Kharagpur","NIT Trichy","NIT Warangal","NIT Surathkal","BITS Pilani","IIT Hyderabad",
  "VIT Vellore","Manipal Institute of Technology","SRM Institute Chennai","Amity University Noida","PESIT Bangalore","Thapar Institute Patiala","MIT Pune","Symbiosis Pune","Lovely Professional University","Chandigarh University","KIIT Bhubaneswar","Shiv Nadar University","JSS Mysore","RV College Bangalore","BMS College Bangalore","PES University","Christ University","Ramaiah Institute","BMSCE Bangalore","Dayananda Sagar",
  "COEP Pune","Anna University Chennai","JNTU Hyderabad","Osmania University","UVCE Bangalore","CET Trivandrum","MSU Baroda","RTU Kota","MMMUT Gorakhpur","Jadavpur University","VNIT Nagpur","Andhra University","NIT Andhra Pradesh","Kakatiya University","Gujarat Technological University","University of Rajasthan","AKTU Lucknow","MAKAUT Kolkata","Nirma University","PSG Tech Coimbatore"
];

const states = ["Maharashtra","Delhi","Tamil Nadu","Uttar Pradesh","West Bengal","Tamil Nadu","Telangana","Karnataka","Rajasthan","Telangana","Tamil Nadu","Karnataka","Tamil Nadu","Uttar Pradesh","Karnataka","Punjab","Maharashtra","Maharashtra","Punjab","Punjab","Odisha","Uttar Pradesh","Karnataka","Karnataka","Karnataka","Karnataka","Karnataka","Karnataka","Karnataka","Karnataka","Maharashtra","Tamil Nadu","Telangana","Telangana","Karnataka","Kerala","Gujarat","Rajasthan","Uttar Pradesh","West Bengal","Maharashtra","Andhra Pradesh","Andhra Pradesh","Telangana","Gujarat","Rajasthan","Uttar Pradesh","West Bengal","Gujarat","Tamil Nadu"];
const cities = ["Mumbai","New Delhi","Chennai","Kanpur","Kharagpur","Tiruchirappalli","Warangal","Mangaluru","Pilani","Hyderabad","Vellore","Manipal","Chennai","Noida","Bengaluru","Patiala","Pune","Pune","Phagwara","Mohali","Bhubaneswar","Greater Noida","Mysuru","Bengaluru","Bengaluru","Bengaluru","Bengaluru","Bengaluru","Bengaluru","Bengaluru","Bengaluru","Pune","Chennai","Hyderabad","Hyderabad","Bengaluru","Thiruvananthapuram","Vadodara","Kota","Gorakhpur","Kolkata","Nagpur","Visakhapatnam","Tadepalligudem","Warangal","Ahmedabad","Jaipur","Lucknow","Kolkata","Ahmedabad","Coimbatore"];

const recruitersByTier = ["Google","Microsoft","Amazon","Adobe","Goldman Sachs","TCS","Infosys","Wipro"];
const facilities = ["Library","Hostel","Sports Complex","Labs","Cafeteria","WiFi Campus","Medical Center","Auditorium"];

const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

async function main(){
  await prisma.savedCollege.deleteMany();
  await prisma.review.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.question.deleteMany();
  await prisma.user.deleteMany();

  for (let i=0;i<50;i++){
    const tier = i<10?1:i<30?2:3;
    const type = i<5?"Public IIT": i<8?"Public NIT": i===8?"Private": i===9?"Public IIT": i<30? (i%4===0?"Deemed":"Private") : (i%3===0?"Public NIT":"Private");
    const rating = tier===1? Number((4.5 + (i%5)*0.08).toFixed(1)) : tier===2 ? Number((3.9 + (i%6)*0.12).toFixed(1)) : Number((3.2 + (i%7)*0.12).toFixed(1));
    const annualFees = tier===1? 180000 + i*12000 : tier===2? 220000 + i*25000 : 80000 + i*9000;
    const placementPercent = tier===1? 92 + (i%7) : tier===2? 75 + (i%15) : 55 + (i%20);
    const avgPackage = tier===1? 18 + (i%10) : tier===2? 8 + (i%8) : 4.5 + (i%5);
    const highestPackage = tier===1? 40 + (i%10)*4 : tier===2? 20 + (i%8)*3 : 12 + (i%6)*2;
    const established = 1950 + ((i*3)%60);
    const accreditation = tier===1?"A++":tier===2?(i%2?"A+":"A"):(i%3?"A":"B++");

    await prisma.college.create({
      data: {
        name: colleges[i],
        slug: slugify(colleges[i]),
        shortName: colleges[i].split(" ").slice(0,2).join(" "),
        location: `${cities[i]}, ${states[i]}`,
        city: cities[i],
        state: states[i],
        type,
        established,
        description: `${colleges[i]} is a reputed institution known for strong academics, modern curriculum, and industry-focused learning pathways. The campus supports research-led pedagogy and multidisciplinary growth.\n\nStudents benefit from active clubs, internship opportunities, and a broad alumni network across technology, consulting, finance, and public service sectors.`,
        imageUrl: `https://source.unsplash.com/800x500/?university,campus&sig=${100+i}`,
        bannerUrl: `https://source.unsplash.com/1400x400/?college,india&sig=${200+i}`,
        website: `https://${slugify(colleges[i])}.edu.in`,
        email: `admissions@${slugify(colleges[i])}.edu.in`,
        phone: `+91-80-${70000000+i}`,
        accreditation,
        rating,
        totalReviews: 120 + i*8,
        annualFees,
        placementPercent,
        avgPackage,
        highestPackage,
        topRecruiters: recruitersByTier.slice(0,6),
        facilities,
        ranking: i+1,
        courses: { create: [
          { name:"B.Tech Computer Science", shortName:"B.Tech CSE", duration:"4 Years", fees:annualFees, seats:180, level:"UG" },
          { name:"B.Tech Electronics", shortName:"B.Tech ECE", duration:"4 Years", fees:annualFees-20000, seats:120, level:"UG" },
          { name:"M.Tech Data Science", shortName:"M.Tech DS", duration:"2 Years", fees:Math.round(annualFees*0.8), seats:60, level:"PG" },
          { name:"MBA", shortName:"MBA", duration:"2 Years", fees:Math.round(annualFees*1.1), seats:90, level:"PG" }
        ]},
        reviews: { create: [
          { author:"Aarav Sharma", rating:Math.max(3.2,rating-0.2), title:"Great academic environment", content:"Faculty quality is strong and coursework is rigorous with practical depth.", batch:"2023", course:"B.Tech CSE", helpful:32 },
          { author:"Ishita Rao", rating:rating, title:"Strong placements", content:"Placement support and recruiter outreach are consistent year over year.", batch:"2024", course:"B.Tech ECE", helpful:21 },
          { author:"Rohan Iyer", rating:Math.max(3.2,rating-0.3), title:"Good campus life", content:"Clubs and events are active, with good access to labs and sports.", batch:"2022", course:"M.Tech DS", helpful:15 },
          { author:"Meera Nair", rating:Math.max(3.2,rating-0.1), title:"Value for career growth", content:"The institution offers solid internship support and mentor guidance.", batch:"2021", course:"MBA", helpful:27 }
        ]}
      }
    });
  }
  console.log("Seeded 50 colleges");

  // Create dummy users for Q&A
  const users = [
    { name: "Priya Sharma", email: "priya@example.com" },
    { name: "Rahul Verma", email: "rahul@example.com" },
    { name: "Anjali Patel", email: "anjali@example.com" },
    { name: "Karthik Reddy", email: "karthik@example.com" },
    { name: "Sneha Gupta", email: "sneha@example.com" },
    { name: "Arjun Nair", email: "arjun@example.com" },
    { name: "Divya Krishnan", email: "divya@example.com" },
    { name: "Rohit Kumar", email: "rohit@example.com" },
    { name: "Priyanka Singh", email: "priyanka@example.com" },
    { name: "Amit Deshmukh", email: "amit@example.com" }
  ];

  const createdUsers = [];
  for (const user of users) {
    const createdUser = await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        emailVerified: new Date()
      }
    });
    createdUsers.push(createdUser);
  }

  // Get college IDs from database
  const collegesInDb = await prisma.college.findMany({
    select: { id: true, name: true }
  });
  
  const collegeMap = new Map();
  collegesInDb.forEach(college => {
    collegeMap.set(college.name, college.id);
  });

  // Seed Q&A data
  const questions = [
    {
      title: "Which college is better for CSE: IIT Bombay or IIT Delhi?",
      content: "I'm confused between IIT Bombay and IIT Delhi for Computer Science. Both have great placements but I want to know about faculty, research opportunities, and campus life. Which one should I choose?",
      authorId: createdUsers[0].id,
      authorName: "Priya Sharma",
      collegeId: collegeMap.get("IIT Bombay")
    },
    {
      title: "What is the cutoff rank for NIT Trichy CSE in JEE Main?",
      content: "I'm preparing for JEE Main and targeting NIT Trichy Computer Science. Can someone tell me the expected cutoff rank for General category? Also, what's the package range?",
      authorId: createdUsers[1].id,
      authorName: "Rahul Verma",
      collegeId: collegeMap.get("NIT Trichy")
    },
    {
      title: "How is the placement scenario at BITS Pilani for non-CS branches?",
      content: "I'm interested in BITS Pilani but might not get CSE. How are placements for Mechanical and Electrical Engineering? Do companies visit for these branches?",
      authorId: createdUsers[2].id,
      authorName: "Anjali Patel",
      collegeId: collegeMap.get("BITS Pilani")
    },
    {
      title: "Is VIT Vellore worth the high fees compared to NITs?",
      content: "VIT Vellore has great infrastructure but fees are very high. How does it compare to top NITs in terms of placements and ROI? Is it worth the investment?",
      authorId: createdUsers[3].id,
      authorName: "Karthik Reddy",
      collegeId: collegeMap.get("VIT Vellore")
    },
    {
      title: "What's the difference between B.Tech and B.E. degrees?",
      content: "Many colleges offer B.E. instead of B.Tech. What's the actual difference? Does it matter for placements or higher studies? Which one is better?",
      authorId: createdUsers[4].id,
      authorName: "Sneha Gupta",
      collegeId: null
    },
    {
      title: "How is the hostel life at IIT Madras?",
      content: "I got admission at IIT Madras and want to know about hostel facilities, food quality, and overall campus life. Are single rooms available from first year?",
      authorId: createdUsers[5].id,
      authorName: "Arjun Nair",
      collegeId: collegeMap.get("IIT Madras")
    },
    {
      title: "Which specialization in CSE has the best scope?",
      content: "Should I choose AI/ML, Cyber Security, or Data Science specialization? Which has better job prospects and higher salary packages in the long run?",
      authorId: createdUsers[6].id,
      authorName: "Divya Krishnan",
      collegeId: null
    },
    {
      title: "What is the average package for IIT Bombay CSE?",
      content: "I've heard IIT Bombay CSE has amazing placements. Can someone share the actual average package, highest package, and major recruiting companies?",
      authorId: createdUsers[7].id,
      authorName: "Rohit Kumar",
      collegeId: collegeMap.get("IIT Bombay")
    },
    {
      title: "How good is Manipal Institute of Technology for CSE?",
      content: "I'm considering Manipal for CSE. How are the faculty, labs, and placement opportunities? Is it worth the fees compared to other private colleges?",
      authorId: createdUsers[8].id,
      authorName: "Priyanka Singh",
      collegeId: collegeMap.get("Manipal Institute of Technology")
    },
    {
      title: "Should I drop a year to prepare for JEE Advanced?",
      content: "I got a decent rank in JEE Main but not good enough for top colleges. Should I take a drop year to prepare for JEE Advanced or join a good NIT?",
      authorId: createdUsers[9].id,
      authorName: "Amit Deshmukh",
      collegeId: null
    }
  ];

  const answers = [
    {
      content: "Both IIT Bombay and IIT Delhi are excellent for CSE. IIT Bombay has slightly better placement stats and location advantage in Mumbai. IIT Delhi has stronger research programs and proximity to Delhi NCR. Visit both campuses if possible before deciding.",
      authorId: createdUsers[0].id,
      authorName: "Alumni_2020",
      helpful: 45
    },
    {
      content: "For NIT Trichy CSE, General category cutoff is typically around 2000-3000 rank in JEE Main. Average package is around 18-20 LPA with highest going up to 60+ LPA.",
      authorId: createdUsers[1].id,
      authorName: "NIT_Student",
      helpful: 32
    },
    {
      content: "BITS Pilani has decent placements for non-CS branches. Mechanical gets 8-12 LPA average, Electrical gets 10-15 LPA. Core companies like L&T, Tata Motors visit regularly.",
      authorId: createdUsers[2].id,
      authorName: "BITS_Alumni",
      helpful: 28
    },
    {
      content: "VIT is good but expensive. If you get a top NIT, go for NIT. VIT has better infrastructure and industry connections, but NITs have better brand value and ROI.",
      authorId: createdUsers[3].id,
      authorName: "Engineering_Counselor",
      helpful: 41
    },
    {
      content: "B.Tech focuses more on practical application and industry exposure, while B.E. is more theoretical. In India, both are considered equivalent for jobs and higher studies.",
      authorId: createdUsers[4].id,
      authorName: "Professor_Rao",
      helpful: 38
    },
    {
      content: "IIT Madras has excellent hostel facilities. First years typically get shared rooms (2-3 per room). Food is decent but can get repetitive. Campus life is vibrant with many clubs and activities.",
      authorId: createdUsers[5].id,
      authorName: "IITM_Current_Student",
      helpful: 35
    },
    {
      content: "AI/ML has the highest demand currently with 25+ LPA average packages. Data Science is also great with 20-25 LPA. Cyber Security is niche but growing with 18-22 LPA packages.",
      authorId: createdUsers[6].id,
      authorName: "Tech_Industry_Expert",
      helpful: 52
    },
    {
      content: "IIT Bombay CSE average package is around 45-50 LPA. Highest packages go up to 2+ crore for international offers. Major recruiters include Google, Microsoft, Goldman Sachs, and top quant firms.",
      authorId: createdUsers[7].id,
      authorName: "IITB_Graduate",
      helpful: 47
    },
    {
      content: "Manipal has good infrastructure and faculty. Placements are decent with 8-12 LPA average for CSE. However, at similar fees, better options exist. Consider only if you don't get better alternatives.",
      authorId: createdUsers[8].id,
      authorName: "Manipal_Alumni",
      helpful: 29
    },
    {
      content: "Don't drop unless you're very confident of improving significantly. A good NIT is better than wasting a year. Even if you don't get your dream branch, you can always switch or pursue higher studies.",
      authorId: createdUsers[9].id,
      authorName: "JEE_Mentor",
      helpful: 44
    }
  ];

  // Create questions and answers
  for (let i = 0; i < questions.length; i++) {
    const question = await prisma.question.create({
      data: {
        title: questions[i].title,
        content: questions[i].content,
        authorId: questions[i].authorId,
        authorName: questions[i].authorName,
        collegeId: questions[i].collegeId,
        views: Math.floor(Math.random() * 500) + 100
      }
    });

    // Add 1-3 answers per question
    const answerCount = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < answerCount && j < answers.length; j++) {
      await prisma.answer.create({
        data: {
          content: answers[j].content,
          authorId: answers[j].authorId,
          authorName: answers[j].authorName,
          questionId: question.id,
          helpful: answers[j].helpful
        }
      });
    }
  }

  console.log("Seeded Q&A data");
}

main().finally(async()=>{await prisma.$disconnect()});
