// Class titles and section outlines for INT191, taken from each class slide's own headings.
export const INT191 = {
  6: { title: 'Logical Database Design',
    lede: ['Turn an ER diagram into relations: the mapping rules for each relationship type.', 'แปลง ER diagram เป็น relations ตามกฎการ map ของแต่ละ relationship'],
    sections: [
      ['recap', 'Recap'], ['mapping', 'ER-to-Relational Mapping'], ['one-to-one', 'One-to-One (1:1)'],
      ['one-to-many', 'One-to-Many and Many-to-Many'], ['multivalued', 'Multi-valued Attributes and N-ary'], ['tools', 'Tools and Physical Design'], ['lab', 'Lab 06 and Company Exercise'] ] },
  7: { title: 'Enhanced ER Diagram',
    lede: ['Specialization and generalization: superclass and subclass entities, and how to map them.', 'Specialization และ generalization: superclass กับ subclass และวิธี map เป็น relations'],
    sections: [
      ['recap', 'Recap'], ['specialization', 'Specialization and Generalization'], ['constraints', 'Constraints'], ['mapping', 'Mapping Superclass and Subclass'], ['lab', 'Lab 07 and University Database'] ] },
  8: { title: 'Normalization',
    lede: ['Why redundancy hurts, what functional dependencies are, and the path from UNF to 3NF.', 'ทำไม redundancy ถึงมีปัญหา functional dependency คืออะไร และขั้นตอนจาก UNF ถึง 3NF'],
    sections: [
      ['anomalies', 'Redundancy and Anomalies'], ['fd', 'Functional Dependencies'], ['identify', 'Identifying FDs and Keys'],
      ['unf-1nf', 'UNF to 1NF'], ['2nf', 'Second Normal Form'], ['3nf', 'Third Normal Form'], ['lab', 'Lab 08 and Wellmeadows'] ] },
  9: { title: 'Normalization (Part 2)',
    lede: ['Normal forms in practice, general definitions, BCNF, and a full UNF to BCNF review.', 'Normal forms ในทางปฏิบัติ นิยามทั่วไป BCNF และทบทวนตั้งแต่ UNF ถึง BCNF'],
    sections: [
      ['recap', 'Recap'], ['practical', 'Practical Use of Normal Forms'], ['general', 'General Definitions of 2NF and 3NF'], ['bcnf', 'Boyce-Codd Normal Form'], ['review', 'Review: UNF to BCNF'], ['lab', 'Lab 09 Answers'] ] },
  10: { title: 'DB Design Mistakes Review',
    lede: ['Fifteen common design mistakes with their fixes, a checklist before you submit, and the CoSpace lab.', 'ข้อผิดพลาดการออกแบบที่พบบ่อย 15 กรณีพร้อมวิธีแก้ checklist ก่อนส่ง และ lab CoSpace'],
    sections: [
      ['how', 'How to Use This Review'], ['attributes', 'Cases 1 to 5: Attributes and Relationships'], ['keys', 'Cases 6 to 8: Subclasses and Keys'],
      ['dependencies', 'Cases 9 and 10: Dependencies'], ['history', 'Cases 11 to 13: Design Patterns'], ['types', 'Cases 14 and 15: Data Types'], ['checklist', 'Design Checklist'], ['lab', 'Lab 10: CoSpace'] ] },
};
export const INT191_CLASSES = Object.keys(INT191).map(Number);
