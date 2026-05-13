import fs from 'fs';

const doctors = [
    { no: 1, name: "Dr. Richard James", speciality: "General physician", email: "richard.james@medflow.com" },
    { no: 2, name: "Dr. Emily Larson", speciality: "Gynecologist", email: "emily.larson@medflow.com" },
    { no: 3, name: "Dr. Sarah Patel", speciality: "Dermatologist", email: "sarah.patel@medflow.com" },
    { no: 4, name: "Dr. Christopher Lee", speciality: "Pediatricians", email: "christopher.lee@medflow.com" },
    { no: 5, name: "Dr. Jennifer Garcia", speciality: "Neurologist", email: "jennifer.garcia@medflow.com" },
    { no: 6, name: "Dr. Andrew Williams", speciality: "Gastroenterologist", email: "andrew.williams@medflow.com" },
    { no: 7, name: "Dr. Christopher Davis", speciality: "General physician", email: "christopher.davis@medflow.com" },
    { no: 8, name: "Dr. Timothy White", speciality: "Gynecologist", email: "timothy.white@medflow.com" },
    { no: 9, name: "Dr. Ava Mitchell", speciality: "Dermatologist", email: "ava.mitchell@medflow.com" },
    { no: 10, name: "Dr. Jeffrey King", speciality: "Pediatricians", email: "jeffrey.king@medflow.com" },
    { no: 11, name: "Dr. Helen Min", speciality: "Neurologist", email: "helen.min@medflow.com" },
    { no: 12, name: "Dr. Sophia Patel", speciality: "Gastroenterologist", email: "sophia.patel2@medflow.com" },
    { no: 13, name: "Dr. Chloe Anderson", speciality: "General physician", email: "chloe.anderson2@medflow.com" },
    { no: 14, name: "Dr. Deborah Vance", speciality: "Gynecologist", email: "deborah.vance2@medflow.com" },
    { no: 15, name: "Dr. Andrew Wong", speciality: "Dermatologist", email: "andrew.wong2@medflow.com" },
    { no: 16, name: "Dr. Natalie Port", speciality: "Pediatricians", email: "natalie.port2@medflow.com" },
    { no: 17, name: "Dr. Marcus Vance", speciality: "Neurologist", email: "marcus.vance2@medflow.com" },
    { no: 18, name: "Dr. Jessica Alba", speciality: "Gastroenterologist", email: "jessica.alba2@medflow.com" },
    { no: 19, name: "Dr. Jeffrey Miller", speciality: "General physician", email: "jeffrey.miller2@medflow.com" },
    { no: 20, name: "Dr. Grace Hopper", speciality: "Gynecologist", email: "grace.hopper2@medflow.com" },
    { no: 21, name: "Dr. Ryan Reynolds", speciality: "Dermatologist", email: "ryan.reynolds2@medflow.com" },
    { no: 22, name: "Dr. Lisa Kudrow", speciality: "Pediatricians", email: "lisa.kudrow2@medflow.com" },
    { no: 23, name: "Dr. Charles Xavier", speciality: "Neurologist", email: "charles.xavier2@medflow.com" },
    { no: 24, name: "Dr. Alice Winston", speciality: "Gastroenterologist", email: "alice.winston2@medflow.com" }
];

const xlsContent = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <style>
        table {
            border-collapse: collapse;
            font-family: Arial, sans-serif;
            width: 100%;
        }
        th {
            background-color: #5F6FFF;
            color: #ffffff;
            font-weight: bold;
            border: 1px solid #cccccc;
            padding: 8px 12px;
            text-align: left;
        }
        td {
            border: 1px solid #cccccc;
            padding: 8px 12px;
            color: #333333;
        }
        tr:nth-child(even) {
            background-color: #f9f9f9;
        }
    </style>
</head>
<body>
    <h2>MediFlow Doctor Credentials Sheet</h2>
    <table>
        <thead>
            <tr>
                <th>No.</th>
                <th>Doctor Name</th>
                <th>Speciality</th>
                <th>Email Address</th>
                <th>Password</th>
            </tr>
        </thead>
        <tbody>
            ${doctors.map(doc => `
                <tr>
                    <td>${doc.no}</td>
                    <td><b>${doc.name}</b></td>
                    <td>${doc.speciality}</td>
                    <td>${doc.email}</td>
                    <td>password123</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
</body>
</html>
`;

fs.writeFileSync('doctors_credentials.xls', xlsContent.trim(), 'utf-8');
console.log('Successfully generated beautifully formatted doctors_credentials.xls Excel file!');
