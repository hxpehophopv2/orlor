// Tables shared by the INT182 class pages and the cheat sheet. Each row holds the English and Thai text side by side.
// Rows are [name, ...English columns, ...Thai columns] as the page that renders them expects.
export const distances = [
  ['Euclidean', 'Straight-line distance.', 'Every feature has the same unit, such as width and height.', 'ระยะเส้นตรง', 'ทุก feature หน่วยเดียวกัน เช่น กว้างกับสูง'],
  ['Manhattan', 'Distance along a grid.', 'Features have different units, such as age and height.', 'ระยะตามตาราง', 'feature คนละหน่วย เช่น อายุกับส่วนสูง'],
  ['Hamming', 'Count the features that differ.', 'Categories, such as colour or city.', 'นับ feature ที่ต่างกัน', 'ข้อมูลหมวดหมู่ เช่น สีหรือเมือง'],
];

export const compare = [
  ['KNN', 'Majority vote of the K nearest points', 'Non-parametric, lazy', 'Simple. Handles both tasks. Fairly robust to noise.', 'Slow on large data. Result changes with K.',
    'โหวตของจุดที่ใกล้สุด K จุด', 'Non-parametric, lazy', 'เรียบง่าย ทำได้ทั้งสองงาน ทนต่อ noise', 'ช้าเมื่อข้อมูลใหญ่ ผลเปลี่ยนตาม K'],
  ['Decision Tree', 'A chain of yes/no questions', 'Non-parametric', 'Easy to read. Numeric and categorical data.', 'Overfits easily. Hard to scale. Brittle when data changes.',
    'ลำดับคำถาม yes/no', 'Non-parametric', 'อ่านง่าย ใช้ได้กับตัวเลขและหมวดหมู่', 'overfit ง่าย scale ยาก เปราะเมื่อข้อมูลเปลี่ยน'],
  ['Naive Bayes', 'Prior times the likelihood of each feature', 'Parametric', 'Simple, fast to train, works well on text.', 'Assumes independent features. Sensitive to outliers.',
    'prior คูณ likelihood ของแต่ละ feature', 'Parametric', 'เรียบง่าย train เร็ว ใช้ได้ดีกับข้อความ', 'สมมติว่า feature อิสระต่อกัน ไวต่อ outlier'],
  ['Logistic Regression', 'Sigmoid of a linear equation, cut at 0.5', 'Parametric', 'Easy to interpret. Numeric and categorical (one-hot) data.', 'Overfits easily. Hard to scale.',
    'sigmoid ของสมการเส้นตรง ตัดที่ 0.5', 'Parametric', 'ตีความง่าย ใช้กับตัวเลขและหมวดหมู่ (one-hot)', 'overfit ง่าย scale ยาก'],
  ['SVM', 'The widest-margin hyperplane', 'Parametric', 'Robust to noise and outliers. Both tasks.', 'Slow on large data. Sensitive to the kernel choice.',
    'hyperplane ที่ margin กว้างสุด', 'Parametric', 'ทนต่อ noise และ outlier ทำได้ทั้งสองงาน', 'ช้าเมื่อข้อมูลใหญ่ ไวต่อการเลือก kernel'],
];

export const fit = [
  ['Underfit', 'High', 'High', 'High bias', 'Too simple.', 'สูง', 'สูง', 'High bias', 'ง่ายเกินไป'],
  ['Best fit', 'Low', 'Low', '', 'The goal.', 'ต่ำ', 'ต่ำ', '', 'เป้าหมาย'],
  ['Overfit', 'Very low', 'Much higher', 'High variance', 'Memorized the training data.', 'ต่ำมาก', 'สูงกว่ามาก', 'High variance', 'จำข้อมูล train มา'],
];

export const formulas = [
  ['Accuracy', '(TP + TN) / (TP + FN + FP + TN)', 'The diagonal over the total.', 'เส้นทแยงหารผลรวมทั้งหมด'],
  ['Error rate', '(FP + FN) / all = 1 - accuracy', 'Everything off the diagonal.', 'ทุกช่องที่ไม่ใช่เส้นทแยง'],
  ['Recall (TPR)', 'TP / (TP + FN)', 'Top row: of the actual Yes.', 'แถวบน: จาก Yes จริงทั้งหมด'],
  ['Specificity (TNR)', 'TN / (TN + FP)', 'Bottom row: of the actual No.', 'แถวล่าง: จาก No จริงทั้งหมด'],
  ['Precision', 'TP / (TP + FP)', 'Left column: of the predicted Yes.', 'คอลัมน์ซ้าย: จากที่ทำนาย Yes ทั้งหมด'],
  ['F1', '2 × P × R / (P + R)', 'Harmonic mean of precision and recall.', 'harmonic mean ของ precision กับ recall'],
  ['FPR', 'FP / (FP + TN) = 1 - specificity', 'False alarms among the real No.', 'false alarm ในกลุ่ม No จริง'],
  ['FNR', 'FN / (FN + TP) = 1 - recall', 'Misses among the real Yes.', 'ที่พลาดในกลุ่ม Yes จริง'],
];

export const costRows = [
  ['Cancer screening', 'A shaved head for surgery that was not needed, and lost morale.', 'Treatment is delayed, maybe a life.', 'คัดกรองมะเร็ง', 'โกนหัวเพื่อผ่าตัดที่ไม่จำเป็น เสียขวัญกำลังใจ', 'การรักษาล่าช้า อาจถึงชีวิต'],
  ['Bank loan', 'A 2M baht loan that defaults becomes an NPL.', 'A good customer goes to a competing bank.', 'สินเชื่อธนาคาร', 'ปล่อยกู้ 2 ล้านบาทแล้วผิดนัด กลายเป็น NPL', 'ลูกค้าดีไปอยู่ธนาคารคู่แข่ง'],
  ['Fall detection (elderly, home alone)', 'Yoga mistaken for a fall costs a nurse some time.', 'A real fall is missed. FN must be 0.', 'ตรวจจับการล้ม (ผู้สูงอายุอยู่คนเดียว)', 'ท่าโยคะถูกมองเป็นการล้ม เสียเวลาพยาบาล', 'พลาดการล้มจริง FN ต้องเป็น 0'],
];

