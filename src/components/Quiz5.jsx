import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData5 = [
  {
    q: {
      th: "1. หน้าเว็บของคุณอยู่ที่ http://vm.sit.kmutt.ac.th:8035 แล้วดึงข้อมูลจาก http://vm.sit.kmutt.ac.th:3035/api/students แต่บราวเซอร์บล็อกคำขอนั้น เพราะเหตุใด?",
      en: "1. Your frontend page is at http://vm.sit.kmutt.ac.th:8035 and it fetches data from http://vm.sit.kmutt.ac.th:3035/api/students. The browser blocks it. Why?"
    },
    options: [
      {
        t: {
          th: "URL ทั้งสองมีพอร์ตต่างกัน (8035 vs 3035) จึงถือว่าเป็นคนละ origin — กฎ CORS จึงมีผลบังคับ",
          en: "The two URLs have different ports (8035 vs 3035), so they are different origins — CORS rules apply"
        },
        correct: true
      },
      {
        t: {
          th: "API server ไม่ได้รันอยู่",
          en: "The API server is down"
        },
        correct: false
      },
      {
        t: {
          th: "พิมพ์ URL ผิด",
          en: "The URL is typed wrongly"
        },
        correct: false
      },
    ],
    explain: {
      th: "บราวเซอร์นิยาม \"origin\" ว่าคือ scheme + host + port — ต้องตรงกันทั้งสามส่วน พอร์ต 8035 ≠ พอร์ต 3035 จึงเป็นคนละ origin บราวเซอร์จะบล็อกไม่ให้สคริปต์อ่าน response นั้น เว้นแต่เซิร์ฟเวอร์จะบอกอย่างชัดเจนว่าอนุญาต",
      en: "A browser defines \"origin\" as scheme + host + port — ALL THREE must match. Port 8035 ≠ Port 3035, so this is cross-origin. The browser blocks scripts from reading the response unless the server explicitly says it's OK."
    }
  },
  {
    q: {
      th: "2. คุณรัน curl http://vm.sit.kmutt.ac.th:3035/api/students จาก command line และพิมพ์ URL เดียวกันในแถบที่อยู่ของบราวเซอร์ ทั้งสองทำงานได้ปกติ แต่บราวเซอร์ยังคงบล็อกหน้าเว็บที่พยายามดึงข้อมูลนั้น ทำไม curl จึงทำงานได้ แต่หน้าเว็บไม่ได้?",
      en: "2. You run 'curl http://vm.sit.kmutt.ac.th:3035/api/students' from the command line AND type that same URL into your browser's address bar. Both work. The browser STILL blocks the page from fetching it. Why does curl work but the page doesn't?"
    },
    options: [
      {
        t: {
          th: "curl และแถบที่อยู่ไม่ได้ดึงข้อมูล \"ในนาม\" ของหน้าที่มาจาก origin อื่น — เฉพาะสคริปต์ที่อยู่ในหน้าเว็บเท่านั้นที่จะถูกจำกัดโดย CORS",
          en: "curl and the address bar are not fetching \"on behalf of\" a page from another origin — only a script inside a page gets the CORS restriction"
        },
        correct: true
      },
      {
        t: {
          th: "curl ใช้เส้นทางเครือข่ายที่แตกต่างกัน",
          en: "curl uses a different network path"
        },
        correct: false
      },
      {
        t: {
          th: "curl เพิ่ม CORS header ให้โดยอัตโนมัติ",
          en: "curl automatically adds the CORS header"
        },
        correct: false
      },
    ],
    explain: {
      th: "CORS ถูกบังคับใช้โดยบราวเซอร์เท่านั้น — และเฉพาะเมื่อสคริปต์ (เช่น fetch/XHR) ภายในหน้าเว็บส่งคำขอนั้น curl ไม่มีแนวคิดเรื่อง \"origin\" แถบที่อยู่ของบราวเซอร์ก็แค่ดึงเอกสาร — ไม่ใช่ในนามของใคร ข้อจำกัดนี้มีไว้เพื่อปกป้องคุณจากเว็บไซต์อันตรายที่อ่านข้อมูลจากธนาคารของคุณ มันเป็นกฎของบราวเซอร์ ไม่ใช่กฎของเซิร์ฟเวอร์",
      en: "CORS is enforced by browsers only — and only when a script (like fetch/XHR) inside a page makes the request. curl has no concept of \"origin\". The browser's address bar also just fetches a document — not on behalf of anyone. The restriction exists to protect you from a malicious site reading data from your bank. It's a browser rule, not a server rule."
    }
  },
  {
    q: {
      th: "3. หลังจากเห็น CORS error คุณตรวจสอบ response headers ของ API พบว่า API ส่งคืน HTTP 200 OK พร้อมข้อมูล แต่บราวเซอร์ยังแสดง error อยู่ เป็นไปได้อย่างไร?",
      en: "3. After seeing the CORS error, you check the API's response headers. The API returned HTTP 200 OK with data. But the browser still showed an error. How is this possible?"
    },
    options: [
      {
        t: {
          th: "บราวเซอร์ดึงข้อมูลได้สำเร็จ จากนั้นมองหา header 'Access-Control-Allow-Origin' ใน response ไม่พบ จึงทิ้งข้อมูลนั้นก่อนที่สคริปต์ของหน้าเว็บจะอ่านได้",
          en: "The browser fetched the data successfully, then LOOKED for the 'Access-Control-Allow-Origin' header in the response, didn't find it, and THREW THE DATA AWAY before the page script could read it"
        },
        correct: true
      },
      {
        t: {
          th: "API ต้องส่งคืน error ด้วยเช่นกัน",
          en: "The API must have returned an error too"
        },
        correct: false
      },
      {
        t: {
          th: "ข้อมูลไม่เคยถูกส่งมาเลย",
          en: "The data was never sent"
        },
        correct: false
      },
    ],
    explain: {
      th: "นี่คือสิ่งที่สำคัญที่สุดเกี่ยวกับ CORS: เซิร์ฟเวอร์ไม่เคยปฏิเสธคำขอ! มันตอบสนองตามปกติ (200 OK) แต่บราวเซอร์เป็นฝ่ายตัดสินใจว่าจะแสดง response นั้นให้สคริปต์ที่ขอมาหรือไม่ หาก Access-Control-Allow-Origin ขาดหายหรือไม่ถูกต้อง บราวเซอร์จะทิ้งข้อมูลอย่างเงียบๆ log ของเซิร์ฟเวอร์ดูสะอาดแม้เมื่อมัน \"ล้มเหลว\"",
      en: "This is the most important CORS insight: the server never refuses the request! It answers normally (200 OK). The BROWSER is the one that decides whether to show the response to the requesting script. If 'Access-Control-Allow-Origin' is missing or wrong, the browser silently discards the data. The server's log looks clean even when it \"fails\"."
    }
  },
  {
    q: {
      th: "4. คุณแก้ปัญหา CORS ด้วยการตั้ง CORS_ORIGIN=\"http://vm.sit.kmutt.ac.th:8035\" ใน .env แล้ว restart service วันถัดมาคุณย้าย frontend ไปที่พอร์ต 9035 อะไรเสียหาย และต้องอัพเดตอะไร?",
      en: "4. You fix CORS by setting CORS_ORIGIN=\"http://vm.sit.kmutt.ac.th:8035\" in the .env file and restarting the service. Tomorrow you move the frontend to port 9035. What breaks, and what do you have to update?"
    },
    options: [
      {
        t: {
          th: "CORS_ORIGIN ใน .env ยังชี้ไปที่พอร์ตเก่า — ต้องอัพเดตและ restart service ใหม่",
          en: "CORS_ORIGIN in .env still points to the old port — you must update it and restart the service"
        },
        correct: true
      },
      {
        t: {
          th: "ไม่มีอะไรเสียหาย CORS จัดการเองอัตโนมัติ",
          en: "Nothing breaks, CORS is automatic"
        },
        correct: false
      },
      {
        t: {
          th: "ต้องอัพเดตเฉพาะ config.js เท่านั้น",
          en: "You only need to update config.js"
        },
        correct: false
      },
    ],
    explain: {
      th: "CORS_ORIGIN ถูกเปรียบเทียบเป็น string กับ Origin header ที่บราวเซอร์ส่งมา พอร์ต 9035 ≠ พอร์ต 8035 การจับคู่จึงล้มเหลวและ CORS พังอีกครั้ง นี่คือความเปราะบางที่โซลูชัน reverse proxy (ส่วนที่ 4) ช่วยขจัดไปได้",
      en: "CORS_ORIGIN is compared as a string against the 'Origin' header the browser sends. Port 9035 ≠ port 8035, so the match fails and CORS breaks again. This is the fragility that the reverse proxy solution (Part 4) eliminates."
    }
  },
  {
    q: {
      th: "5. หลังตั้งค่า nginx reverse proxy แล้ว คุณเปลี่ยน studentsUrl ใน config.js จาก \"http://vm.sit.kmutt.ac.th:3035/api/students\" เป็น \"/api/students\" ทำไมวิธีนี้จึงแก้ปัญหา CORS ได้อย่างถาวร?",
      en: "5. After setting up the nginx reverse proxy, you change 'studentsUrl' in config.js from \"http://vm.sit.kmutt.ac.th:3035/api/students\" to \"/api/students\". Why does this fix the CORS problem permanently?"
    },
    options: [
      {
        t: {
          th: "path แบบ relative อย่าง /api/students หมายความว่า \"ถามคนที่เสิร์ฟหน้านี้ให้ฉัน\" บราวเซอร์จะสร้าง URL เต็มโดยใช้ origin เดียวกัน จึงไม่มี cross-origin request เกิดขึ้นเลย",
          en: "A relative path /api/students means \"ask whoever served me this page\" — the browser builds the full URL using the same origin, so there is no cross-origin request at all"
        },
        correct: true
      },
      {
        t: {
          th: "Relative path จะข้ามการตรวจสอบ CORS ไปได้",
          en: "Relative paths bypass CORS checking"
        },
        correct: false
      },
      {
        t: {
          th: "nginx เพิ่ม CORS header ให้โดยอัตโนมัติ",
          en: "nginx adds the CORS header automatically"
        },
        correct: false
      },
    ],
    explain: {
      th: "เมื่อใช้ /api/students (ไม่มี scheme ไม่มี host ไม่มีพอร์ต) บราวเซอร์จะเติมให้โดยใช้ origin ของหน้าปัจจุบัน หากหน้ามาจาก http://vm:80 การดึงข้อมูลก็จะไปที่ http://vm:80/api/students ซึ่งเป็น origin เดียวกัน nginx จะ proxy path /api/ นั้นภายในไปยังแอป Node.js ของคุณ จึงไม่มีการข้ามขอบเขต cross-origin เลย",
      en: "When you use /api/students (no scheme, no host, no port), the browser completes it using the current page's origin. If the page came from http://vm:80, the fetch goes to http://vm:80/api/students — same origin. nginx then proxies that /api/ path internally to your Node.js app. No cross-origin boundary is ever crossed."
    }
  },
  {
    q: {
      th: "6. nginx location block ของคุณคือ: location /api/ { proxy_pass http://127.0.0.1:3035; } (ไม่มี trailing slash หลัง proxy_pass) เมื่อมี request เข้ามาที่ /api/students backend จะได้รับ URL ใด?",
      en: "6. Your nginx location block is: location /api/ { proxy_pass http://127.0.0.1:3035; } (no trailing slash on proxy_pass). A request comes in for /api/students. What URL does the backend actually receive?"
    },
    options: [
      {
        t: {
          th: "/api/students — ส่ง path เดิมทั้งหมดไปโดยไม่เปลี่ยนแปลง",
          en: "/api/students — the whole original path is passed through unchanged"
        },
        correct: true
      },
      {
        t: {
          th: "/students — prefix /api/ ถูกตัดออก",
          en: "/students — the /api/ prefix is stripped"
        },
        correct: false
      },
      {
        t: {
          th: "เกิด error ขึ้น",
          en: "an error occurs"
        },
        correct: false
      },
    ],
    explain: {
      th: "trailing slash บน proxy_pass คือตัวควบคุมการตัด prefix proxy_pass http://127.0.0.1:3035/api/ (มี slash) จะแทนที่ /api/ ด้วย /api/ → ตัด prefix → backend ได้ /students ส่วน proxy_pass http://127.0.0.1:3035 (ไม่มี slash) จะส่ง path ทั้งหมดไป → backend ได้ /api/students หาก backend ของคุณรับ /api/students เวอร์ชันที่ไม่มี slash คือสิ่งที่ใช้ได้ผล นี่คือความผิดพลาดที่พบบ่อยที่สุดในการตั้งค่า nginx proxy",
      en: "The trailing slash on proxy_pass controls prefix stripping. proxy_pass http://127.0.0.1:3035/api/ (WITH slash) replaces /api/ with /api/ → strips prefix → backend gets /students. proxy_pass http://127.0.0.1:3035 (NO slash) passes the whole path → backend gets /api/students. If your backend expects /api/students, the version WITHOUT slash works. This is the single commonest mistake in nginx proxy config."
    }
  },
  {
    q: {
      th: "7. หากไม่มีคำสั่ง proxy_set_header backend API จะคิดอย่างไรเกี่ยวกับทุก request ที่ผ่าน nginx proxy มา?",
      en: "7. Without proxy_set_header directives, what does the backend API think about every request that comes through the nginx proxy?"
    },
    options: [
      {
        t: {
          th: "ทุก request ดูเหมือนมาจาก 127.0.0.1 (proxy เอง) — IP และ hostname ของ client จริงจะมองไม่เห็น",
          en: "Every request appears to come from 127.0.0.1 (the proxy itself) — the real client IP and hostname are invisible"
        },
        correct: true
      },
      {
        t: {
          th: "IP ของ client จริงถูกส่งต่อให้โดยอัตโนมัติ",
          en: "The real client IP is forwarded automatically"
        },
        correct: false
      },
      {
        t: {
          th: "backend เห็น request headers ของบราวเซอร์ทั้งหมด",
          en: "The backend sees the browser's full request headers"
        },
        correct: false
      },
    ],
    explain: {
      th: "reverse proxy สร้าง request ใหม่ไปยัง backend — ไม่ได้ส่งต่อ request เดิม หากไม่มี proxy_set_header backend จะเห็น address ของ proxy (127.0.0.1) เป็น client log จึงไร้ประโยชน์ (\"127.0.0.1 ส่ง 10,000 request\") การทำ rate limiting พัง และคุณไม่สามารถรู้ได้ว่าใครทำอะไร header สี่ตัว (Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto) มีไว้เพื่อคืนข้อมูลที่ proxy ดึงออกไปให้แก่ backend",
      en: "A reverse proxy creates a NEW request to the backend — it does not forward the original. Without proxy_set_header, the backend sees the proxy's own address (127.0.0.1) as the client. Its logs become useless (\"127.0.0.1 made 10,000 requests\"), rate limiting breaks, and you cannot tell who did what. The four headers (Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto) exist to give the backend back the information the proxy took away."
    }
  },
  {
    q: {
      th: "8. คุณมี location /school/ { alias /var/www/school/; } และ location /school/api/ { proxy_pass http://127.0.0.1:3035/api/; } เมื่อมี request เข้ามาที่ /school/api/students location block ไหนจะจัดการ?",
      en: "8. You have 'location /school/ { alias /var/www/school/; }' and 'location /school/api/ { proxy_pass http://127.0.0.1:3035/api/; }'. A request comes in for /school/api/students. Which location block handles it?"
    },
    options: [
      {
        t: {
          th: "location /school/api/ — nginx เลือก prefix ที่ยาวที่สุดเสมอ โดยไม่สนใจลำดับในไฟล์",
          en: "location /school/api/ — nginx always picks the LONGEST matching prefix, regardless of order in the file"
        },
        correct: true
      },
      {
        t: {
          th: "location /school/ — เพราะถูกนิยามไว้ก่อน",
          en: "location /school/ — it was defined first"
        },
        correct: false
      },
      {
        t: {
          th: "อันที่ nginx อ่านพบก่อนในไฟล์",
          en: "whichever nginx reads first in the file"
        },
        correct: false
      },
    ],
    explain: {
      th: "การจับคู่ location prefix ของ nginx ใช้หลัก \"prefix ที่ยาวที่สุดชนะ\" — ไม่ใช่ \"match แรก\" /school/api/students ตรงกับทั้ง /school/ (7 ตัวอักษร) และ /school/api/ (12 ตัวอักษร) nginx เลือกอันที่ยาวกว่า: /school/api/ ลำดับในไฟล์ config ไม่มีผลกับ prefix location นี่คือเหตุผลที่ API proxy ชนะ static file server ได้อย่างถูกต้องแม้ว่าทั้งคู่จะ match ได้",
      en: "nginx location prefix matching uses \"longest prefix wins\" — not \"first match\". /school/api/students matches BOTH /school/ (7 chars) and /school/api/ (12 chars). nginx picks the longer one: /school/api/. Order in the config file does not matter for prefix locations. This is why the API proxy correctly wins over the static file server even though both could match."
    }
  },
];

