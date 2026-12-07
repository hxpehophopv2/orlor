// Class titles and section outlines for INT161, taken from each class slide's own headings and the lecturer transcripts.
// Classes 10 and 11 have no source material yet, so the list jumps from 9 to 12, 13, 14 and 15.
// Class 6 is a template and CRUD practice class; its transcript only opens the error topic that class 7 (slide 06) teaches.
export const INT161 = {
  1: { title: 'Introduction',
    lede: ['How the web talks: HTTP requests and responses, SPA and JSON, and why we write the backend in Node.js.', 'เว็บคุยกันอย่างไร: HTTP request และ response, SPA กับ JSON และทำไมเราเขียน backend ด้วย Node.js'],
    sections: [
      ['course', 'Course and Exam'], ['web', 'Web Application and HTTP'], ['spa', 'MPA, SPA and JSON'], ['rest-soap', 'REST and SOAP'],
      ['nodejs', 'What is Node.js'], ['first-server', 'Your First Server'] ] },
  2: { title: 'HTTP Basics',
    lede: ['Node event loop, the http module, and reading the method, URL, query and path from a request.', 'Node event loop, http module และการอ่าน method, URL, query และ path จาก request'],
    sections: [
      ['event-loop', 'Node.js Architecture'], ['modules', 'Core Modules, CJS and ESM'], ['http-module', 'The http Module'], ['methods', 'HTTP Methods'],
      ['url', 'Query and Path Parameters'], ['exercise', 'Exercise: Multiplication Table'] ] },
  3: { title: 'RESTful API',
    lede: ['The REST constraints, naming resources with URIs, and splitting code into layers without a framework.', 'REST constraints, การตั้งชื่อ resource ด้วย URI และการแบ่ง code เป็น layer โดยไม่ใช้ framework'],
    sections: [
      ['rest', 'What is REST'], ['constraints', 'Principles and Constraints'], ['uniform', 'Uniform Interface'], ['naming', 'URI Naming'],
      ['layers', 'Layered System'], ['pure-node', 'Layers in Pure Node.js'] ] },
  4: { title: 'Database Connection',
    lede: ['Connect Node.js to MySQL with a pool, stop SQL injection with placeholders, and write the CRUD repository.', 'เชื่อม Node.js กับ MySQL ด้วย pool ป้องกัน SQL injection ด้วย placeholder และเขียน repository CRUD'],
    sections: [
      ['setup', 'Database Setup'], ['mysql2', 'mysql2 and the Pool'], ['prepared', 'Prepared Statements'], ['repository', 'The Repository'],
      ['body', 'Reading the Body and Writing the Response'], ['crud', 'CRUD over HTTP'] ] },
  5: { title: 'Express Framework',
    lede: ['Express replaces the manual HTTP code: routing, middleware, and the Controller, Service and Repository layers.', 'Express แทน HTTP code ที่เขียนเอง: routing, middleware และ layer Controller, Service, Repository'],
    sections: [
      ['why', 'Raw http vs Express'], ['request', 'Reading the Request'], ['response', 'Handling Responses'], ['layers', 'Controller, Service, Repository'],
      ['router', 'Routing'], ['middleware', 'Middleware'], ['template', 'Project Template'] ] },
  6: { title: 'Template and CRUD Practice',
    lede: ['Save the project as a template, copy the three layers for a new resource, test them one at a time, and read your first errors.', 'บันทึกโปรเจกต์เป็น template, copy ทั้งสาม layer ไปทำ resource ใหม่, ทดสอบทีละ layer และอ่าน error ครั้งแรก'],
    sections: [
      ['template', 'Project Template'], ['layers', 'A New Resource in Three Layers'], ['testing', 'Test One Layer at a Time'], ['errors', 'Reading Your First Errors'], ['lab', 'Lab: Actor CRUD'] ] },
  7: { title: 'Error Handling',
    lede: ['Why an unhandled error kills the server, how try and catch work, custom errors, and one Express middleware that answers with the right status code.', 'ทำไม error ที่ไม่จัดการทำให้ server ตาย try กับ catch ทำงานอย่างไร custom error และ Express middleware ตัวเดียวที่ตอบ status code ที่ถูกต้อง'],
    sections: [
      ['exception', 'What is an Exception'], ['types', 'Error Types'], ['propagation', 'Error Propagation'], ['try-catch', 'try and catch'],
      ['custom', 'Custom Errors'], ['handler', 'Error-handling Middleware'], ['status', 'Status Codes'], ['lab', 'Assignment'] ] },
  8: { title: 'Pagination and DTO',
    lede: ['Return big lists a page at a time with page, limit and offset, and shape responses with a DTO.', 'ส่งรายการขนาดใหญ่ทีละหน้าด้วย page, limit และ offset และกำหนดรูปแบบ response ด้วย DTO'],
    sections: [
      ['why', 'Why Pagination'], ['params', 'page, limit, offset'], ['sql', 'LIMIT, OFFSET and COUNT'], ['response', 'Response Structure'],
      ['dto', 'Data Transfer Object'], ['mapper', 'Mapper and apiResponse'] ] },
  9: { title: 'Mock Exam',
    lede: ['A practice run of the practical exam: the endpoints to build, how it is scored, and how to self-test offline.', 'ซ้อมสอบปฏิบัติ: endpoint ที่ต้องทำ วิธีให้คะแนน และการทดสอบเองแบบ offline'],
    sections: [
      ['format', 'Exam Format'], ['setup', 'Setup'], ['endpoints', 'Endpoints and Scoring'], ['self-test', 'Self-Testing'], ['submit', 'Submission'] ] },
  12: { title: 'Prisma ORM',
    lede: ['Prisma writes the repository for you: a schema describes the tables, generate builds a client, and the service calls it for CRUD.', 'Prisma เขียน repository ให้: schema อธิบายตาราง generate สร้าง client และ service เรียกใช้ทำ CRUD'],
    sections: [
      ['orm', 'What is an ORM'], ['parts', 'Prisma Parts'], ['config', 'Configuration'], ['model', 'The Data Model'],
      ['client', 'Generate and Connect'], ['crud', 'CRUD with Prisma Client'], ['testing', 'Testing and BigInt'], ['db-pull', 'Introspection with db pull'] ] },
  13: { title: 'JWT Authentication',
    lede: ['Let an auth server handle the login, then verify its JWT in Express and allow routes by role.', 'ให้ auth server จัดการ login แล้ว verify JWT ของมันใน Express และอนุญาต route ตาม role'],
    sections: [
      ['why', 'Why Authentication'], ['flow', 'The Login Flow'], ['jwt', 'JWT Structure'], ['claims', 'Claims'],
      ['lifecycle', 'Token Lifecycle'], ['authenticate', 'The authenticate Middleware'], ['postman', 'Testing with Postman'], ['authorize', 'Authorization and Roles'] ] },
  14: { title: 'Input Validation',
    lede: ['Check the body, query and params with Zod in one middleware, so bad data stops with a clear error before the controller or Prisma.', 'ตรวจ body, query และ params ด้วย Zod ใน middleware ตัวเดียว ข้อมูลที่ผิดจะหยุดพร้อม error ที่ชัดเจนก่อนถึง controller หรือ Prisma'],
    sections: [
      ['what', 'What Input Validation Is'], ['prisma', 'Why Prisma Is Not Enough'], ['pipeline', 'Where Validation Runs'], ['libraries', 'Validator Libraries'],
      ['zod', 'Zod Basics'], ['objects', 'Object Schemas'], ['coerce', 'coerce and refine'], ['middleware', 'The validate Middleware'], ['errors', 'Error Contract'] ] },
  15: { title: 'Filtering and Pagination',
    lede: ['Filter with where, page with skip and take, and shape the response with include, select and orderBy, all driven by the validated query string.', 'กรองด้วย where แบ่งหน้าด้วย skip และ take และจัดรูป response ด้วย include, select และ orderBy โดยทั้งหมดมาจาก query string ที่ผ่านการตรวจแล้ว'],
    sections: [
      ['crud', 'Prisma CRUD Recap'], ['where', 'Filtering with where'], ['combining', 'AND, OR and NOT'], ['query', 'Filters Come From the Query String'],
      ['pagination', 'Offset Pagination'], ['relations', 'include, select and orderBy'], ['exam', 'Before the Exam'] ] },
};
// Not a class: the final exam, from the lecturer's announcement, answers and starter project (classes 12 to 15 as backup).
export const INT161_LABEXAM = { title: 'Module III Lab Exam',
  lede: ['What the final exam covers, what you get in the room, what the starter project does and the order to work in.', 'สอบปลายภาคออกอะไร ได้อะไรในห้องสอบ starter project ทำอะไรให้ และควรทำตามลำดับไหน'],
  sections: [
      ['format', 'The Exam at a Glance'], ['given', 'What You Get and What You Do'], ['graded', 'How It Is Graded'], ['before', 'Before Exam Day'],
      ['steps', 'Step by Step'], ['starter', 'The Starter Project'], ['breaks', 'When It Breaks'] ] };
