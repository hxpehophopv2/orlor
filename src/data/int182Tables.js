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