export const choose = [
  ['Accuracy', 'Data is balanced and every error costs the same.', 'Equal weight to all errors.', 'Cat or dog on a 50/50 image set.',
    'ข้อมูลสมดุลและทุก error ราคาเท่ากัน', 'ให้น้ำหนักทุก error เท่ากัน', 'แมวหรือหมาในชุดรูป 50/50'],
  ['Precision', 'False positives are very costly. You must be sure when you say positive.', 'Minimize false alarms.', 'Spam filter: a work email must not land in spam.',
    'FP แพงมาก ต้องมั่นใจเมื่อบอกว่า positive', 'ลด false alarm', 'ตัวกรองสแปม: อีเมลงานห้ามไปอยู่ในสแปม'],
  ['F1', 'Data is highly imbalanced and you need precision and recall together.', 'Balance false alarms and misses.', 'Fraud: catch scams without locking many good cards.',
    'ข้อมูลไม่สมดุลมากและต้องการทั้ง precision กับ recall', 'สมดุลระหว่าง false alarm กับที่พลาด', 'โกง: จับมิจฉาชีพโดยไม่ล็อกบัตรของคนดีมาก'],
  ['ROC-AUC', 'You want ranking quality across all thresholds.', 'How well the classes separate.', 'A credit score that separates good buyers from bad.',
    'ต้องการคุณภาพการจัดอันดับทุก threshold', 'แยก class ได้ดีแค่ไหน', 'คะแนนเครดิตที่แยกผู้ซื้อดีออกจากไม่ดี'],
  ['Log loss', 'The model outputs probabilities and confident wrong answers must hurt.', 'How trustworthy the probabilities are.', 'Weather or sports betting forecasts.',
    'โมเดลให้ความน่าจะเป็น และคำตอบที่มั่นใจแต่ผิดต้องเจ็บ', 'ความน่าเชื่อถือของความน่าจะเป็น', 'พยากรณ์อากาศหรือการเดิมพันกีฬา'],
];

export const methods = [
  ['Holdout', 'Reserve about 2/3 to train and 1/3 to test.', 'แยกประมาณ 2/3 ไว้ train และ 1/3 ไว้ test'],
  ['Random subsampling', 'Repeat the holdout and average.', 'ทำ holdout ซ้ำแล้วเฉลี่ย'],
  ['Cross-validation', 'k disjoint folds: train on k-1, test on the last, rotate. Leave-one-out is k = n.', 'แบ่งเป็น k fold ไม่ซ้อนกัน: train ด้วย k-1 test ด้วยอันสุดท้าย แล้วหมุน leave-one-out คือ k = n'],
  ['Stratified sampling', 'Keep the class mix equal in every split. Over- or undersample if needed.', 'คงสัดส่วน class ให้เท่ากันทุก split ถ้าจำเป็นให้ oversample หรือ undersample'],
  ['Bootstrap', 'Sample with replacement.', 'สุ่มแบบใส่คืน'],
];

// Class 8. PEAS from slides 22 to 24 and the in-class quiz. Each cell is [English, Thai].
export const peas = [
  ['Pacman', 'Pacman',
    ['-1 per move, +10 food, +500 win, -500 eaten, +200 scared ghost', 'ทุกก้าว -1, กินอาหาร +10, ชนะ +500, ถูกกิน -500, กินผีที่กลัว +200'],
    ['Pacman dynamics, including how the ghosts behave', 'กลไกเกม Pacman รวมถึงพฤติกรรมของผี'],
    ['Left, right, up, down', 'ซ้าย ขวา บน ล่าง'],
    ['The whole state is visible, except how long a power pellet lasts', 'เห็นสถานะทั้งหมด ยกเว้นเวลาที่เม็ดพลังเหลือ']],
  ['Automated taxi', 'แท็กซี่อัตโนมัติ',
    ['Income, happy customer, vehicle costs, fines, insurance premiums', 'รายได้ ลูกค้าพอใจ ค่าใช้จ่ายรถ ค่าปรับ ค่าประกัน'],
    ['Streets, other drivers, customers, weather, police', 'ถนน คนขับคนอื่น ลูกค้า สภาพอากาศ ตำรวจ'],
    ['Steering, brake, gas, display or speaker', 'พวงมาลัย เบรก คันเร่ง จอหรือลำโพง'],
    ['Camera, radar, accelerometer, engine sensors, microphone, GPS', 'กล้อง เรดาร์ accelerometer เซนเซอร์เครื่องยนต์ ไมโครโฟน GPS']],
  ['Medical diagnosis', 'วินิจฉัยโรค',
    ['Patient health, cost, reputation', 'สุขภาพผู้ป่วย ค่าใช้จ่าย ชื่อเสียง'],
    ['Patients, medical staff, insurers, courts', 'ผู้ป่วย บุคลากรทางการแพทย์ บริษัทประกัน ศาล'],
    ['Screen display, email', 'หน้าจอ อีเมล'],
    ['Keyboard, mouse', 'คีย์บอร์ด เมาส์']],
  ['Cucumber sorter', 'เครื่องคัดแตงกวา',
    ['Not asked in the quiz.', 'โจทย์ในคาบไม่ได้ถาม'],
    ['Not asked in the quiz.', 'โจทย์ในคาบไม่ได้ถาม'],
    ['Conveyor belt, motors and a pusher arm that puts each cucumber in the right box', 'สายพาน มอเตอร์ และแขนที่ผลักแตงกวาแต่ละลูกลงกล่องที่ถูกต้อง'],
    ['A camera, possibly infrared or ultrasonic', 'กล้อง อาจเป็นอินฟราเรดหรืออัลตราโซนิก']],
];

// Slide 26: the environment type largely decides the agent design. [trait, need, trait Thai, need Thai]
export const envTraits = [
  ['Partially observable', 'The agent needs memory (an internal state).', 'มองเห็นบางส่วน', 'agent ต้องมีความจำ (internal state)'],
  ['Stochastic', 'The agent may have to prepare for contingencies.', 'สุ่ม', 'agent อาจต้องเตรียมรับเหตุไม่คาดฝัน'],
  ['Multi-agent', 'The agent may need to behave randomly.', 'มีหลาย agent', 'agent อาจต้องสุ่มพฤติกรรม'],
  ['Static', 'The agent has time to compute a rational decision.', 'นิ่ง', 'agent มีเวลาคิดหาการตัดสินใจที่สมเหตุสมผล'],
  ['Continuous time', 'A controller that keeps running.', 'เวลาต่อเนื่อง', 'ตัวควบคุมที่ทำงานต่อเนื่อง'],
  ['Unknown physics', 'The agent needs to explore.', 'ไม่รู้ฟิสิกส์ของโลก', 'agent ต้องสำรวจ'],
  ['Unknown performance measure', 'The agent must watch or ask the human who owns the goal.', 'ไม่รู้ว่าวัดผลอย่างไร', 'agent ต้องสังเกตหรือถามเจ้าของเป้าหมาย'],
];

// Slides 27, 32, 33. [name, English steps, Thai steps]
export const agentTypes = [
  ['Simple reflex', 'Sensors tell what the world is like now. Condition-action rules pick the action. Actuators act.', 'sensor บอกว่าโลกตอนนี้เป็นอย่างไร กฎเงื่อนไข-การกระทำเลือกการกระทำ actuator ลงมือทำ'],
  ['Reflex with state', 'Adds a state: how the world evolves and what my actions do. The rules read the state, not only the sensors.', 'เพิ่ม state: โลกเปลี่ยนไปอย่างไรและการกระทำของเราทำอะไร กฎอ่านจาก state ไม่ใช่แค่ sensor'],
  ['Goal-based', 'Adds goals. It asks what the world will be like if it does action A, then picks the action that reaches the goal.', 'เพิ่มเป้าหมาย ถามว่าถ้าทำ action A โลกจะเป็นอย่างไร แล้วเลือกการกระทำที่ไปถึงเป้าหมาย'],
];