// Not a class: a standalone guide to the exam project template, linked after the classes.
export const INT161_WALKTHROUGH = { title: 'Module II Lab Exam: Walkthrough',
  lede: ['Start the exam from the lecturer\'s template, step by step: what is a stub, what is broken, and the order to build it in.', 'เริ่มทำข้อสอบจาก template ของอาจารย์ทีละขั้น: อะไรเป็นโครง อะไรพัง และลำดับที่ควรสร้าง'],
  sections: [
      ['open', 'Open the Project'], ['database', 'Database in VS Code'], ['offline', 'Offline Prep'], ['tour', 'Tour of the Template'], ['config', 'Config and First Boot'], ['layers', 'Build Order'], ['testing', 'Test Without Postman'], ['errors', 'Error Middleware'], ['checklist', 'Time Plan and Checklist'] ] };
// Not a class either: the lecturer-guided mock exam, in the order he ran it.
export const INT161_SIMULATION = { title: 'Module II Lab Exam: Simulation',
  lede: ['Follow the lecturer\'s practice exam in order: get the files, load the database, read the spec, run the checker, and do question 1 live.', 'ทำตามลำดับที่อาจารย์พาซ้อมสอบ: รับไฟล์ นำเข้า database อ่านใบงาน รันตัวตรวจ และทำข้อ 1 สดๆ'],
  sections: [
      ['kit', 'What You Get'], ['database', 'Load the Database'], ['spec', 'Read the Spec'], ['checker', 'Run the Checker'], ['q1', 'Question 1 Live'], ['adapt', 'From Sample to Exam'], ['after', 'Rules and Rehearsal'] ] };
export const INT161_CLASSES = Object.keys(INT161).map(Number);
