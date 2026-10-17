import React, { useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import SetQuestion from '../components/SetQuestion';

export default function INT134_Set3() {
  const { currentLang } = useI18n();

  useEffect(() => {
    document.title = "INT134 Set 3: Backend & DB | OrLor";
  }, []);

  return (
    <main className="int134-theme page-content">
      <div className="hero">
        <span className="eyebrow-badge">INT134: Set 3</span>
        <h1>{currentLang === 'en' ? 'Backend & DB Deployment' : 'การ Deploy ระบบ Backend และฐานข้อมูล'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'An advanced practice set covering Node.js dependency freezing, environment variable security, systemd integration, and database credentials.' 
            : 'แบบฝึกทักษะขั้นสูงครอบคลุมการจัดการ Dependency ใน Node.js การรักษาความปลอดภัย Environment Variable การผสานรวมกับ Systemd และรหัสผ่านฐานข้อมูล'}
        </p>
      </div>

      <div className="callout" style={{ marginBottom: '2rem' }}>
        <strong>{currentLang === 'en' ? 'Repository for this Set:' : 'Repository สำหรับแบบฝึกนี้:'}</strong>{' '}
        <a href="https://github.com/hxpehophopv2/todo-app-api" target="_blank" rel="noopener noreferrer">
          https://github.com/hxpehophopv2/todo-app-api
        </a>
      </div>

      <section className="lesson" id="T1">
        <h2>Q1: Immutable Dependencies</h2>
        <p>
          {currentLang === 'en'
            ? 'When deploying a Node.js application to a production server, you must ensure you install the exact package versions that were tested in development, not whatever happens to be newest today.'
            : 'เมื่อ Deploy แอปพลิเคชัน Node.js ไปยังเซิร์ฟเวอร์ Production คุณต้องแน่ใจว่าได้ติดตั้งเวอร์ชันของแพ็กเกจที่ตรงกับตอนทดสอบเป๊ะๆ ไม่ใช่เวอร์ชันล่าสุดของวันนี้'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~/mock-backend</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~/mock-backend$ npm &lt;command&gt;</span>
          </div>
        </div>

        <SetQuestion 
          id="T1"
          questionText={currentLang === 'en' ? "What specific two-letter npm command forces a clean installation strictly from the package-lock.json?" : "คำสั่ง npm แบบสองตัวอักษรใดที่บังคับให้ติดตั้งแพ็กเกจจาก package-lock.json อย่างเคร่งครัด?"}
          correctAnswer="ci"
          explanation="npm ci (clean install) deletes the node_modules folder and strictly installs exact versions from package-lock.json. npm install might quietly update packages."
        />
      </section>

      <section className="lesson" id="T2">
        <h2>Q2: Environment Security</h2>
        <p>
          {currentLang === 'en'
            ? 'Your backend needs to connect to a database. You store the database password in a `.env` file. By default, Linux creates new files with read permissions for everyone on the system.'
            : 'ระบบ Backend ของคุณต้องเชื่อมต่อฐานข้อมูล คุณเก็บรหัสผ่านไว้ในไฟล์ `.env` แต่โดยปกติ Linux จะสร้างไฟล์ใหม่โดยให้สิทธิ์ทุกคนในระบบสามารถอ่านได้'}
        </p>

        <SetQuestion 
          id="T2"
          questionText={currentLang === 'en' ? "What three-digit octal permission must you use with `chmod` so that ONLY the file owner can read and write it?" : "คุณต้องใช้สิทธิ์แบบตัวเลขฐานแปด 3 หลักใดกับคำสั่ง `chmod` เพื่อให้เฉพาะเจ้าของไฟล์เท่านั้นที่สามารถอ่านและเขียนได้?"}
          correctAnswer="600"
          explanation="chmod 600 ensures the file is readable and writable by the owner (6) and completely inaccessible to the group (0) and others (0)."
        />
      </section>

      <section className="lesson" id="T3">
        <h2>Q3: Systemd File Definitions</h2>
        <p>
          {currentLang === 'en'
            ? 'You are writing `/etc/systemd/system/backend.service`. You need to tell systemd which directory the Node.js application is located in so it can find the `server.js` file.'
            : 'คุณกำลังเขียน `/etc/systemd/system/backend.service` คุณต้องบอก systemd ว่าแอปพลิเคชัน Node.js อยู่ที่ Directory ใดเพื่อที่จะหาไฟล์ `server.js` เจอ'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Identify the correct section heading in the .service file for process-specific configurations.
        </div>

        <SetQuestion 
          id="T3"
          questionText={currentLang === 'en' ? "Which section heading (e.g., [Unit], [Install]) does the `WorkingDirectory=` directive belong in?" : "หัวข้อ Section ใด (เช่น [Unit], [Install]) ที่ใช้สำหรับคำสั่ง `WorkingDirectory=`?"}
          correctAnswer="[Service]"
          explanation="The [Service] section dictates how the process is actually executed, including the user, working directory, environment files, and start commands."
        />
      </section>

      <section className="lesson" id="T4">
        <h2>Q4: Passing Environment Variables</h2>
        <p>
          {currentLang === 'en'
            ? 'Your backend application is managed by systemd, so it is not attached to your shell. It needs to read the `.env` file you created.'
            : 'ระบบ Backend ของคุณถูกจัดการโดย systemd ดังนั้นมันจึงไม่ได้ผูกอยู่กับ Shell ของคุณ แต่มันจำเป็นต้องอ่านไฟล์ `.env` ที่คุณสร้างไว้'}
        </p>

        <SetQuestion 
          id="T4"
          questionText={currentLang === 'en' ? "What specific systemd directive (key name) in the [Service] section is used to load a file containing KEY=value environment variables?" : "คำสั่งเฉพาะของ systemd (ชื่อ Key) ใน Section [Service] ที่ใช้สำหรับโหลดไฟล์ KEY=value เข้ามาเป็น Environment Variables คืออะไร?"}
          correctAnswer="EnvironmentFile"
          explanation="EnvironmentFile=/path/to/.env reads the file and securely injects the variables into the Node process environment."
        />
      </section>

      <section className="lesson" id="T5">
        <h2>Q5: Systemd Substitution Rules</h2>
        <p>
          {currentLang === 'en'
            ? 'In a bash shell, you can reference another variable using `$VAR` (e.g., `URL=http://$HOST`). You try to do this inside the `.env` file read by systemd.'
            : 'ใน Bash shell คุณสามารถเรียกใช้ตัวแปรอื่นได้โดยใช้ `$VAR` (เช่น `URL=http://$HOST`) คุณพยายามทำสิ่งนี้ในไฟล์ `.env` ที่ systemd เป็นคนอ่าน'}
        </p>
        
        <div className="callout">
          <strong>Goal:</strong> Understand how systemd parses EnvironmentFile lines compared to a shell.
        </div>

        <SetQuestion 
          id="T5"
          questionText={currentLang === 'en' ? "Does systemd expand variables using the `${VAR}` syntax when reading an EnvironmentFile? (yes or no)" : "systemd ทำการแปลงค่าตัวแปรผ่านไวยากรณ์ `${VAR}` เมื่อโหลด EnvironmentFile หรือไม่? (ตอบ yes หรือ no)"}
          correctAnswer="no"
          explanation="Systemd is not a shell. It passes strings exactly as they are written. If you write URL=http://${HOST}, your Node app literally receives the string 'http://${HOST}'."
        />
      </section>

      <section className="lesson" id="T6">
        <h2>Q6: Cross-Origin Resource Sharing (CORS)</h2>
        <p>
          {currentLang === 'en'
            ? 'You deploy the mock-backend on port 3000 and the mock-frontend on port 80. When the frontend attempts to fetch data via JavaScript, the browser blocks it because they are on different ports (origins).'
            : 'คุณ Deploy mock-backend ที่พอร์ต 3000 และ mock-frontend ที่พอร์ต 80 เมื่อ Frontend พยายามดึงข้อมูลผ่าน JavaScript เบราว์เซอร์จะบล็อกไว้เพราะอยู่คนละพอร์ตกัน (คนละ Origin)'}
        </p>

        <SetQuestion 
          id="T6"
          questionText={currentLang === 'en' ? "What is the 4-letter acronym for the security policy the browser is enforcing here?" : "ตัวย่อ 4 ตัวอักษรของนโยบายความปลอดภัยที่เบราว์เซอร์บังคับใช้ในกรณีนี้คืออะไร?"}
          correctAnswer="CORS"
          explanation="Cross-Origin Resource Sharing (CORS) prevents malicious scripts on one domain from making unauthorized requests to another domain. The backend must explicitly allow it."
        />
      </section>
      <section className="lesson" id="T7">
        <h2>Q7: Pre-Flight Checks</h2>
        <p>
          {currentLang === 'en'
            ? 'Before starting a Node.js application, you want to ensure the production database schema matches what your Prisma code expects. If it doesn\'t, your app will crash when it tries to run queries.'
            : 'ก่อนเริ่มใช้งานแอปพลิเคชัน Node.js คุณต้องการตรวจสอบให้แน่ใจว่า Schema ของฐานข้อมูลบนเซิร์ฟเวอร์ Production ตรงกับที่โค้ด Prisma คาดหวัง หากไม่ตรง แอปของคุณจะพังเมื่อพยายาม Query ข้อมูล'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~/mock-backend</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~/mock-backend$ npx prisma migrate diff \</span>
            <span className="ln">  --from-schema-datasource prisma/schema.prisma \</span>
            <span className="ln">  --to-schema-datamodel prisma/schema.prisma \</span>
            <span className="ln">  --&lt;flag&gt;</span>
          </div>
        </div>

        <SetQuestion 
          id="T7"
          questionText={currentLang === 'en' ? "What flag makes this command return an exit code (e.g., 2 if there's a difference) so a deployment script can act on it automatically?" : "Flag ใดที่ทำให้คำสั่งนี้คืนค่า Exit Code (เช่น 2 หากมีความแตกต่าง) เพื่อให้สคริปต์ Deployment สามารถตรวจสอบแบบอัตโนมัติได้?"}
          correctAnswer="exit-code"
          explanation="--exit-code returns 0 if they match and 2 if they differ. This allows CI/CD pipelines or deployment scripts to halt before causing damage."
        />
      </section>

      <section className="lesson" id="T8">
        <h2>Q8: Password Escaping in URLs</h2>
        <p>
          {currentLang === 'en'
            ? 'Your generated database password is `p@ss:w/rd`. You put it directly into a DATABASE_URL connection string: `mysql://user:p@ss:w/rd@127.0.0.1:3306/db`.'
            : 'รหัสผ่านฐานข้อมูลที่ระบบสุ่มมาให้คือ `p@ss:w/rd` คุณใส่มันลงไปตรงๆ ใน connection string ว่า `mysql://user:p@ss:w/rd@127.0.0.1:3306/db`'}
        </p>
        
        <div className="callout">
          <strong>Goal:</strong> Understand why raw special characters break URL parsing.
        </div>

        <SetQuestion 
          id="T8"
          questionText={currentLang === 'en' ? "What specific 3-character string must replace the `@` symbol in the password so the URL parser doesn't mistakenly think the host address is starting early?" : "สตริง 3 ตัวอักษรใดที่คุณต้องใช้แทนสัญลักษณ์ `@` ในรหัสผ่าน เพื่อไม่ให้ URL parser เข้าใจผิดว่านั่นคือจุดเริ่มต้นของ Host address?"}
          correctAnswer="%40"
          explanation="%40 is the URL-encoded equivalent of @. Special characters like @, /, and : must always be percent-encoded in connection strings."
        />
      </section>

      <section className="lesson" id="T9">
        <h2>Q9: Database Isolation</h2>
        <p>
          {currentLang === 'en'
            ? 'When running `GRANT ALL PRIVILEGES ON dbname.* TO \'app_user\'@\'&lt;host&gt;\'`, you must specify where the user is allowed to connect from.'
            : 'เมื่อคุณรันคำสั่ง `GRANT ALL PRIVILEGES ON dbname.* TO \'app_user\'@\'&lt;host&gt;\'` คุณต้องระบุด้วยว่าผู้ใช้นี้ได้รับอนุญาตให้เชื่อมต่อมาจากที่ใด'}
        </p>

        <SetQuestion 
          id="T9"
          questionText={currentLang === 'en' ? "If your Node.js app runs on the EXACT same VM as the MySQL database, what specific string should replace &lt;host&gt; to maximize security?" : "หากแอป Node.js ของคุณทำงานบน VM เครื่องเดียวกันเป๊ะกับฐานข้อมูล MySQL สตริงเฉพาะใดควรแทนที่ <host> เพื่อให้มีความปลอดภัยสูงสุด?"}
          correctAnswer="localhost"
          explanation="Using 'localhost' ensures the user can only authenticate from within the same machine, heavily reducing the attack surface compared to '%' (anywhere)."
        />
      </section>

      <section className="lesson" id="T10">
        <h2>Q10: OS-level Authentication</h2>
        <p>
          {currentLang === 'en'
            ? 'You just installed `mysql-server` on Ubuntu. You need to log in as the root database user to create your initial application databases.'
            : 'คุณเพิ่งติดตั้ง `mysql-server` บน Ubuntu คุณจำเป็นต้องเข้าสู่ระบบในฐานะผู้ใช้ root ของฐานข้อมูล เพื่อสร้างฐานข้อมูลเริ่มต้นสำหรับแอปพลิเคชัน'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ &lt;command&gt; mysql</span>
          </div>
        </div>

        <SetQuestion 
          id="T10"
          questionText={currentLang === 'en' ? "Modern MySQL on Ubuntu uses the auth_socket plugin. What command prefix must you use to log in as the database administrator without a password?" : "MySQL สมัยใหม่บน Ubuntu ใช้ปลั๊กอิน auth_socket คุณต้องใช้คำสั่งนำหน้าอะไรเพื่อเข้าสู่ระบบในฐานะผู้ดูแลฐานข้อมูลโดยไม่ต้องใช้รหัสผ่าน?"}
          correctAnswer="sudo"
          explanation="Running 'sudo mysql' authenticates you using your OS privileges (root). It bypasses traditional passwords, treating machine administrators as database administrators."
        />
      </section>
    </main>
  );
}
