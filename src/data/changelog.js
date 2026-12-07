// Release notes, newest first. The first entry is the version shown in the footer, so keep package.json in step with it.
// History before v1.0.0 is rebuilt from the gh-pages deploys, which all carry the message "Updates".
// Each line is [English, Thai].
export const CHANGELOG = [
  {
    version: '1.1.0', date: '2026-12-06',
    course: 'int161', added: { classes: 4 },
    headline: ['INT161 Classes 12 to 15, Prisma, JWT login, validation and filtering', 'INT161 คลาส 12 ถึง 15 Prisma, JWT login, validation และ filtering'],
    summary: ['Four new INT161 classes. Class 12 covers Prisma: what an ORM is, the schema and data model, generating the client, CRUD without a repository, the BigInt JSON error, and db pull. Class 13 covers JWT login: the token structure, the token lifecycle, the authenticate and authorize middleware, and role checks. Class 14 covers input validation with Zod: why Prisma alone is not enough, schemas, coerce and refine, the validate middleware, and the status codes of an error contract. Class 15 covers filtering and pagination: where and its operators, AND, OR and NOT, building where from the query string, skip and take, include, select and orderBy, and the exam notes.', 'INT161 สี่คลาสใหม่ คลาส 12 เรื่อง Prisma: ORM คืออะไร, schema และ data model, การ generate client, CRUD โดยไม่มี repository, error BigInt ใน JSON และ db pull คลาส 13 เรื่อง JWT login: โครงสร้าง token, วงจรชีวิตของ token, middleware authenticate และ authorize และการตรวจ role คลาส 14 เรื่อง input validation ด้วย Zod: ทำไมแค่ Prisma ไม่พอ, schema, coerce และ refine, middleware validate และ status code ของ error contract คลาส 15 เรื่อง filtering และ pagination: where และ operator, AND, OR และ NOT, สร้าง where จาก query string, skip และ take, include, select และ orderBy และโน้ตสอบ'],
    shot: { alt: ['The Class 12 query translator with findUnique selected: the Class 4 repository code next to the one-line Prisma call.', 'ตัวแปลง query ในคลาส 12 เมื่อเลือก findUnique: โค้ด repository จากคลาส 4 เทียบกับ Prisma บรรทัดเดียว'], caption: ['The query translator on Class 12.', 'ตัวแปลง query ในคลาส 12'] },
    features: [
      ['INT161 Class 12, Prisma ORM: ORM and the layered system, the three Prisma parts, configuration, the data model, generating the client, CRUD, the BigInt error and db pull, with a query translator, a schema line inspector, a BigInt toggle and a db pull renamer.', 'INT161 คลาส 12 Prisma ORM: ORM กับ layered system, สามส่วนของ Prisma, การตั้งค่า, data model, การ generate client, CRUD, error BigInt และ db pull พร้อมตัวแปลง query ตัวอธิบายบรรทัดของ schema ตัวสลับ BigInt และตัวเปลี่ยนชื่อหลัง db pull'],
      ['INT161 Class 13, JWT Authentication: why a login server, the login flow, JWT structure and claims, the token lifecycle, the authenticate middleware, testing with Postman, and authorize with roles, with a JWT decoder, a request gate, a token timeline and a role matrix.', 'INT161 คลาส 13 JWT Authentication: ทำไมต้องมี login server, ลำดับการ login, โครงสร้างและ claim ของ JWT, วงจรชีวิตของ token, middleware authenticate, การทดสอบด้วย Postman และ authorize ตาม role พร้อมตัวถอด JWT ตัวจำลองด่านตรวจ request ไทม์ไลน์ของ token และตารางสิทธิ์ตาม role'],
      ['INT161 Class 14, Input Validation: why Prisma alone is not enough, where validation runs, Zod schemas, coerce and refine, the validate middleware and the status codes of an error contract, with a name playground, an object against strictObject demo, a query lab and an error picker.', 'INT161 คลาส 14 Input Validation: ทำไมแค่ Prisma ไม่พอ, validation ทำงานตรงไหน, schema ของ Zod, coerce และ refine, middleware validate และ status code ของ error contract พร้อมตัวลองพิมพ์ name, ตัวเทียบ object กับ strictObject, ห้องลอง query และตัวเลือก error'],
      ['INT161 Class 15, Filtering and Pagination: the CRUD recap, where and its operators, AND, OR and NOT, building where from the validated query string, offset pagination, include, select and orderBy, and the exam notes, with a where builder, a page calculator, a brand filter lab and a response shape toggle.', 'INT161 คลาส 15 Filtering and Pagination: สรุป CRUD, where และ operator, AND, OR และ NOT, สร้าง where จาก query string ที่ตรวจแล้ว, offset pagination, include, select และ orderBy และโน้ตสอบ พร้อมตัวสร้าง where, ตัวคำนวณหน้า, ห้องลอง filter ของ brand และตัวสลับรูปแบบ response'],
      ['A Module III Lab Exam page for INT161: the announced exam topics, what you get in the room, the steps, the starter project with its traps, a 2 hour checklist and common breakages. The two earlier lab exam pages are now called Module II.', 'หน้า Module III Lab Exam ของ INT161: หัวข้อสอบตามประกาศ สิ่งที่ได้ในห้องสอบ ขั้นตอน starter project พร้อมกับดัก checklist 2 ชั่วโมง และปัญหาที่เจอบ่อย ส่วนสองหน้าสอบปฏิบัติก่อนหน้าเปลี่ยนชื่อเป็น Module II'],
    ],
  },
  {
    version: '1.0.0', date: '2026-12-03',
    course: 'int182', added: { classes: 8 },
    headline: ['Eight new classes, and ready for the exam', 'แปดคลาสใหม่ และพร้อมสำหรับสอบ'],
    summary: ['INT182 Classes 6 to 13, from classification metrics through AI, search, machine learning, neural networks, AI trends and ethics, and data visualization, plus a cheat sheet that prints on one A4 sheet and a cleaner design across every course.', 'INT182 คลาส 6 ถึง 13 ตั้งแต่ตัวชี้วัด classification ไปจนถึง AI การค้นหา machine learning, neural network, เทรนด์กับจริยธรรมของ AI และ data visualization พร้อมหน้าสรุปที่พิมพ์ลง A4 หนึ่งแผ่น และดีไซน์ที่สะอาดขึ้นทุกวิชา'],
    shot: { alt: ['The Class 9 maze stepper after A* has run: explored cells tinted, the path found in 13 steps.', 'ตัวไล่เขาวงกตในคลาส 9 หลัง A* รันจบ: ช่องที่สำรวจมีสีอ่อน และเส้นทางที่เจอยาว 13 ก้าว'], caption: ['The maze stepper on Class 9, A* finished.', 'ตัวไล่เขาวงกตในคลาส 9 เมื่อ A* รันจบ'] },
    features: [
      ['INT182 Class 6, Classification and Metrics, and Class 7, More on Classification Metrics, with interactive examples.', 'INT182 คลาส 6 Classification and Metrics และคลาส 7 More on Classification Metrics พร้อมตัวอย่างที่ลองเล่นได้'],
      ['INT182 Class 8, Intro to AI: rational agents and PEAS, environment types, agent types, a short history of AI, and where ML, deep learning and LLMs sit.', 'INT182 คลาส 8 บทนำ AI: rational agent และ PEAS, ประเภทของ environment, ประเภทของ agent, ประวัติ AI สั้นๆ และตำแหน่งของ ML, deep learning และ LLM'],
      ['INT182 Class 9, Search: search problems, the frontier, depth-first and breadth-first search, greedy best-first and A*, minimax and alpha-beta pruning, with a 15-puzzle and step-through widgets.', 'INT182 คลาส 9 Search: ปัญหา search, frontier, depth-first และ breadth-first, greedy best-first และ A*, minimax และ alpha-beta pruning พร้อม 15-puzzle และตัวอย่างที่ไล่ทีละก้าวได้'],
      ['INT182 Class 10, Intro to Machine Learning: Mitchell\'s definition, supervised, unsupervised and reinforcement learning, data quality, ML against data science, and what ML can and cannot do.', 'INT182 คลาส 10 Intro to Machine Learning: นิยามของ Mitchell, supervised, unsupervised และ reinforcement learning, คุณภาพข้อมูล, ML เทียบกับ data science และสิ่งที่ ML ทำได้และไม่ได้'],
      ['k-NN in depth with a decision map you can change k on, a scaling demo with Andrew Ng\'s house table, and a demo of the curse of dimensionality.', 'k-NN แบบเจาะลึก พร้อมแผนที่การตัดสินที่ปรับ k ได้ ตัวอย่างการปรับสเกลด้วยตารางบ้านของ Andrew Ng และตัวอย่างของ curse of dimensionality'],
      ['INT182 Class 11, Neural Networks: the perceptron, activation functions, multi-layer networks and backpropagation, gradient descent, the main network types and how to read training curves, with four interactive demos.', 'INT182 คลาส 11 Neural Networks: perceptron, activation function, เครือข่ายหลายชั้นและ backpropagation, gradient descent ประเภทหลักของเครือข่าย และการอ่าน training curve พร้อมตัวอย่างให้ลองเล่นสี่ชิ้น'],
      ['INT182 Class 12, AI Trends and AI Ethics: TensorFlow Playground runs, the AI Index, the road to agentic AI, real AI incidents, ethics principles, bias and responsible AI, with a step-through of the 2018 Uber crash, a bias explorer and a case lens.', 'INT182 คลาส 12 AI Trends and AI Ethics: การรันใน TensorFlow Playground, AI Index, เส้นทางสู่ agentic AI, เหตุการณ์ AI จริง, หลักจริยธรรม, bias และ responsible AI พร้อมตัวไล่เหตุการณ์รถ Uber ชนปี 2018, ตัวสำรวจ bias และตัวดูกรณีศึกษา'],
      ['INT182 Class 13, Data Visualization: infographics and dashboards, context and granularity, visual cues and their ranking, honest axes and log scales, Pareto charts, Sankey and ribbon charts, and a chart gallery, with a drill-down, a cue comparison, a truncated axis demo and a Pareto builder.', 'INT182 คลาส 13 Data Visualization: infographic และ dashboard, บริบทและ granularity, visual cue และอันดับ, แกนที่ซื่อตรงและสเกล log, Pareto chart, Sankey และ ribbon chart และแกลเลอรี chart พร้อมตัวเจาะข้อมูล ตัวเทียบ cue ตัวอย่างแกนที่ถูกตัด และตัวสร้าง Pareto'],
      ['A printable INT182 exam cheat sheet that fits one A4 sheet, both sides, with the tables from Classes 6 to 13.', 'หน้าสรุปสำหรับสอบ INT182 ที่พิมพ์ลง A4 หนึ่งแผ่น สองหน้า พร้อมตารางจากคลาส 6 ถึง 13'],
      ['Previous and next links at the bottom of every class page.', 'ลิงก์ไปหน้าก่อนหน้าและถัดไปที่ท้ายทุกหน้า'],
      ['The site version in the footer, and this changelog.', 'เลขเวอร์ชันของเว็บที่ footer และหน้า changelog นี้'],
    ],
    improvements: [
      ['Class pages open straight on the title. The section list lives in the sidebar only.', 'หน้าคลาสเปิดมาที่ชื่อหน้าเลย รายการหัวข้ออยู่ที่ sidebar ที่เดียว'],
      ['Section headings are larger, with a rule between sections.', 'หัวข้อใหญ่ขึ้น และมีเส้นคั่นระหว่างหัวข้อ'],
      ['Tips and warnings are plain tinted boxes.', 'กล่องคำแนะนำและคำเตือนเป็นกล่องสีอ่อนแบบเรียบ'],
      ['The home page lists the courses in code order, with their class counts.', 'หน้าแรกเรียงวิชาตามรหัส พร้อมจำนวนคลาส'],
      ['The opening animation of the home page reveals the title and the course rows.', 'หน้าแรกมีแอนิเมชันเปิดตอนแสดงชื่อและรายการวิชา'],
      ['Older pages lost their emoji and filler wording.', 'หน้าเก่าไม่มีอีโมจิและคำฟุ่มเฟือยแล้ว'],
    ],
    fixes: [
      ['The browser tab showed the same INT134 title on every page. It now shows the course and page.', 'แท็บเบราว์เซอร์แสดงชื่อ INT134 เหมือนกันทุกหน้า ตอนนี้แสดงวิชาและชื่อหน้า'],
      ['Pages jumped when the opening animation finished.', 'หน้าเว็บกระตุกตอนแอนิเมชันเปิดจบ'],
    ],
    other: [
      ['Sidebar entries for every course now come from one list.', 'รายการใน sidebar ของทุกวิชามาจากรายการเดียวกัน'],
    ],
  },
  {
    version: '0.6.0', date: '2026-10-22',
    course: 'int161', added: { classes: 9 },
    headline: ['A backend course, all nine classes, and an exam rehearsal', 'วิชา backend ครบทั้งเก้าคลาส และซ้อมสอบ'],
    summary: ['INT161 covers HTTP, REST, MySQL, Express, error handling and pagination. It ends with a walkthrough of the exam project, a mock exam in the lecturer\'s style, and a PDF of every page.', 'INT161 สอน HTTP, REST, MySQL, Express, การจัดการ error และ pagination แล้วปิดด้วยการพาทำโปรเจกต์สอบ ข้อสอบจำลองตามแบบอาจารย์ และ PDF ของทุกหน้า'],
    shot: { alt: ['The INT161 exam walkthrough page, as it looked then.', 'หน้าพาทำโปรเจกต์สอบ INT161 ตามที่เป็นในตอนนั้น'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['INT161 Basic Backend Development, classes 1 to 9.', 'INT161 Basic Backend Development คลาส 1 ถึง 9'],
      ['The INT161 exam project walkthrough.', 'พาทำโปรเจกต์สอบ INT161'],
      ['The INT161 mock exam simulation.', 'ซ้อมสอบ INT161 ตามที่อาจารย์ทำ'],
      ['Every INT161 page can be downloaded as a PDF in English and Thai.', 'ดาวน์โหลดทุกหน้าของ INT161 เป็น PDF ได้ทั้งภาษาอังกฤษและไทย'],
    ],
    improvements: [
      ['Glossary tooltips slide sideways to stay on screen.', 'tooltip ของคำศัพท์เลื่อนไปด้านข้างเพื่อไม่ให้หลุดจอ'],
    ],
  },
  {
    version: '0.5.0', date: '2026-10-18',
    course: 'int191', added: { classes: 5 },
    headline: ['Database design from ER to normal forms', 'ออกแบบ database ตั้งแต่ ER ถึง normal form'],
    summary: ['INT191 covers logical design, enhanced ER diagrams, normalization and common design mistakes in five classes.', 'INT191 สอน logical design, enhanced ER diagram, normalization และข้อผิดพลาดการออกแบบที่พบบ่อย ในห้าคลาส'],
    shot: { alt: ['INT191 Class 6, Logical Database Design, as it looked then.', 'INT191 คลาส 6 Logical Database Design ตามที่เป็นในตอนนั้น'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['INT191 Relational Database Concepts and Design, classes 6 to 10.', 'INT191 Relational Database Concepts and Design คลาส 6 ถึง 10'],
    ],
  },
  {
    version: '0.4.0', date: '2026-10-17',
    course: 'int144', added: { classes: 5 },
    headline: ['Agile and Scrum', 'Agile และ Scrum'],
    summary: ['INT144 walks through Agile, Scrum events and roles, the product backlog, sprints and team values.', 'INT144 พาเรียน Agile, event และบทบาทใน Scrum, product backlog, sprint และคุณค่าของทีม'],
    shot: { alt: ['INT144 Class 1, Agile and Scrum concepts, as it looked then.', 'INT144 คลาส 1 แนวคิด Agile และ Scrum ตามที่เป็นในตอนนั้น'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['INT144 Agile Software Development, classes 1 to 5.', 'INT144 Agile Software Development คลาส 1 ถึง 5'],
    ],
  },
  {
    version: '0.3.0', date: '2026-09-06',
    course: 'int182', added: { classes: 5 },
    headline: ['Data science joins in', 'Data science มาร่วมด้วย'],
    summary: ['INT182 starts with five classes on data science, INT134 gets its practice sets, and the home page lists the courses.', 'INT182 เริ่มด้วยห้าคลาสเรื่อง data science INT134 มีแบบฝึกหัด และหน้าแรกแสดงรายการวิชา'],
    shot: { alt: ['The first home page: two course cards and a locked one.', 'หน้าแรกแบบแรก: การ์ดวิชาสองใบและใบที่ล็อกอยู่'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['A home page that lists the courses.', 'หน้าแรกที่แสดงรายการวิชา'],
      ['INT182 Data Science and AI, classes 1 to 5, with interactive examples and a quiz for each class.', 'INT182 Data Science and AI คลาส 1 ถึง 5 พร้อมตัวอย่างที่ลองเล่นได้และแบบทดสอบทุกคลาส'],
      ['INT134 practice sets 1 to 4.', 'แบบฝึกหัด INT134 ชุดที่ 1 ถึง 4'],
    ],
  },
  {
    version: '0.2.0', date: '2026-09-05',
    course: 'int134', added: { classes: 1 },
    headline: ['Reverse proxy and CORS', 'Reverse proxy และ CORS'],
    summary: ['INT134 gets its fifth class.', 'INT134 มีคลาสที่ห้าแล้ว'],
    shot: { alt: ['INT134 Class 5, reverse proxy and CORS, as it looked then.', 'INT134 คลาส 5 reverse proxy และ CORS ตามที่เป็นในตอนนั้น'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['INT134 Class 5, reverse proxy and CORS.', 'INT134 คลาส 5 reverse proxy และ CORS'],
    ],
  },
  {
    version: '0.1.0', date: '2026-09-04',
    course: 'int134', added: { classes: 4 },
    headline: ['OrLor goes online', 'OrLor เปิดตัว'],
    summary: ['Four INT134 classes with terminal simulators, quizzes, and Thai and English on every page.', 'INT134 สี่คลาส พร้อม terminal จำลอง แบบทดสอบ และภาษาไทยกับอังกฤษทุกหน้า'],
    shot: { alt: ['INT134 Class 1, packages and services, as it looked on day one.', 'INT134 คลาส 1 package และ service ตามที่เป็นในวันแรก'], caption: ['How it looked at the time.', 'หน้าตาในตอนนั้น'] },
    features: [
      ['The site goes online at hxpehophopv2.github.io/orlor, and links to any page work directly.', 'เว็บเปิดใช้งานที่ hxpehophopv2.github.io/orlor และเปิดลิงก์ของหน้าไหนก็ได้โดยตรง'],
      ['INT134 System Deployment, classes 1 to 4: packages and services, processes and signals, static web deploy, and backend with a database.', 'INT134 System Deployment คลาส 1 ถึง 4: package และ service, process และ signal, deploy เว็บแบบ static และ backend กับ database'],
      ['Terminal simulators and step-by-step server diagrams.', 'terminal จำลองและแผนภาพ server ทีละขั้น'],
      ['A quiz for each class.', 'แบบทดสอบทุกคลาส'],
      ['English and Thai on every page.', 'มีทั้งภาษาอังกฤษและไทยทุกหน้า'],
      ['The sidebar highlights the section you are reading.', 'sidebar ไฮไลต์หัวข้อที่กำลังอ่าน'],
      ['A scroll progress counter and a back-to-top button.', 'ตัวเลขความคืบหน้าการเลื่อนและปุ่มกลับขึ้นด้านบน'],
      ['The Tux boot screen.', 'หน้าจอเปิดตัวรูป Tux'],
    ],
  },
];

// Oldest first, with the running totals the growth chart and the intro sentence use.
export function growth(releases = CHANGELOG) {
  let classes = 0;
  const courses = new Set();
  return [...releases].reverse().map((r) => {
    classes += r.added.classes;
    if (r.course !== 'site') courses.add(r.course);
    return { version: r.version, date: r.date, course: r.course, classes, courses: courses.size };
  });
}
