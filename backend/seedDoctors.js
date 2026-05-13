import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import doctorModel from "./models/doctorModel.js";

dotenv.config();

const doctorsData = [
    // General physician
    {
        name: "Dr. Richard James",
        email: "richard.james@medflow.com",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about: "Dr. Richard James has a commitment to delivering exceptional medical care. He focuses on preventive medicine and comprehensive health management.",
        fees: 50,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc1.png",
        address: { line1: "17th Cross, Richmond", line2: "Circle, London" }
    },
    {
        name: "Dr. Emily Larson",
        email: "emily.larson@medflow.com",
        speciality: "Gynecologist",
        degree: "MBBS, MD",
        experience: "6 Years",
        about: "Dr. Emily Larson provides compassionate and evidence-based clinical care for families, with expertise in lifestyle medicine.",
        fees: 60,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc2.png",
        address: { line1: "21st Avenue, Park Street", line2: "New York" }
    },
    {
        name: "Dr. Sarah Patel",
        email: "sarah.patel@medflow.com",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "3 Years",
        about: "Dr. Sarah Patel is dedicated to early diagnosis and personalized treatment plans for acute and chronic skin conditions.",
        fees: 45,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc3.png",
        address: { line1: "Sector 4, HSR Layout", line2: "Bangalore" }
    },
    {
        name: "Dr. Christopher Lee",
        email: "christopher.lee@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DNB",
        experience: "5 Years",
        about: "Dr. Christopher Lee emphasizes patient education and preventive wellness strategies for pediatric health optimization.",
        fees: 55,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc4.png",
        address: { line1: "Beverly Hills Dr", line2: "Los Angeles" }
    },
    {
        name: "Dr. Jennifer Garcia",
        email: "jennifer.garcia@medflow.com",
        speciality: "Neurologist",
        degree: "MD - Neurology",
        experience: "4 Years",
        about: "Dr. Jennifer Garcia is dedicated to early detection and modern clinical care for all neurological and cognitive disorders.",
        fees: 75,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc5.png",
        address: { line1: "Downing Street", line2: "London" }
    },

    // Additional Doctors for exact matches with live site
    {
        name: "Dr. Andrew Williams",
        email: "andrew.williams@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Andrew Williams is a specialized consultant prioritizing comprehensive gastrointestinal diagnosis and healthy lifestyle management.",
        fees: 90,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc6.png",
        address: { line1: "Marine Drive", line2: "Mumbai" }
    },
    {
        name: "Dr. Christopher Davis",
        email: "christopher.davis@medflow.com",
        speciality: "General physician",
        degree: "MBBS, MS",
        experience: "10 Years",
        about: "Dr. Christopher Davis has extensive experience in family medicine, focusing on holistic health care and preventive medicine.",
        fees: 80,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc7.png",
        address: { line1: "Broad Street", line2: "Birmingham" }
    },
    {
        name: "Dr. Timothy White",
        email: "timothy.white@medflow.com",
        speciality: "Gynecologist",
        degree: "MD, MRCOG",
        experience: "5 Years",
        about: "Dr. Timothy White specializes in advanced reproductive health, maternity care, and gynecological wellness with a gentle touch.",
        fees: 75,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc8.png",
        address: { line1: "Sunset Blvd", line2: "Las Vegas" }
    },
    {
        name: "Dr. Ava Mitchell",
        email: "ava.mitchell@medflow.com",
        speciality: "Dermatologist",
        degree: "MD - Dermatology",
        experience: "6 Years",
        about: "Dr. Ava Mitchell specializes in advanced aesthetic dermatology, helping patients achieve healthy and glowing skin.",
        fees: 70,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc9.png",
        address: { line1: "Wall Street", line2: "New York" }
    },
    {
        name: "Dr. Jeffrey King",
        email: "jeffrey.king@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DVD",
        experience: "4 Years",
        about: "Dr. Jeffrey King provides personalized newborn care, pediatric nutrition advice, and developmental growth screenings.",
        fees: 65,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc10.png",
        address: { line1: "Park Lane", line2: "London" }
    },

    // More premium entries to get 24 diverse doctors
    {
        name: "Dr. Helen Min",
        email: "helen.min@medflow.com",
        speciality: "Neurologist",
        degree: "MD, FAAD",
        experience: "9 Years",
        about: "Dr. Helen Min is an expert in neuro-rehabilitation, sleep disorders, and customized migraine treatment therapies.",
        fees: 110,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc11.png",
        address: { line1: "Fifth Avenue", line2: "New York" }
    },
    {
        name: "Dr. Sophia Patel",
        email: "sophia.patel2@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "5 Years",
        about: "Dr. Sophia Patel is passionate about gastrointestinal nutrition, digestive therapies, and preventative diagnostics.",
        fees: 85,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc12.png",
        address: { line1: "Rodeo Drive", line2: "Los Angeles" }
    },
    {
        name: "Dr. Chloe Anderson",
        email: "chloe.anderson2@medflow.com",
        speciality: "General physician",
        degree: "MD - Pediatrics",
        experience: "7 Years",
        about: "Dr. Chloe Anderson offers comprehensive family medicine with a focus on healthy habits, preventive physicals, and nutrition.",
        fees: 60,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc13.png",
        address: { line1: "Oak Street", line2: "San Francisco" }
    },
    {
        name: "Dr. Deborah Vance",
        email: "deborah.vance2@medflow.com",
        speciality: "Gynecologist",
        degree: "MBBS, DCH",
        experience: "5 Years",
        about: "Dr. Deborah Vance offers experienced and personalized obstetric support, prioritizing patient trust and maternal well-being.",
        fees: 55,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc14.png",
        address: { line1: "Tech Park Drive", line2: "Boston" }
    },
    {
        name: "Dr. Andrew Wong",
        email: "andrew.wong2@medflow.com",
        speciality: "Dermatologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Andrew Wong specializes in complex acne treatments, pediatric dermatology, and clinical skin rejuvenation plans.",
        fees: 70,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc15.png",
        address: { line1: "Maple Wood", line2: "Vancouver" }
    },
    {
        name: "Dr. Natalie Port",
        email: "natalie.port2@medflow.com",
        speciality: "Pediatricians",
        degree: "MD, FAAP",
        experience: "11 Years",
        about: "Dr. Natalie Port has extensive experience in managing childhood allergies, asthma, and adolescent growth milestones.",
        fees: 95,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc1.png",
        address: { line1: "Central Perk Lane", line2: "New York" }
    },
    {
        name: "Dr. Marcus Vance",
        email: "marcus.vance2@medflow.com",
        speciality: "Neurologist",
        degree: "MD - Neurology, PhD",
        experience: "15 Years",
        about: "Dr. Marcus Vance is a renowned neurologist focusing on cognitive health, neurodegenerative disorders, and customized stroke recovery plans.",
        fees: 150,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc2.png",
        address: { line1: "X-Mansion Rd", line2: "Westchester" }
    },
    {
        name: "Dr. Jessica Alba",
        email: "jessica.alba2@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD, DM",
        experience: "7 Years",
        about: "Dr. Jessica Alba specializes in therapeutic endoscopy, acid reflux management, and complete liver disease diagnostics.",
        fees: 110,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc3.png",
        address: { line1: "Green Valley Rd", line2: "Seattle" }
    },
    {
        name: "Dr. Jeffrey Miller",
        email: "jeffrey.miller2@medflow.com",
        speciality: "General physician",
        degree: "MD, PhD",
        experience: "12 Years",
        about: "Dr. Jeffrey Miller is a senior consultant focusing on complex diagnostic cases, acute care, and long-term wellness management.",
        fees: 140,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc4.png",
        address: { line1: "99th Precinct Rd", line2: "Brooklyn" }
    },
    {
        name: "Dr. Grace Hopper",
        email: "grace.hopper2@medflow.com",
        speciality: "Gynecologist",
        degree: "MD",
        experience: "6 Years",
        about: "Dr. Grace Hopper offers high-risk obstetric monitoring, menopause management, and patient-centered clinical care.",
        fees: 120,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc5.png",
        address: { line1: "South Side Ave", line2: "Chicago" }
    },
    {
        name: "Dr. Ryan Reynolds",
        email: "ryan.reynolds2@medflow.com",
        speciality: "Dermatologist",
        degree: "MD - Dermatology",
        experience: "14 Years",
        about: "Dr. Ryan Reynolds specializes in advanced skin health screenings, custom chemical peels, and non-invasive cosmetic procedures.",
        fees: 130,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc6.png",
        address: { line1: "Princeton-Plainsboro", line2: "New Jersey" }
    },
    {
        name: "Dr. Lisa Kudrow",
        email: "lisa.kudrow2@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DM",
        experience: "6 Years",
        about: "Dr. Lisa Kudrow provides warm, caring clinical diagnostics for infants and children, ensuring vaccinations are up-to-date.",
        fees: 90,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc7.png",
        address: { line1: "Scranton Avenue", line2: "Pennsylvania" }
    },
    {
        name: "Dr. Charles Xavier",
        email: "charles.xavier2@medflow.com",
        speciality: "Neurologist",
        degree: "MD, FACP",
        experience: "9 Years",
        about: "Dr. Charles Xavier utilizes modern diagnostic technology for multiple sclerosis, epilepsy, and neuromuscular disease plans.",
        fees: 110,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc8.png",
        address: { line1: "Pasadena Blvd", line2: "California" }
    },
    {
        name: "Dr. Alice Winston",
        email: "alice.winston2@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Alice Winston is dedicated to inflammatory bowel disease therapies, nutritional digestive planning, and preventative health.",
        fees: 105,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc9.png",
        address: { line1: "Greenwich Village", line2: "New York" }
    }
];

const seedDoctors = async () => {
    try {
        console.log("Connecting to database...");
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected successfully for Seeding.");

        // Clear existing doctors to avoid duplicate email errors
        console.log("Clearing existing doctors...");
        await doctorModel.deleteMany({});

        // Hash default password 'password123'
        console.log("Hashing doctor passwords...");
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        // Prep data
        const preppedDoctors = doctorsData.map(doc => ({
            ...doc,
            password: hashedPassword,
            available: true,
            date: Date.now(),
            slots_booked: {}
        }));

        console.log(`Inserting ${preppedDoctors.length} transparent PNG doctors into the database...`);
        await doctorModel.insertMany(preppedDoctors);
        console.log("Database seeding completed successfully! All 24 doctors are now using official transparent PNG images.");

        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error("Failed to seed database:", error);
        process.exit(1);
    }
};

seedDoctors();
