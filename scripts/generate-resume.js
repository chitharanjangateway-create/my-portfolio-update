import fs from 'node:fs';
import path from 'node:path';

const lines = [
  { text: 'CHITHARANJAN B', font: 'F2', size: 18, spaceAfter: 6 },
  { text: 'Senior Full Stack Developer | MERN Stack & Cloud Engineer', font: 'F1', size: 11, spaceAfter: 4 },
  { text: ' Email: chithu8682@gmail.com', font: 'F1', size: 10, spaceAfter: 2 },
  { text: 'LinkedIn: linkedin.com/in/chitharanjan-b-037a07246 | GitHub: github.com/chithu770', font: 'F1', size: 10, spaceAfter: 12 },

  { text: 'PROFESSIONAL SUMMARY', font: 'F2', size: 12, spaceAfter: 5 },
  { text: 'Results-driven Full Stack Software Engineer with nearly 3 years of experience developing', font: 'F1', size: 10, spaceAfter: 2 },
  { text: 'enterprise-grade web applications using MERN Stack, Java Spring Boot, and AWS Cloud Native', font: 'F1', size: 10, spaceAfter: 2 },
  { text: 'Architecture. Experienced in RESTful APIs, microservices, database optimization, serverless', font: 'F1', size: 10, spaceAfter: 2 },
  { text: 'architecture, JWT authentication, CI/CD pipelines, and Agile software development.', font: 'F1', size: 10, spaceAfter: 10 },

  { text: 'TECHNICAL SKILLS', font: 'F2', size: 12, spaceAfter: 5 },
  { text: 'Full Stack: MongoDB, Express.js, React.js, Node.js, Java, Spring Boot, Microservices', font: 'F1', size: 10, spaceAfter: 3 },
  { text: 'Frontend: JavaScript ES6+, React.js, Redux, HTML5, CSS3, Bootstrap, Web Vitals', font: 'F1', size: 10, spaceAfter: 3 },
  { text: 'Backend: Node.js, Express.js, REST APIs, Spring Boot, JWT Authentication, OAuth 2.0', font: 'F1', size: 10, spaceAfter: 3 },
  { text: 'Database: MongoDB, MySQL, Amazon RDS, DynamoDB, SQL, Schema Design, Query Optimization', font: 'F1', size: 10, spaceAfter: 3 },
  { text: 'Cloud & DevOps: AWS EC2, S3, Lambda, API Gateway, Route 53, CloudWatch, Docker, CI/CD, Git', font: 'F1', size: 10, spaceAfter: 3 },
  { text: 'Tools: Postman, Eclipse IDE, VS Code, Unit Testing, Agile/Scrum, SDLC', font: 'F1', size: 10, spaceAfter: 10 },

  { text: 'PROFESSIONAL EXPERIENCE', font: 'F2', size: 12, spaceAfter: 5 },
  { text: 'MERN Full Stack Developer / AWS Cloud Computing - Gateway Software Solutions (Aug 2025 - Present)', font: 'F2', size: 10, spaceAfter: 3 },
  { text: '- Engineered and deployed MERN Stack applications; improved page load & responsiveness by 35%.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Architected AWS infrastructure using EC2, S3, Lambda, API Gateway, and Route 53.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Implemented serverless microservices using Lambda and DynamoDB; optimized query throughput by 40%.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Implemented secure JWT authentication and worked in Agile teams with automated testing.', font: 'F1', size: 9.5, spaceAfter: 7 },

  { text: 'Backend Software Developer - Waste Harmonics Projects - MASDAT SOLUTION PVT LTD (May 2023 - Jul 2025)', font: 'F2', size: 10, spaceAfter: 3 },
  { text: '- Developed scalable RESTful microservices using Java, Spring Boot, and MySQL.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Built backend tracking engines for automated waste compactors with real-time data ingestion.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Optimized SQL queries and indexing, improving database execution response times by 30%.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: '- Used Postman, Eclipse IDE, and Swagger/OpenAPI; maintained 98%+ code quality standards.', font: 'F1', size: 9.5, spaceAfter: 10 },

  { text: 'FEATURED PROJECT', font: 'F2', size: 12, spaceAfter: 5 },
  { text: 'Enterprise Digital Growth Platform (React.js, Node.js, Express.js, MongoDB, Bootstrap)', font: 'F2', size: 10, spaceAfter: 2 },
  { text: 'Full-stack digital growth platform with SEO optimization, marketing analytics, client workflows,', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: 'modular React components, Express.js routing, MongoDB schemas, and lead capture forms.', font: 'F1', size: 9.5, spaceAfter: 2 },
  { text: 'GitHub: https://github.com/chithu770/React', font: 'F1', size: 9.5, spaceAfter: 10 },

  { text: 'EDUCATION', font: 'F2', size: 12, spaceAfter: 5 },
  { text: 'Bachelor of Technology (B.Tech) - Velalar College of Engineering and Technology', font: 'F1', size: 10, spaceAfter: 2 },
  { text: 'Higher Secondary Certificate (12th) - Kongu Vellalar Higher Secondary School', font: 'F1', size: 10, spaceAfter: 0 },
];

function escapePdfText(str) {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

let streamContent = 'BT\n';
let y = 755;
for (const item of lines) {
  streamContent += `/${item.font} ${item.size} Tf\n`;
  streamContent += `1 0 0 1 48 ${y} Tm\n`;
  streamContent += `(${escapePdfText(item.text)}) Tj\n`;
  y -= item.size + item.spaceAfter + 2;
}
streamContent += 'ET\n';

const objects = [
  '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
  '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
  '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
  `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}endstream\nendobj\n`,
  '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj;
}
const xrefStart = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i < offsets.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const outDir = path.resolve('public');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'resume.pdf'), pdf, 'utf8');
console.log('Generated public/resume.pdf');