// Class 9. Search terms and algorithm facts are from the CS50 AI notes. [name, English, Thai]
export const searchTerms = [
  ['Agent', 'Something that perceives its environment and acts on it. In a navigator app it is the car that has to pick actions.', 'สิ่งที่รับรู้สภาพแวดล้อมและกระทำต่อมัน ในแอปนำทางคือรถที่ต้องเลือกการกระทำ'],
  ['State', 'One configuration of the agent in its environment, such as one way the 15-puzzle tiles are arranged.', 'การจัดวางหนึ่งแบบของ agent ในสภาพแวดล้อม เช่น การเรียงช่องของ 15-puzzle แบบหนึ่ง'],
  ['Initial state', 'The state the search starts from, such as your current location.', 'สถานะที่การค้นหาเริ่มต้น เช่น ตำแหน่งปัจจุบันของคุณ'],
  ['ACTIONS(s)', 'The actions you can take in state s. In the 15-puzzle: 4 with the blank in the middle, 3 on an edge, 2 in a corner.', 'การกระทำที่ทำได้ในสถานะ s ใน 15-puzzle: 4 ถ้าช่องว่างอยู่กลาง 3 ถ้าอยู่ขอบ 2 ถ้าอยู่มุม'],
  ['RESULT(s, a)', 'The transition model: the state you reach by doing action a in state s.', 'transition model: สถานะที่ได้เมื่อทำการกระทำ a ในสถานะ s'],
  ['State space', 'Every state reachable from the initial state, drawn as a graph. States are nodes and actions are arrows.', 'ทุกสถานะที่ไปถึงได้จากสถานะเริ่มต้น วาดเป็นกราฟ สถานะคือ node และการกระทำคือลูกศร'],
  ['Goal test', 'The check for whether a state is a goal, such as "am I at the destination".', 'การตรวจว่าสถานะนั้นเป็นเป้าหมายหรือไม่ เช่น "ถึงปลายทางหรือยัง"'],
  ['Path cost', 'The number attached to a path. A navigator tries to keep it, such as travel time, as low as possible.', 'ตัวเลขของเส้นทาง แอปนำทางพยายามให้ต่ำที่สุด เช่น เวลาเดินทาง'],
  ['Solution', 'A sequence of actions from the initial state to a goal. The optimal solution has the lowest path cost.', 'ลำดับการกระทำจากสถานะเริ่มต้นไปสถานะเป้าหมาย solution ที่ดีที่สุดคือที่มี path cost ต่ำสุด'],
  ['Node', 'A record that holds a state, its parent, the action that led to it, and the path cost so far. It holds information and does not search.', 'ข้อมูลที่เก็บสถานะ node แม่ การกระทำที่พามาถึง และ path cost จนถึงตอนนี้ มันเก็บข้อมูล ไม่ได้ค้นหาเอง'],
];

// [name, frontier, uses h, uses g, finds the shortest path, pros, cons, pros Thai, cons Thai]
export const searchAlgos = [
  ['DFS', ['Stack: newest first', 'stack: ตัวใหม่สุดก่อน'], false, false, ['Not always', 'ไม่เสมอไป'],
    'Fastest when it gets lucky.', 'May return a longer solution. At worst it explores every path first.',
    'เร็วที่สุดถ้าโชคดี', 'อาจได้ solution ที่ยาวกว่า ที่แย่สุดต้องลองทุกเส้นทางก่อน'],
  ['BFS', ['Queue: oldest first', 'queue: ตัวเก่าสุดก่อน'], false, false, ['Yes, in fewest steps', 'ใช่ ในจำนวนก้าวน้อยสุด'],
    'Finds the path with the fewest steps.', 'Usually slower than it needs to be.',
    'หาเส้นทางที่ใช้ก้าวน้อยสุดได้', 'มักช้ากว่าที่จำเป็น'],
  ['Greedy best-first', ['Lowest h(n)', 'h(n) ต่ำสุด'], true, false, ['Not always', 'ไม่เสมอไป'],
    'Quick when the heuristic is good.', 'A bad heuristic leads it down a slower path.',
    'เร็วถ้า heuristic ดี', 'heuristic ที่แย่พาไปทางที่ช้ากว่า'],
  ['A*', ['Lowest g(n) + h(n)', 'g(n) + h(n) ต่ำสุด'], true, true, ['Yes, if h is admissible and consistent', 'ใช่ ถ้า h เป็น admissible และ consistent'],
    'Weighs the cost so far and the estimate to go.', 'Only as good as its heuristic. It can lose to greedy or even uninformed search.',
    'ชั่งทั้งต้นทุนที่ผ่านมาและที่ประมาณว่าเหลือ', 'ดีเท่า heuristic ที่ใช้ อาจแพ้ greedy หรือแม้แต่การค้นหาแบบ uninformed'],
];

// Short review of the WTTC note. [name, English, Thai]
export const aiParts = [
  ['Algorithm', 'The brain: the logic that learns or decides.', 'สมอง: ตรรกะที่เรียนรู้หรือตัดสินใจ'],
  ['Data', 'The fuel: "data is the new oil". Big data is described by volume, velocity, variety and veracity.', 'เชื้อเพลิง: "ข้อมูลคือน้ำมันใหม่" big data อธิบายด้วย volume, velocity, variety และ veracity'],
  ['Computing power', 'GPUs work in parallel, which suits training. TPUs are chips built for matrix math.', 'GPU ทำงานแบบขนาน เหมาะกับการฝึกโมเดล ส่วน TPU เป็นชิปที่สร้างมาสำหรับคณิตศาสตร์เมทริกซ์'],
];
export const aiCapability = [
  ['Narrow AI (ANI)', 'Good at one job. The lecturer\'s example: reading Thai and English licence plates in real time at a shopping mall. Printed Thai is fine, handwritten Thai is hard.', 'เก่งงานเดียว ตัวอย่างของอาจารย์: อ่านป้ายทะเบียนไทยและอังกฤษแบบเรียลไทม์ที่ห้าง ตัวพิมพ์อ่านได้ ตัวเขียนมือยาก'],
  ['General AI (AGI)', 'Handles many tasks like a person. Example: an agent that files your tax return.', 'ทำได้หลายงานเหมือนคน ตัวอย่าง: agent ที่ยื่นภาษีให้คุณ'],
  ['Super AI (ASI)', 'Could replace people in every area.', 'ทดแทนคนได้ในทุกด้าน'],
];
export const aiFunction = [
  ['Expert system', 'Rules plus an inference engine, for one field such as travel planning or diagnosis.', 'ชุดกฎกับ inference engine สำหรับงานหนึ่งด้าน เช่น วางแผนเที่ยวหรือวินิจฉัยโรค'],
  ['Predictive AI', 'Uses current and past data to predict what happens next: flight delays, weather, tourist numbers.', 'ใช้ข้อมูลปัจจุบันและอดีตทำนายสิ่งที่จะเกิด: เที่ยวบินล่าช้า อากาศ จำนวนนักท่องเที่ยว'],
  ['Generative AI', 'Produces new text, images or audio from a prompt.', 'สร้างข้อความ ภาพ หรือเสียงใหม่จาก prompt'],
];
export const analytics = [
  ['Descriptive', 'What happened', 'A dashboard of flight delay reports.', 'เกิดอะไรขึ้น', 'แดชบอร์ดรายงานเที่ยวบินล่าช้า'],
  ['Diagnostic', 'Why it happened', 'Weather data and maintenance logs show why flights were late.', 'ทำไมจึงเกิด', 'ข้อมูลอากาศและบันทึกซ่อมบำรุงบอกว่าทำไมเที่ยวบินช้า'],
  ['Predictive', 'What will happen', 'The chance and length of future delays.', 'จะเกิดอะไรขึ้น', 'โอกาสและความยาวของความล่าช้าในอนาคต'],
  ['Prescriptive', 'How to act', 'Move crews when big delays are predicted.', 'ควรทำอย่างไร', 'ย้ายลูกเรือเมื่อทำนายว่าจะล่าช้ามาก'],
];

