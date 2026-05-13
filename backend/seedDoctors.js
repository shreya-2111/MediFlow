import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import doctorModel from "./models/doctorModel.js";

dotenv.config();

const doctorsData = [
    {
        name: "Dr. Arjun Sharma",
        email: "arjun.sharma@medflow.com",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about: "Dr. Arjun Sharma has a commitment to delivering exceptional medical care. He focuses on preventive medicine and comprehensive health management.",
        fees: 500,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc1.png",
        address: { line1: "17th Cross, Richmond", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Priya Mehta",
        email: "priya.mehta@medflow.com",
        speciality: "Gynecologist",
        degree: "MBBS, MD",
        experience: "6 Years",
        about: "Dr. Priya Mehta provides compassionate and evidence-based clinical care for families, with expertise in lifestyle medicine.",
        fees: 700,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc2.png",
        address: { line1: "Satellite Road", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Neha Patel",
        email: "neha.patel@medflow.com",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "3 Years",
        about: "Dr. Neha Patel is dedicated to early diagnosis and personalized treatment plans for acute and chronic skin conditions.",
        fees: 600,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc3.png",
        address: { line1: "CG Road", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Rohan Desai",
        email: "rohan.desai@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DNB",
        experience: "5 Years",
        about: "Dr. Rohan Desai emphasizes patient education and preventive wellness strategies for pediatric health optimization.",
        fees: 650,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc4.png",
        address: { line1: "Navrangpura", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Kavita Joshi",
        email: "kavita.joshi@medflow.com",
        speciality: "Neurologist",
        degree: "MD - Neurology",
        experience: "4 Years",
        about: "Dr. Kavita Joshi is dedicated to early detection and modern clinical care for all neurological and cognitive disorders.",
        fees: 900,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc5.png",
        address: { line1: "Bodakdev", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Vikram Shah",
        email: "vikram.shah@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Vikram Shah is a specialized consultant prioritizing comprehensive gastrointestinal diagnosis and healthy lifestyle management.",
        fees: 1000,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc6.png",
        address: { line1: "Vastrapur", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Amit Verma",
        email: "amit.verma@medflow.com",
        speciality: "General physician",
        degree: "MBBS, MS",
        experience: "10 Years",
        about: "Dr. Amit Verma has extensive experience in family medicine, focusing on holistic health care and preventive medicine.",
        fees: 800,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc7.png",
        address: { line1: "Maninagar", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Sunita Rao",
        email: "sunita.rao@medflow.com",
        speciality: "Gynecologist",
        degree: "MD, MRCOG",
        experience: "5 Years",
        about: "Dr. Sunita Rao specializes in advanced reproductive health, maternity care, and gynecological wellness with a gentle touch.",
        fees: 750,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc8.png",
        address: { line1: "Paldi", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Anjali Singh",
        email: "anjali.singh@medflow.com",
        speciality: "Dermatologist",
        degree: "MD - Dermatology",
        experience: "6 Years",
        about: "Dr. Anjali Singh specializes in advanced aesthetic dermatology, helping patients achieve healthy and glowing skin.",
        fees: 700,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc9.png",
        address: { line1: "Thaltej", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Rahul Gupta",
        email: "rahul.gupta@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DVD",
        experience: "4 Years",
        about: "Dr. Rahul Gupta provides personalized newborn care, pediatric nutrition advice, and developmental growth screenings.",
        fees: 600,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc10.png",
        address: { line1: "Gota", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Meera Nair",
        email: "meera.nair@medflow.com",
        speciality: "Neurologist",
        degree: "MD, FAAD",
        experience: "9 Years",
        about: "Dr. Meera Nair is an expert in neuro-rehabilitation, sleep disorders, and customized migraine treatment therapies.",
        fees: 1200,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc11.png",
        address: { line1: "Prahlad Nagar", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Pooja Iyer",
        email: "pooja.iyer@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "5 Years",
        about: "Dr. Pooja Iyer is passionate about gastrointestinal nutrition, digestive therapies, and preventative diagnostics.",
        fees: 950,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc12.png",
        address: { line1: "Chandkheda", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Divya Kulkarni",
        email: "divya.kulkarni@medflow.com",
        speciality: "General physician",
        degree: "MD - Pediatrics",
        experience: "7 Years",
        about: "Dr. Divya Kulkarni offers comprehensive family medicine with a focus on healthy habits, preventive physicals, and nutrition.",
        fees: 700,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc13.png",
        address: { line1: "Sabarmati", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Rekha Pillai",
        email: "rekha.pillai@medflow.com",
        speciality: "Gynecologist",
        degree: "MBBS, DCH",
        experience: "5 Years",
        about: "Dr. Rekha Pillai offers experienced and personalized obstetric support, prioritizing patient trust and maternal well-being.",
        fees: 650,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc14.png",
        address: { line1: "Bopal", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Sanjay Trivedi",
        email: "sanjay.trivedi@medflow.com",
        speciality: "Dermatologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Sanjay Trivedi specializes in complex acne treatments, pediatric dermatology, and clinical skin rejuvenation plans.",
        fees: 800,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc15.png",
        address: { line1: "Motera", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Ananya Bose",
        email: "ananya.bose@medflow.com",
        speciality: "Pediatricians",
        degree: "MD, FAAP",
        experience: "11 Years",
        about: "Dr. Ananya Bose has extensive experience in managing childhood allergies, asthma, and adolescent growth milestones.",
        fees: 1100,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc1.png",
        address: { line1: "Naranpura", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Suresh Menon",
        email: "suresh.menon@medflow.com",
        speciality: "Neurologist",
        degree: "MD - Neurology, PhD",
        experience: "15 Years",
        about: "Dr. Suresh Menon is a renowned neurologist focusing on cognitive health, neurodegenerative disorders, and customized stroke recovery plans.",
        fees: 1800,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc2.png",
        address: { line1: "Satellite", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Nisha Agarwal",
        email: "nisha.agarwal@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD, DM",
        experience: "7 Years",
        about: "Dr. Nisha Agarwal specializes in therapeutic endoscopy, acid reflux management, and complete liver disease diagnostics.",
        fees: 1100,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc3.png",
        address: { line1: "Ambawadi", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Rajesh Kumar",
        email: "rajesh.kumar@medflow.com",
        speciality: "General physician",
        degree: "MD, PhD",
        experience: "12 Years",
        about: "Dr. Rajesh Kumar is a senior consultant focusing on complex diagnostic cases, acute care, and long-term wellness management.",
        fees: 1500,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc4.png",
        address: { line1: "Ellisbridge", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Smita Jain",
        email: "smita.jain@medflow.com",
        speciality: "Gynecologist",
        degree: "MD",
        experience: "6 Years",
        about: "Dr. Smita Jain offers high-risk obstetric monitoring, menopause management, and patient-centered clinical care.",
        fees: 1200,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc5.png",
        address: { line1: "Vasna", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Kiran Reddy",
        email: "kiran.reddy@medflow.com",
        speciality: "Dermatologist",
        degree: "MD - Dermatology",
        experience: "14 Years",
        about: "Dr. Kiran Reddy specializes in advanced skin health screenings, custom chemical peels, and non-invasive cosmetic procedures.",
        fees: 1400,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc6.png",
        address: { line1: "Jodhpur", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Deepa Mishra",
        email: "deepa.mishra@medflow.com",
        speciality: "Pediatricians",
        degree: "MBBS, DM",
        experience: "6 Years",
        about: "Dr. Deepa Mishra provides warm, caring clinical diagnostics for infants and children, ensuring vaccinations are up-to-date.",
        fees: 900,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc7.png",
        address: { line1: "Nikol", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Harish Pandey",
        email: "harish.pandey@medflow.com",
        speciality: "Neurologist",
        degree: "MD, FACP",
        experience: "9 Years",
        about: "Dr. Harish Pandey utilizes modern diagnostic technology for multiple sclerosis, epilepsy, and neuromuscular disease plans.",
        fees: 1100,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc8.png",
        address: { line1: "Vastral", line2: "Ahmedabad, Gujarat" }
    },
    {
        name: "Dr. Geeta Bhatt",
        email: "geeta.bhatt@medflow.com",
        speciality: "Gastroenterologist",
        degree: "MD",
        experience: "8 Years",
        about: "Dr. Geeta Bhatt is dedicated to inflammatory bowel disease therapies, nutritional digestive planning, and preventative health.",
        fees: 1050,
        image: "https://raw.githubusercontent.com/elyse502/prescripto/main/clientside/src/assets/doc9.png",
        address: { line1: "Naroda", line2: "Ahmedabad, Gujarat" }
    }
];

const seedDoctors = async () => {
    try {
        console.log("Connecting to database...");
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected successfully for Seeding.");

        console.log("Clearing existing doctors...");
        await doctorModel.deleteMany({});

        console.log("Hashing doctor passwords...");
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        const preppedDoctors = doctorsData.map(doc => ({
            ...doc,
            password: hashedPassword,
            available: true,
            date: Date.now(),
            slots_booked: {}
        }));

        console.log(`Inserting ${preppedDoctors.length} doctors into the database...`);
        await doctorModel.insertMany(preppedDoctors);
        console.log("Database seeding completed successfully!");

        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error("Failed to seed database:", error);
        process.exit(1);
    }
};

seedDoctors();
