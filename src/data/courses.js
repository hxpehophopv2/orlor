import { INT161, INT161_CLASSES } from "./int161";
import { INT182, INT182_CLASSES } from "./int182";
import { INT191, INT191_CLASSES } from "./int191";

// Every page of every course, in sidebar order: [slug, English label, Thai label].
// The sidebar pills, the previous/next links and the home page all read this.
const num = (n, title, data) => [`class${n}`, `Class ${n}: ${title ?? data[n].title}`, `คลาส ${n}: ${title ?? data[n].title}`];

export const COURSES = {
  int134: [
    ...[1, 2, 3, 4, 5].map((n) => [`class${n}`, `Class ${n}`, `คลาส ${n}`]),
    ["set1", "Set 1: Processes", "แบบฝึก 1: Processes"],
    ["set2", "Set 2: Frontend", "แบบฝึก 2: Frontend"],
    ["set3", "Set 3: Backend", "แบบฝึก 3: Backend"],
    ["set4", "Set 4: Proxy", "แบบฝึก 4: Proxy"],
  ],
  int144: [
    ["class1", "Class 1: Agile & Scrum Concepts", "คลาส 1: Agile และแนวคิด Scrum"],
    ["class2", "Class 2: Scrum Overview", "คลาส 2: Scrum Overview"],
    ["class3", "Class 3: Product Backlog", "คลาส 3: Product Backlog"],
    ["class4", "Class 4: Scrum Sprints", "คลาส 4: Scrum Sprints"],
    ["class5", "Class 5: Scrum Values & Team", "คลาส 5: Scrum Values & Team"],
  ],
  int161: [
    ...INT161_CLASSES.map((n) => num(n, null, INT161)),
    ["walkthrough", "Module II Lab Exam: Walkthrough", "สอบปฏิบัติ Module II: พาทำโปรเจกต์"],
    ["simulation", "Module II Lab Exam: Simulation", "สอบปฏิบัติ Module II: ซ้อมสอบ"],
    ["lab-exam", "Module III Lab Exam", "สอบปฏิบัติ Module III"],
  ],
  int182: [
    ["class1", "Class 1: Intro to DS", "คลาส 1: บทนำ DS"],
    ["class2", "Class 2: EDA & Modeling", "คลาส 2: EDA และสร้างโมเดล"],
    ["class3", "Class 3: Decision Trees", "คลาส 3: Decision Trees"],
    ["class4", "Class 4: Association Rules", "คลาส 4: Association Rules"],
    ["class5", "Class 5: K-Means", "คลาส 5: K-Means"],
    ...INT182_CLASSES.map((n) => num(n, null, INT182)),
    ["cheatsheet", "Cheat sheet", "หน้าสรุปสำหรับสอบ"],
  ],
  int191: INT191_CLASSES.map((n) => num(n, null, INT191)),
};