// Class 10. From the Toronto CSC311 slides, Andrew Ng's "AI for Everyone" supplements, and the lecture.
// [name, English input, English output, Thai name, Thai input, Thai output]
export const ioExamples = [
  ['Spam filtering', 'An email', 'Spam? (0 or 1)', 'กรองสแปม', 'อีเมล', 'เป็นสแปมไหม (0 หรือ 1)'],
  ['Speech recognition', 'Audio', 'A text transcript', 'รู้จำเสียงพูด', 'เสียง', 'ข้อความถอดเสียง'],
  ['Machine translation', 'English', 'Chinese', 'แปลภาษา', 'ภาษาอังกฤษ', 'ภาษาจีน'],
  ['Online advertising', 'An ad and user info', 'Click? (0 or 1)', 'โฆษณาออนไลน์', 'โฆษณาและข้อมูลผู้ใช้', 'คลิกไหม (0 หรือ 1)'],
  ['Self-driving car', 'An image and radar info', 'Position of other cars', 'รถขับเคลื่อนอัตโนมัติ', 'ภาพและข้อมูลเรดาร์', 'ตำแหน่งของรถคันอื่น'],
  ['Visual inspection', 'An image of a phone', 'Defect? (0 or 1)', 'ตรวจสอบด้วยภาพ', 'ภาพของโทรศัพท์', 'มีตำหนิไหม (0 หรือ 1)'],
];
// [name, how it learns, example, Thai how, Thai example]
export const mlTypes = [
  ['Supervised', 'Learns from examples that already have the right answer attached, called labels.', 'Spam filter, speech to text, translation.',
    'เรียนรู้จากตัวอย่างที่มีคำตอบถูกแนบมา เรียกว่า label', 'ตัวกรองสแปม แปลงเสียงเป็นข้อความ การแปลภาษา'],
  ['Unsupervised', 'No labels. It looks for natural groups or patterns in the data.', 'Vegetable photos fall into eggplant, bell pepper and onion. 100,000 customers split into 5 groups for 5 promotions.',
    'ไม่มี label หากลุ่มหรือรูปแบบที่เกิดขึ้นเองในข้อมูล', 'รูปผักแยกเป็นมะเขือ พริกหวาน และหัวหอม ลูกค้า 100,000 คนแบ่งเป็น 5 กลุ่มสำหรับโปรโมชัน 5 แบบ'],
  ['Reinforcement', 'An agent acts in the world. It gets a reward for moving toward the goal and a penalty for moving away.', 'A robot learns to walk to a green goal over uneven ground.',
    'agent ลงมือทำในโลก ได้รางวัลเมื่อเข้าใกล้เป้าหมาย และถูกลงโทษเมื่อออกห่าง', 'หุ่นยนต์เรียนรู้ที่จะเดินไปหาเป้าหมายสีเขียวบนพื้นขรุขระ'],
];
// [size of k, English, Thai]
export const kTradeoff = [
  ['Small k', 'Captures fine detail. It may overfit: it follows random quirks of the training data.', 'จับรายละเอียดเล็กๆ ได้ แต่อาจ overfit คือตามความบังเอิญของข้อมูลฝึก'],
  ['Large k', 'Stable, because it averages many examples. It may underfit: it misses real patterns.', 'นิ่ง เพราะเฉลี่ยจากหลายตัวอย่าง แต่อาจ underfit คือพลาดรูปแบบจริง'],
  ['Choosing k', 'k is a hyperparameter. A rule of thumb is k below the square root of n. Pick it with a validation set, and use the test set once at the end.', 'k เป็น hyperparameter กฎคร่าวๆ คือ k น้อยกว่ารากที่สองของ n เลือกด้วย validation set และใช้ test set ครั้งเดียวตอนท้าย'],
];
// [task, can, cannot, Thai can, Thai cannot]
export const canCannot = [
  ['Self-driving car', 'Find other cars and lanes in images.', 'Read a road worker\'s hand signal or a hitchhiker.', 'หารถคันอื่นและเลนในภาพ', 'อ่านสัญญาณมือของคนงานถนนหรือคนโบกรถ'],
  ['X-ray diagnosis', 'Spot pneumonia after learning from about 10,000 labelled images.', 'Do it from 10 poor scans copied from a textbook.', 'ตรวจพบปอดอักเสบหลังเรียนจากภาพที่มี label ราว 10,000 ภาพ', 'ทำจากภาพสแกนคุณภาพต่ำ 10 ภาพที่ถ่ายจากตำรา'],
  ['Customer email', 'Sort an email into refund, tech support or shipping.', 'Write a good two to three paragraph reply from 1,000 examples.', 'จัดอีเมลเป็น คืนเงิน ซัพพอร์ต หรือ การจัดส่ง', 'เขียนคำตอบสองถึงสามย่อหน้าที่ดีจากตัวอย่าง 1,000 ฉบับ'],
];
// [year, English, Thai] from Toronto slides 10 and 11.
export const mlHistory = [
  ['1957', 'The perceptron algorithm, built as a circuit.', 'อัลกอริทึม perceptron ที่สร้างเป็นวงจร'],
  ['1959', 'Arthur Samuel writes a checkers program that can beat him.', 'Arthur Samuel เขียนโปรแกรมหมากฮอสที่เอาชนะเขาได้'],
  ['1969', 'Minsky and Papert\'s book Perceptrons points out the limits of linear models.', 'หนังสือ Perceptrons ของ Minsky และ Papert ชี้ข้อจำกัดของโมเดลเชิงเส้น'],
  ['1984', 'Leslie Valiant formalizes learning as PAC learning.', 'Leslie Valiant วางรูปแบบทางการให้การเรียนรู้เป็น PAC learning'],
  ['1988', 'Hinton and colleagues rediscover backpropagation. Judea Pearl introduces Bayesian networks.', 'Hinton และทีมค้นพบ backpropagation อีกครั้ง Judea Pearl เสนอ Bayesian network'],
  ['1990s', 'The AI winter, and also a golden age for kernels and SVMs, boosting, convolutional networks and reinforcement learning.', 'AI winter และเป็นยุคทองของ kernel กับ SVM, boosting, convolutional network และ reinforcement learning ด้วย'],
  ['2010 to 2012', 'Neural nets smash records in speech to text and object recognition.', 'neural net ทำลายสถิติในการแปลงเสียงเป็นข้อความและการรู้จำวัตถุ'],
  ['2016', 'AlphaGo beats the human Go champion.', 'AlphaGo ชนะแชมป์โกะมนุษย์'],
  ['2020', 'The GPT-3 language model.', 'โมเดลภาษา GPT-3'],
];