const Quiz5 = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(Array(quizData5.length).fill(false));
  const [selections, setSelections] = useState(Array(quizData5.length).fill(null));

  const handleSelect = (qIndex, oIndex, isCorrect) => {
    if (answered[qIndex]) return;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(prev => { const n = [...prev]; n[qIndex] = true; return n; });
    setSelections(prev => { const n = [...prev]; n[qIndex] = oIndex; return n; });
  };

  return (
    <>
      {quizData5.map((item, qi) => (
        <div key={qi} className="quiz-card">
          <p className="quiz-q">{item.q[lang]}</p>
          <div className="quiz-options">
            {item.options.map((opt, oi) => {
              const isSelected = selections[qi] === oi;
              let btnClass = '';
              if (answered[qi]) {
                if (opt.correct) btnClass = 'correct';
                else if (isSelected) btnClass = 'incorrect';
              }
              return (
                <button
                  key={oi}
                  className={btnClass}
                  disabled={answered[qi]}
                  onClick={() => handleSelect(qi, oi, opt.correct)}
                >
                  {opt.t[lang]}
                </button>
              );
            })}
          </div>
          <div className={`quiz-explain ${answered[qi] ? 'show' : ''}`}>
            {item.explain[lang]}
          </div>
        </div>
      ))}
      <p id="scoreText5">{score} / {quizData5.length}</p>
    </>
  );
};

export default Quiz5;
