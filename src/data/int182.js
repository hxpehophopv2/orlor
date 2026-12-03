// Class titles and section outlines for INT182 classes 6 and up (classes 1 to 5 are the older hand-written pages).
export const INT182 = {
  6: { title: 'Classification and Metrics',
    lede: ['Five classifiers side by side, how to split data honestly, and how to read a confusion matrix.', 'classifier ห้าตัวเทียบกัน วิธีแบ่งข้อมูลให้ยุติธรรม และวิธีอ่าน confusion matrix'],
    sections: [
      ['overview', 'Classification at a Glance'], ['knn', 'K-Nearest Neighbors'], ['tree', 'Decision Tree and Gini'], ['naive-bayes', 'Naive Bayes'],
      ['logistic', 'Logistic Regression'], ['svm', 'Support Vector Machine'], ['compare', 'Five Classifiers Compared'], ['multiclass', 'Binary, Multi-class, Multi-label'],
      ['splits', 'Train, Validation, Test, K-fold'], ['confusion', 'Confusion Matrix and Metrics'], ['exam', 'What to Memorize'] ] },
  7: { title: 'More on Classification Metrics',
    lede: ['Every metric from one confusion matrix, why accuracy and cost can disagree, ROC and AUC, and how to get a reliable estimate.', 'ตัวชี้วัดทุกตัวจาก confusion matrix เดียว ทำไม accuracy กับต้นทุนอาจขัดกัน ROC และ AUC และวิธีประมาณผลให้เชื่อถือได้'],
    sections: [
      ['recap', 'Recap and Three Questions'], ['fitting', 'Overfitting and Occam\'s Razor'], ['metrics', 'Every Metric from One Matrix'], ['accuracy-trap', 'When Accuracy Lies'],
      ['cost', 'Not All Mistakes Cost the Same'], ['choose', 'Pick the Metric for the Job'], ['roc', 'ROC Curve and AUC'], ['estimation', 'Getting a Reliable Estimate'], ['exam', 'Exam Notes'] ] },
  8: { title: 'Intro to AI',
    lede: ['What AI is, a short history, rational agents and PEAS, environment types and agent types.', 'AI คืออะไร ประวัติสั้นๆ rational agent และ PEAS ประเภทของ environment และ agent'],
    sections: [
      ['what', 'What Is AI'], ['history', 'A Short History'], ['family', 'Where ML, DL and LLMs Sit'], ['real', 'AI at Work'], ['agents', 'Rational Agents and PEAS'],
      ['environment', 'Environment Types'], ['agent-types', 'Agent Types'], ['humans', 'What Humans Still Do Better'], ['exam', 'Exam Notes'] ] },
  9: { title: 'Search',
    lede: ['Search problems, the frontier, depth-first and breadth-first search, greedy and A*, and minimax with alpha-beta pruning.', 'ปัญหา search, frontier, depth-first และ breadth-first, greedy และ A* และ minimax กับ alpha-beta pruning'],
    sections: [
      ['review', 'AI Basics Review'], ['problems', 'Search Problems'], ['frontier', 'The Frontier'], ['uninformed', 'Depth-first and Breadth-first'],
      ['informed', 'Greedy and A*'], ['adversarial', 'Minimax and Alpha-beta'], ['exam', 'Exam Notes'] ] },
  10: { title: 'Intro to Machine Learning',
    lede: ['What machine learning is, its three types, why data matters, and k-nearest neighbors with demos of k, scaling and high dimensions.', 'machine learning คืออะไร สามประเภท ทำไมข้อมูลสำคัญ และ k-nearest neighbors พร้อมตัวอย่างของ k, การปรับสเกล และมิติสูง'],
    sections: [
      ['why', 'What Machine Learning Is'], ['types', 'Types of Machine Learning'], ['data', 'Data'], ['ml-vs-ds', 'Machine Learning vs Data Science'], ['can-cannot', 'What ML Can and Cannot Do'],
      ['neural', 'A Neural Network, Without the Math'], ['knn', 'k-Nearest Neighbors in Depth'], ['exercises', 'The Lecturer\'s Exercises'], ['exam', 'Exam Notes'] ] },
  11: { title: 'Neural Networks',
    lede: ['Nodes and weights, the perceptron and its limits, multi-layer networks, gradient descent, the main network types and how to read training curves.', 'node และน้ำหนัก perceptron และข้อจำกัด เครือข่ายหลายชั้น gradient descent ประเภทหลักของเครือข่าย และการอ่าน training curve'],
    sections: [
      ['history', 'Where Neural Networks Came From'], ['nodes', 'Nodes, Weights and Epochs'], ['perceptron', 'The Perceptron'], ['mlp', 'Multi-layer Perceptrons'],
      ['learning', 'Loss and Gradient Descent'], ['types', 'Types of Neural Networks'], ['limits', 'What They Can and Cannot Do'], ['training', 'Overfitting and Training Curves'], ['exam', 'Exam Notes'] ] },
  12: { title: 'AI Trends and AI Ethics',
    lede: ['A neural network in TensorFlow Playground, where AI stands in 2025, the road to agentic AI, the harm AI can do, and how ethics, bias and responsible AI answer it.', 'neural network ใน TensorFlow Playground สถานะของ AI ในปี 2025 เส้นทางสู่ agentic AI ความเสียหายที่ AI ก่อได้ และ ethics, bias และ responsible AI ตอบเรื่องนี้อย่างไร'],
    sections: [
      ['playground', 'A Network in TensorFlow Playground'], ['index', 'Where AI Stands in 2025'], ['path', 'From Machine Learning to Agentic AI'], ['trends', 'Ten Trends for 2026'],
      ['harms', 'When AI Causes Harm'], ['ethics', 'Ethics, Governance and Responsible AI'], ['principles', 'Principle Sets Compared'], ['bias', 'Bias in AI'],
      ['art', 'Responsible AI and ART'], ['exam', 'Exam Notes'] ] },
  13: { title: 'Data Visualization',
    lede: ['Why we draw data, the four components of a chart, honest axes and scales, Pareto charts, Sankey and ribbon charts, and a gallery of chart types.', 'ทำไมต้องวาดข้อมูล องค์ประกอบสี่อย่างของ chart แกนและสเกลที่ซื่อตรง Pareto chart, Sankey และ ribbon chart และ chart แบบต่างๆ'],
    sections: [
      ['why', 'Why Visualize'], ['kinds', 'Infographics, Dashboards and More'], ['context', 'Context, Uncertainty and Granularity'], ['components', 'Components and Visual Cues'],
      ['scales', 'Scales and Honest Axes'], ['pareto', 'Pareto Charts and the 80/20 Rule'], ['flow', 'Sankey and Ribbon Charts'], ['gallery', 'The Chart Gallery'],
      ['highlight', 'Guide the Reader'], ['exam', 'Exam Notes'] ] },
};
export const INT182_CLASSES = Object.keys(INT182).map(Number);

// The cheat sheet is one page, not a class. The sidebar and tab title read this.
export const INT182_CHEATSHEET = {
  title: 'Exam cheat sheet',
  sections: [
    ['metrics', 'Metrics from one matrix'], ['classifiers', 'Classifiers compared'], ['formulas', 'Formulas'],
    ['choose', 'Pick the metric'], ['cost', 'Cost of errors'], ['estimation', 'Estimating performance'], ['fit', 'Underfit and overfit'],
    ['peas', 'PEAS'], ['environments', 'Environment types'], ['agent-types', 'Agent types'],
    ['search', 'Search algorithms'], ['ml', 'Machine learning'], ['nn', 'Neural networks'], ['ethics', 'AI ethics'], ['viz', 'Data visualization'] ],
};