// Class 11. From the Amsterdam neural networks deck and the lecture. [year, English, Thai]
export const nnHistory = [
  ['1873 and 1890', 'Bain and James: thought and movement come from electrical flow between neurons.', 'Bain และ James: ความคิดและการเคลื่อนไหวมาจากกระแสไฟฟ้าระหว่างเซลล์ประสาท'],
  ['1943', 'McCulloch and Pitts: the first mathematical model of an artificial neuron.', 'McCulloch และ Pitts: แบบจำลองทางคณิตศาสตร์แรกของเซลล์ประสาทเทียม'],
  ['1958', 'Rosenblatt describes the perceptron.', 'Rosenblatt อธิบาย perceptron'],
  ['1969', 'Minsky and Papert show a perceptron cannot learn XOR.', 'Minsky และ Papert แสดงว่า perceptron เรียน XOR ไม่ได้'],
  ['1970s and 1980s', 'The AI winter: the networks could not learn complex patterns.', 'AI winter: เครือข่ายเรียนรูปแบบซับซ้อนไม่ได้'],
  ['1986', 'Rumelhart, Hinton and Williams: multi-layer perceptrons trained by backpropagation.', 'Rumelhart, Hinton และ Williams: multi-layer perceptron ที่ฝึกด้วย backpropagation'],
  ['2012', 'Hinton\'s team trains deep networks on big data.', 'ทีมของ Hinton ฝึก deep network กับข้อมูลขนาดใหญ่'],
];
// [brain, artificial, Thai brain, Thai artificial]
export const neuronCompare = [
  ['A nerve cell', 'A node', 'เซลล์ประสาท', 'node'],
  ['A connection between cells', 'A link with a weight', 'การเชื่อมระหว่างเซลล์', 'ลิงก์ที่มีน้ำหนัก'],
  ['Fires only when the signal is strong enough', 'An activation function decides the output', 'ส่งต่อเมื่อสัญญาณแรงพอเท่านั้น', 'activation function ตัดสินผลลัพธ์'],
  ['Billions of cells, learning from experience', 'Thousands to billions of weights, learning from data', 'เซลล์นับพันล้าน เรียนจากประสบการณ์', 'น้ำหนักหลักพันถึงพันล้าน เรียนจากข้อมูล'],
];
// [name, output range, when to use it, Thai when]
export const activations = [
  ['Unit step', '0 or 1', 'Labels that are 0 or 1. The classic perceptron.', 'label ที่เป็น 0 หรือ 1 ใช้ใน perceptron แบบดั้งเดิม'],
  ['Sign', '-1 or 1', 'Bipolar labels.', 'label แบบ bipolar'],
  ['Linear', 'any number, y = z', 'Predicting a number at the output.', 'ทำนายตัวเลขที่ output'],
  ['Sigmoid', '0 to 1', 'A smooth S-curve, read as a probability.', 'เส้นโค้ง S ที่เรียบ อ่านเป็นความน่าจะเป็นได้'],
  ['Tanh', '-1 to 1', 'Like sigmoid but centred on 0. Uses exponentials, so it costs more to compute.', 'คล้าย sigmoid แต่มีศูนย์กลางที่ 0 ใช้ exponential จึงคำนวณหนักกว่า'],
  ['ReLU', '0, or z when z is positive', 'The usual choice for hidden layers in deep networks.', 'ตัวเลือกปกติของ hidden layer ใน deep network'],
];
// [name, good for, example, Thai good for, Thai example]
export const nnTypes = [
  ['MLP', 'Fixed input to fixed output.', 'Iris flowers, house prices.', 'input คงที่ไปสู่ output คงที่', 'ดอก iris ราคาบ้าน'],
  ['RNN, LSTM', 'Ordered data: the output feeds back in.', 'Thai word segmentation, translation, "after กิน comes ข้าว".', 'ข้อมูลที่มีลำดับ: output ย้อนกลับเข้ามา', 'การตัดคำภาษาไทย การแปล "หลังกินมักตามด้วยข้าว"'],
  ['CNN', 'Images and signals. Learns its own features with small kernels.', 'Signature checks, digit images, object detection.', 'ภาพและสัญญาณ เรียนรู้ feature เองด้วย kernel ขนาดเล็ก', 'ตรวจลายเซ็น ภาพตัวเลข ตรวจจับวัตถุ'],
  ['Autoencoder', 'Squeezes data to a small code, then rebuilds it.', 'Image compression.', 'บีบข้อมูลเป็นรหัสเล็กๆ แล้วสร้างกลับ', 'บีบอัดภาพ'],
  ['Graph NN', 'Anything shaped like a graph of nodes and links.', 'Social networks, molecules.', 'อะไรก็ได้ที่เป็นกราฟของ node และลิงก์', 'เครือข่ายสังคม โมเลกุล'],
  ['Transformer', 'Attention over all inputs at once, good at long-range links.', 'GPT, BERT, translation.', 'attention ต่อ input ทั้งหมดพร้อมกัน เก่งความสัมพันธ์ระยะไกล', 'GPT, BERT, การแปล'],
  ['Diffusion', 'Learns to remove noise step by step, so it can generate.', 'DALL-E, Stable Diffusion.', 'เรียนรู้การลบ noise ทีละขั้น จึงสร้างข้อมูลใหม่ได้', 'DALL-E, Stable Diffusion'],
];
// [English, Thai] pairs: where networks thrive, and their limits.
export const nnThrive = [
  ['Lots of good, labelled training data.', 'มีข้อมูลฝึกที่ดีและมี label จำนวนมาก'],
  ['Correlation tasks: find the pattern, not the cause.', 'งานหาความสัมพันธ์: หารูปแบบ ไม่ใช่สาเหตุ'],
  ['A fixed input and output, on one specialized task.', 'input และ output คงที่ ในงานเฉพาะงานเดียว'],
  ['Hardware that runs the math in parallel.', 'ฮาร์ดแวร์ที่คำนวณแบบขนาน'],
];
export const nnLimits = [
  ['No cause and effect, only correlation.', 'ไม่รู้เหตุและผล รู้แค่ความสัมพันธ์'],
  ['Data hungry: garbage in, garbage out.', 'กินข้อมูลมาก: garbage in, garbage out'],
  ['Often expensive to train.', 'มักฝึกแพง'],
  ['Undefined behaviour on inputs outside the training range. Adding one neuron means retraining.', 'ทำงานไม่แน่นอนกับ input นอกช่วงที่ฝึก เพิ่ม neuron ตัวเดียวก็ต้องฝึกใหม่'],
];

// Class 12. The lecturer's live TensorFlow Playground runs. One run each, from random starting weights, so yours will differ.
// [data, setup, result, Thai setup, Thai result]
export const playgroundRuns = [
  ['Linear', '80% training data, no noise', 'Loss 0.001 by about epoch 23', 'ข้อมูลฝึก 80% ไม่มี noise', 'loss 0.001 ราว epoch 23'],
  ['Linear', '30% training data', 'About epoch 37 to get there', 'ข้อมูลฝึก 30%', 'ใช้ราว 37 epoch'],
  ['Linear', 'With noise', 'Test loss about 0.024: a small error is fine', 'มี noise', 'test loss ราว 0.024: error เล็กน้อยรับได้'],
  ['Linear', 'Noise and 30% training data', 'From 1.3 to about 0.3 by epoch 156', 'มี noise และข้อมูลฝึก 30%', 'จาก 1.3 เหลือราว 0.3 ที่ epoch 156'],
  ['Circle', '1 hidden layer, 3 nodes', '0.012 by epoch 80', 'hidden layer 1 ชั้น 3 node', '0.012 ที่ epoch 80'],
  ['Circle', 'Same, with 15% noise', 'Stalls around 0.05', 'เหมือนเดิม มี noise 15%', 'ค้างที่ราว 0.05'],
  ['Spiral', '2 hidden layers', 'About 0.38 by epoch 1,400', 'hidden layer 2 ชั้น', 'ราว 0.38 ที่ epoch 1,400'],
  ['Spiral', '3 hidden layers', '0.423 by epoch 1,200: more layers did not help', 'hidden layer 3 ชั้น', '0.423 ที่ epoch 1,200: ชั้นมากขึ้นไม่ได้ช่วย'],
];
// Slides 5 to 9: [stage, what changed, the lecturer's example, Thai what, Thai example]
export const aiPath = [
  ['Machine learning', 'A person picks the features.', 'Iris: sepal and petal length and width as x1 to x4.', 'คนเลือก feature เอง', 'iris: ความยาวและความกว้างของกลีบเลี้ยงและกลีบดอกเป็น x1 ถึง x4'],
  ['Deep learning', 'Many layers learn the features from raw data. Practical from about 2010 on GPUs and TPUs.', 'Raw pixels in, a label out.', 'หลายชั้นเรียน feature จากข้อมูลดิบ ใช้ได้จริงราวปี 2010 บน GPU และ TPU', 'ใส่พิกเซลดิบ ได้ label ออกมา'],
  ['CNN', 'A kind of deep learning for images. Convolution shrinks each patch, finding edges, then shapes, then objects.', 'A portrait: edges, then hair and forehead, then the face.', 'deep learning สำหรับภาพ convolution ย่อแต่ละส่วน หาขอบ แล้วรูปร่าง แล้ววัตถุ', 'ภาพบุคคล: ขอบ แล้วผมและหน้าผาก แล้วใบหน้า'],
  ['Generative AI, LLM', 'Generates new text, images or video. An LLM splits the prompt into tokens and predicts what comes next.', '"Write a story about space", trained on scanned books and crawled web pages.', 'สร้างข้อความ ภาพ หรือวิดีโอใหม่ LLM ตัด prompt เป็น token แล้วทำนายสิ่งที่ตามมา', '"เขียนเรื่องเกี่ยวกับอวกาศ" ฝึกจากหนังสือที่สแกนและเว็บที่เก็บมา'],
  ['Agentic AI', 'Several agents share knowledge and work together on a complex, multi-step task.', 'Compare a traditional agent: a robot that only delivers mail.', 'agent หลายตัวแบ่งความรู้และทำงานร่วมกันในงานซับซ้อนหลายขั้น', 'เทียบกับ agent แบบเดิม: หุ่นยนต์ที่ส่งจดหมายอย่างเดียว'],
];
// Slide 11: [trend, the lecturer's note or '', Thai trend, Thai note]
export const aiTrends = [
  ['Agentic AI', 'Agents that plan and act over several steps.', 'Agentic AI', 'agent ที่วางแผนและลงมือหลายขั้น'],
  ['Human and AI orchestration skills', 'Knowing how to direct AI tools well.', 'ทักษะการกำกับ AI', 'รู้วิธีสั่งงานเครื่องมือ AI ให้ดี'],
  ['AI-driven workplace change', 'Jobs and offices reshape around AI.', 'ที่ทำงานเปลี่ยนเพราะ AI', 'งานและสำนักงานปรับตัวตาม AI'],
  ['Physical AI', 'AI in robots and vehicles.', 'Physical AI', 'AI ในหุ่นยนต์และยานพาหนะ'],
  ['Toward general-purpose intelligence', 'Models that handle many tasks, not one.', 'มุ่งสู่ปัญญาทั่วไป', 'โมเดลที่ทำได้หลายงาน ไม่ใช่งานเดียว'],
  ['Multimodal AI', 'A doctor\'s model reading an X-ray, an MRI and age, sex, glucose and blood pressure together.', 'Multimodal AI', 'โมเดลของหมอที่อ่าน X-ray, MRI และอายุ เพศ น้ำตาล ความดันพร้อมกัน'],
  ['Sovereign AI', 'Keep control of the AI engine in your own country or organization.', 'Sovereign AI', 'ควบคุม AI engine ไว้ในประเทศหรือองค์กรของตัวเอง'],
  ['Synthetic content and AI media', 'Clickbait and fakes, but also medical animations that are easier to watch than real footage.', 'เนื้อหาสังเคราะห์และสื่อจาก AI', 'clickbait และของปลอม แต่ก็มีแอนิเมชันการแพทย์ที่ดูง่ายกว่าภาพจริง'],
  ['Invisible AI', 'AI built into tools so quietly you stop noticing it.', 'AI ที่มองไม่เห็น', 'AI ที่ฝังในเครื่องมือจนเราไม่ทันสังเกต'],
  ['AI in healthcare', 'A doctor sees thousands of cases. A model can learn from millions.', 'AI ในการแพทย์', 'หมอเห็นเคสหลักพัน โมเดลเรียนจากเคสหลักล้านได้'],
];
// AI Incident Database cases the lecturer opened: [id, what happened, the point, Thai what, Thai point]
export const incidents = [
  ['290', 'A water-quality model missed polluted water, so beaches stayed open and swimmers got rashes.', 'A false negative with a real cost.', 'โมเดลตรวจคุณภาพน้ำพลาดน้ำเสีย ชายหาดจึงยังเปิดและคนว่ายน้ำเป็นผื่น', 'false negative ที่มีต้นทุนจริง'],
  ['461', 'Tax audits picked Black taxpayers more often.', 'Bias.', 'การตรวจสอบภาษีเลือกผู้เสียภาษีผิวดำบ่อยกว่า', 'bias'],
  ['134', 'A shopping-mall robot in China went down an escalator and knocked shoppers over.', 'Physical AI can hurt people.', 'หุ่นยนต์ในห้างที่จีนลงบันไดเลื่อนแล้วชนคนล้ม', 'physical AI ทำร้ายคนได้'],
  ['1598', 'A tourism ad used AI art that copied a real artist\'s work.', 'Copyright and training data.', 'โฆษณาท่องเที่ยวใช้ภาพ AI ที่ลอกงานศิลปินจริง', 'ลิขสิทธิ์และข้อมูลฝึก'],
  ['', 'A police licence-plate reader matched the wrong plate.', 'Wrong accusations.', 'เครื่องอ่านป้ายทะเบียนของตำรวจจับคู่ผิดป้าย', 'กล่าวหาผิดคน'],
];
// Slide 14: [row, ethics, governance], each [English, Thai].
export const ethicsGov = [
  [['Question', 'คำถาม'], ['What should we do?', 'เราควรทำอะไร'], ['How do we make sure it happens?', 'เราจะทำให้มันเกิดจริงได้อย่างไร']],
  [['Focus', 'จุดเน้น'], ['Principles and values', 'หลักการและคุณค่า'], ['Policies, controls and accountability', 'นโยบาย การควบคุม และความรับผิดชอบ']],
  [['Example', 'ตัวอย่าง'], ['AI should be fair and transparent.', 'AI ควรเป็นธรรมและโปร่งใส'], ['Define tests, approvals, monitoring and evidence.', 'กำหนดการทดสอบ การอนุมัติ การติดตาม และหลักฐาน']],
  [['Outcome', 'ผลลัพธ์'], ['Direction', 'ทิศทาง'], ['Repeatability', 'ทำซ้ำได้']],
];
// Slides 17 to 20: [source, principles, Thai source, Thai principles]
export const principleSets = [
  ['United Nations, 193 countries, 2024', 'Justice and fairness, transparency in explanations, non-maleficence, responsibility, privacy, beneficence, freedom and autonomy, trust, environmental sustainability, dignity, solidarity.', 'สหประชาชาติ 193 ประเทศ ปี 2024', 'ความยุติธรรมและเป็นธรรม ความโปร่งใสในการอธิบาย การไม่ก่อความเสียหาย ความรับผิดชอบ ความเป็นส่วนตัว การทำประโยชน์ เสรีภาพและการตัดสินใจเอง ความไว้วางใจ ความยั่งยืนทางสิ่งแวดล้อม ศักดิ์ศรี ความเป็นน้ำหนึ่งใจเดียว'],
  ['ACM code of ethics', 'Four groups: fundamental principles (avoid harm, be honest, be fair, respect privacy), professional responsibilities, leadership, and compliance. The public good comes first.', 'จรรยาบรรณ ACM', 'สี่กลุ่ม: หลักพื้นฐาน (ไม่ก่อความเสียหาย ซื่อสัตย์ เป็นธรรม เคารพความเป็นส่วนตัว) ความรับผิดชอบทางวิชาชีพ ภาวะผู้นำ และการปฏิบัติตาม ประโยชน์สาธารณะมาก่อน'],
  ['Digital Thailand', 'Competitiveness and sustainable development, laws and international standards, transparency and accountability, security and privacy, fairness, reliability.', 'Digital Thailand', 'ความสามารถในการแข่งขันและการพัฒนาอย่างยั่งยืน กฎหมายและมาตรฐานสากล ความโปร่งใสและความรับผิดชอบ ความมั่นคงปลอดภัยและความเป็นส่วนตัว ความเป็นธรรม ความน่าเชื่อถือ'],
  ['Code of conduct for AI', 'Human oversight, transparency, accountability, non-discrimination, privacy.', 'ประมวลแนวปฏิบัติ AI', 'human oversight ความโปร่งใส ความรับผิดชอบ การไม่เลือกปฏิบัติ ความเป็นส่วนตัว'],
];
// Dignum, "AI is not intelligence": [English, Thai] pairs.
export const aiCan = [
  ['Find patterns in images, text and video.', 'หารูปแบบในภาพ ข้อความ และวิดีโอ'],
  ['Extend those patterns to new data.', 'ขยายรูปแบบนั้นไปใช้กับข้อมูลใหม่'],
  ['Act on those patterns.', 'ลงมือตามรูปแบบนั้น'],
];
export const aiCannot = [
  ['Common sense: understand context and meaning.', 'สามัญสำนึก: เข้าใจบริบทและความหมาย'],
  ['Learn from a few examples.', 'เรียนจากตัวอย่างไม่กี่ตัว'],
  ['Learn general concepts.', 'เรียนแนวคิดทั่วไป'],
  ['Combine learning with reasoning.', 'รวมการเรียนรู้เข้ากับการให้เหตุผล'],
];
// Dignum's ART: [pillar, covers, Thai covers]
export const artRows = [
  ['Accountability', 'Explain and justify each decision. Design for values.', 'อธิบายและให้เหตุผลกับแต่ละการตัดสินใจ ออกแบบตามคุณค่า'],
  ['Responsibility', 'Autonomy, the chain of responsible people from researcher to government, and human-like AI that vulnerable users may trust too much.', 'ความเป็นอิสระ สายของผู้รับผิดชอบตั้งแต่นักวิจัยถึงรัฐบาล และ AI ที่เหมือนคนจนผู้ใช้ที่เปราะบางเชื่อมากเกินไป'],
  ['Transparency', 'Open about the data and process, the algorithm, and the choices made.', 'เปิดเผยข้อมูลและกระบวนการ อัลกอริทึม และทางเลือกที่ตัดสินไป'],
];

// Class 13. [year, English, Thai]
export const vizHistory = [
  ['67,800 years ago', 'Cave art in Sulawesi, Indonesia, the oldest found so far.', 'ภาพในถ้ำที่ Sulawesi อินโดนีเซีย เก่าที่สุดเท่าที่พบ'],
  ['2,000 to 4,000 years ago', 'Rock paintings of hands and shapes in Udon Thani.', 'ภาพเขียนสีรูปมือและรูปทรงที่อุดรธานี'],
  ['1801', 'William Playfair draws one of the first pie charts.', 'William Playfair วาด pie chart ยุคแรกๆ'],
  ['1977', 'John Tukey\'s book on exploratory data analysis spreads the box plot and the stem-and-leaf plot.', 'หนังสือ exploratory data analysis ของ John Tukey ทำให้ box plot และ stem-and-leaf plot แพร่หลาย'],
];
// [row, infographic, dashboard], each [English, Thai].
export const infoVsDash = [
  [['Form', 'รูปแบบ'], ['Static, one page', 'นิ่ง หน้าเดียว'], ['Dynamic and interactive', 'เปลี่ยนได้และโต้ตอบได้']],
  [['Reader', 'ผู้อ่าน'], ['Anyone who glances at it once, such as an executive', 'ใครก็ได้ที่ดูแวบเดียว เช่น ผู้บริหาร'], ['Analysts who spend time exploring, such as a market analyst or network admin', 'นักวิเคราะห์ที่ใช้เวลาสำรวจ เช่น นักวิเคราะห์ตลาดหรือผู้ดูแลเครือข่าย']],
  [['Goal', 'เป้าหมาย'], ['One clear message, fast', 'ข้อความเดียวที่ชัด อ่านเร็ว'], ['Monitor and drill into the data at different levels', 'ติดตามและเจาะข้อมูลในหลายระดับ']],
];
// Slide 18: [question, English, Thai]
export const context5w1h = [
  ['Who', 'Who collected it? A reputable source usually means better accuracy than a random online poll.', 'ใครเก็บ แหล่งที่น่าเชื่อถือมักแม่นกว่าโพลออนไลน์ทั่วไป'],
  ['How', 'The methodology: how the data was collected and analyzed. People skip it, but learn the gist.', 'methodology: เก็บและวิเคราะห์ข้อมูลอย่างไร คนมักข้าม แต่ควรรู้คร่าวๆ'],
  ['What', 'What surrounds the numbers. Talk to experts and read the documentation.', 'อะไรอยู่รอบตัวเลข คุยกับผู้เชี่ยวชาญและอ่านเอกสารประกอบ'],
  ['When', 'When it was collected. An estimate from decades ago is not today\'s.', 'เก็บเมื่อไร ค่าประมาณเมื่อหลายสิบปีก่อนไม่ใช่ค่าวันนี้'],
  ['Where', 'Where it comes from. Data from a few countries does not speak for the world.', 'มาจากที่ไหน ข้อมูลจากไม่กี่ประเทศไม่ได้แทนทั้งโลก'],
  ['Why', 'Why it was collected, as a check for bias. Some data serves an agenda.', 'เก็บไปทำไม เพื่อตรวจ bias ข้อมูลบางชุดรับใช้วาระบางอย่าง'],
];
// [row, Sankey, ribbon], each [English, Thai].
export const sankeyRibbon = [
  [['Shows', 'แสดง'], ['How a quantity flows, splits and merges between stages', 'ปริมาณไหล แยก และรวมระหว่างขั้นอย่างไร'], ['How the rank order of categories changes over time', 'ลำดับของแต่ละหมวดเปลี่ยนไปตามเวลาอย่างไร']],
  [['Band width', 'ความกว้างของแถบ'], ['The amount that flows', 'ปริมาณที่ไหล'], ['The value in that period', 'ค่าในช่วงเวลานั้น']],
  [['Order', 'ลำดับ'], ['Stages from left to right', 'ขั้นจากซ้ายไปขวา'], ['The biggest sits on top in each period, so bands cross when ranks swap', 'ตัวที่ใหญ่สุดอยู่บนในแต่ละช่วง แถบจึงไขว้กันเมื่อลำดับสลับ']],
  [['Example', 'ตัวอย่าง'], ['A budget split into marketing, operations and R&D', 'งบประมาณที่แบ่งเป็นการตลาด การดำเนินงาน และ R&D'], ['Sales by brand, month by month, in Power BI', 'ยอดขายแต่ละแบรนด์รายเดือนใน Power BI']],
];
// Slides 28 to 83, grouped by job: [job, charts, use, Thai job, Thai use]
export const chartGallery = [
  ['Distribution', 'Dot plot, histogram, stem-and-leaf, box plot, violin, boxen, KDE, rug, strip, swarm', 'The shape and spread of one variable, and its outliers.', 'การกระจาย', 'รูปร่างและการกระจายของตัวแปรเดียว และ outlier'],
  ['Relationship', 'Scatter, bubble, relplot, regression plot, hexbin, joint plot, pair plot, correlation heatmap', 'How two or more numeric variables move together. Hexbin and 2D histograms help when points overlap.', 'ความสัมพันธ์', 'ตัวแปรตัวเลขสองตัวขึ้นไปเปลี่ยนไปด้วยกันอย่างไร hexbin และ 2D histogram ช่วยเมื่อจุดซ้อนกัน'],
  ['Part to whole', 'Pie, donut, stacked bar, mosaic, spine plot', 'Shares of a total. A pie must add up to 100%.', 'ส่วนต่อทั้งหมด', 'สัดส่วนของผลรวม pie ต้องรวมได้ 100%'],
  ['Hierarchy', 'Treemap, sunburst, dendrogram, cluster map', 'Nested categories, or clusters by similarity.', 'ลำดับชั้น', 'หมวดที่ซ้อนกัน หรือกลุ่มตามความคล้าย'],
  ['Flow and process', 'Sankey, ribbon, funnel, waterfall', 'Movement between stages, drop-off in a process, or running gains and losses.', 'การไหลและกระบวนการ', 'การเคลื่อนระหว่างขั้น การหลุดในกระบวนการ หรือกำไรขาดทุนสะสม'],
  ['Time and finance', 'Line, area, sparkline, candlestick, OHLC', 'Change over time. Candlesticks show open, high, low and close.', 'เวลาและการเงิน', 'การเปลี่ยนแปลงตามเวลา candlestick แสดงราคาเปิด สูงสุด ต่ำสุด และปิด'],
  ['Maps', 'Bubble map, choropleth', 'Values by place. A choropleth colours each region by its value.', 'แผนที่', 'ค่าตามสถานที่ choropleth ระบายสีแต่ละพื้นที่ตามค่า'],
  ['Many variables', 'Radar, ternary, error bars, subplots, 3D scatter', 'Several measures per item, ratios of three parts, or uncertainty.', 'หลายตัวแปร', 'หลายค่าต่อหนึ่งรายการ สัดส่วนของสามส่วน หรือความไม่แน่นอน'],
];
