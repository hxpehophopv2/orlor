import React, { useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import SetQuestion from '../components/SetQuestion';

export default function INT134_Set2() {
  const { currentLang } = useI18n();

  useEffect(() => {
    document.title = "INT134 Set 2: Frontend Deploy | OrLor";
  }, []);

  return (
    <main className="int134-theme page-content">
      <div className="hero">
        <span className="eyebrow-badge">INT134: Set 2</span>
        <h1>{currentLang === 'en' ? 'Frontend Deployment' : 'การ Deploy Frontend'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'An advanced practice set covering package trust, privilege drops, network boundaries, firewalls, and server block resolution.' 
            : 'แบบฝึกทักษะขั้นสูงครอบคลุมเรื่องความเชื่อถือของแพ็กเกจ การลดสิทธิ์ ขอบเขตเครือข่าย ไฟร์วอลล์ และการเลือก Server Block ของ Nginx'}
        </p>
      </div>

      <div className="callout" style={{ marginBottom: '2rem' }}>
        <strong>{currentLang === 'en' ? 'Repository for this Set:' : 'Repository สำหรับแบบฝึกนี้:'}</strong>{' '}
        <a href="https://github.com/hxpehophopv2/todo-app" target="_blank" rel="noopener noreferrer">
          https://github.com/hxpehophopv2/todo-app
        </a>
      </div>

      <section className="lesson" id="T1">
        <h2>Q1: Package Sources</h2>
        <p>
          {currentLang === 'en'
            ? 'When you run `apt install nginx`, the OS looks at all its configured repositories. You previously configured Ubuntu to prefer the official nginx.org repository over its own.'
            : 'เมื่อคุณรัน `apt install nginx` ระบบจะค้นหาใน Repository ทั้งหมดที่คุณได้ตั้งค่าไว้ คุณเคยตั้งค่าให้ Ubuntu เลือกใช้ Repository จาก nginx.org แทนของ Ubuntu เอง'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Check which host the nginx package is actually being pulled from.
        </div>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ apt-cache policy nginx</span>
          </div>
        </div>

        <SetQuestion 
          id="T1"
          questionText={currentLang === 'en' ? "What is the exact hostname (domain name) of the official repository the candidate comes from?" : "ชื่อ Hostname (ชื่อโดเมน) ของ Repository หลักที่ถูกเลือกใช้คืออะไร?"}
          correctAnswer="nginx.org"
          explanation="By adding the GPG key and the sources list, apt pulls directly from nginx.org rather than th.archive.ubuntu.com."
        />
      </section>

      <section className="lesson" id="T2">
        <h2>Q2: Boot Initialization</h2>
        <p>
          {currentLang === 'en'
            ? 'Package maintainers make different decisions. The Nginx build from nginx.org automatically enables itself, but it does not auto-start.'
            : 'ผู้ดูแลแพ็กเกจมักจะมีการตัดสินใจที่ต่างกัน Nginx จาก nginx.org จะทำการ Enable ตัวเองโดยอัตโนมัติ แต่มันจะไม่ Auto-start'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ systemctl is-[STATE] nginx</span>
          </div>
        </div>

        <SetQuestion 
          id="T2"
          questionText={currentLang === 'en' ? "Immediately after installing, what exact string does `systemctl is-active nginx` return?" : "ทันทีหลังจากติดตั้ง คำสั่ง `systemctl is-active nginx` จะคืนค่าสตริงใดกลับมา?"}
          correctAnswer="inactive"
          explanation="While it is 'enabled' to start on the next boot, it remains 'inactive' until you manually run systemctl start."
        />
      </section>

      <section className="lesson" id="T3">
        <h2>Q3: Privilege Drops</h2>
        <p>
          {currentLang === 'en'
            ? 'Web servers bind to port 80, which requires elevated privileges. However, reading your static HTML files and handling raw internet connections as a superuser is incredibly dangerous.'
            : 'Web Server ต้องเปิดใช้งานพอร์ต 80 ซึ่งต้องการสิทธิ์สูงสุด (Root) อย่างไรก็ตาม การอ่านไฟล์ HTML หรือรับการเชื่อมต่อจากอินเทอร์เน็ตด้วยสิทธิ์ Root นั้นอันตรายอย่างยิ่ง'}
        </p>

        <SetQuestion 
          id="T3"
          questionText={currentLang === 'en' ? "To mitigate this, Nginx spawns child 'worker' processes. What Linux user do these worker processes run as?" : "เพื่อลดความเสี่ยง Nginx จึงสร้าง 'worker' process ขึ้นมา Process เหล่านี้ทำงานภายใต้ User ใดในระบบ?"}
          correctAnswer="nginx"
          explanation="The master process runs as root to bind the port, but worker processes immediately drop privileges and run as the 'nginx' user. This is why file permissions matter!"
        />
      </section>

      <section className="lesson" id="T4">
        <h2>Q4: Network Boundaries</h2>
        <p>
          {currentLang === 'en'
            ? 'You run `curl http://localhost/` on the VM and get the Nginx welcome page. But when your friend tries to access your VM\'s IP address from their laptop, it times out.'
            : 'คุณรัน `curl http://localhost/` บนเซิร์ฟเวอร์แล้วเห็นหน้า Welcome ของ Nginx แต่เมื่อเพื่อนของคุณพยายามเข้าถึง IP ของเซิร์ฟเวอร์จากเครื่องของเขา กลับเกิดการ Time out'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Understand the difference between the service binding and the firewall restrictions.
        </div>

        <SetQuestion 
          id="T4"
          questionText={currentLang === 'en' ? "Is Nginx restricting the connection by listening only to the localhost address (127.0.0.1)? (yes or no)" : "Nginx เป็นตัวปฏิเสธการเชื่อมต่อนี้เพราะมันฟังแค่ localhost (127.0.0.1) ใช่หรือไม่? (ตอบ yes หรือ no)"}
          correctAnswer="no"
          explanation="Nginx listens on 0.0.0.0 (all interfaces). The timeout happens because the Uncomplicated Firewall (UFW) drops external packets before they reach Nginx."
        />
      </section>

      <section className="lesson" id="T5">
        <h2>Q5: Firewall Rules</h2>
        <p>
          {currentLang === 'en'
            ? 'To fix the timeout from Q4, you must configure the firewall to allow HTTP traffic.'
            : 'เพื่อแก้ปัญหาจากข้อ 4 คุณต้องตั้งค่าไฟร์วอลล์เพื่ออนุญาตให้ Traffic HTTP ผ่านเข้ามาได้'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ sudo ufw allow &lt;port&gt;/tcp</span>
          </div>
        </div>

        <SetQuestion 
          id="T5"
          questionText={currentLang === 'en' ? "What specific port number must you allow through the firewall?" : "พอร์ตหมายเลขใดที่คุณต้องอนุญาตให้ผ่านไฟร์วอลล์?"}
          correctAnswer="80"
          explanation="Port 80 is the standard port for unencrypted HTTP web traffic."
        />
      </section>

      <section className="lesson" id="T6">
        <h2>Q6: Server Selection</h2>
        <p>
          {currentLang === 'en'
            ? 'You write a new server block in `/etc/nginx/conf.d/site.conf` claiming the `server_name class.int134;`. When a visitor connects via your IP address, Nginx serves the default welcome page instead of your site.'
            : 'คุณเขียน Server Block ใหม่ใน `/etc/nginx/conf.d/site.conf` และตั้งค่า `server_name class.int134;` แต่เมื่อมีผู้ใช้เข้าด้วย IP ของคุณ Nginx กลับแสดงหน้า Welcome เดิมแทนที่จะเป็นเว็บของคุณ'}
        </p>
        
        <div className="callout">
          <strong>Goal:</strong> Ensure Nginx serves your site to anyone who connects, even if they don't request the specific `class.int134` hostname.
        </div>

        <SetQuestion 
          id="T6"
          questionText={currentLang === 'en' ? "What exact keyword must you add to your `listen` directive to force Nginx to use this block when the Host header doesn't match?" : "คีย์เวิร์ดใดที่คุณต้องเพิ่มลงใน `listen` เพื่อบังคับให้ Nginx ใช้ Block นี้เมื่อ Host header ไม่ตรงกับชื่อใดเลย?"}
          correctAnswer="default_server"
          explanation="Adding 'default_server' explicitly tells Nginx to use this block as the fallback, bypassing the fragile alphabetical sorting of conf.d files."
        />
      </section>
      <section className="lesson" id="T7">
        <h2>Q7: GPG Trust</h2>
        <p>
          {currentLang === 'en'
            ? 'Before adding a new package repository, you must download its GPG key and convert it so the system can verify the integrity of the downloaded packages.'
            : 'ก่อนเพิ่ม Package Repository ใหม่ คุณต้องดาวน์โหลด GPG Key และแปลงไฟล์เพื่อให้ระบบสามารถตรวจสอบความถูกต้องของแพ็กเกจที่ดาวน์โหลดมาได้'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ curl -fsSL https://nginx.org/keys/nginx_signing.key | sudo gpg --&lt;flag&gt; -o /usr/share/keyrings/nginx.gpg</span>
          </div>
        </div>

        <SetQuestion 
          id="T7"
          questionText={currentLang === 'en' ? "What specific flag is used with `gpg` to convert the text-based key into the binary format required by apt?" : "Flag เฉพาะใดที่ใช้คู่กับ `gpg` เพื่อแปลง Key แบบข้อความให้อยู่ในรูปแบบไบนารีที่ apt ต้องการ?"}
          correctAnswer="dearmor"
          explanation="The --dearmor flag strips the ASCII armor from the key, converting it to a binary keyring file that apt can process efficiently."
        />
      </section>

      <section className="lesson" id="T8">
        <h2>Q8: Service Management Efficiency</h2>
        <p>
          {currentLang === 'en'
            ? 'You just installed Nginx, and systemctl reports it as inactive. You want it running immediately AND you want it to start on every subsequent boot.'
            : 'คุณเพิ่งติดตั้ง Nginx เสร็จ และ systemctl รายงานว่ายัง inactive อยู่ คุณต้องการให้มันเริ่มทำงานทันทีและเปิดใช้งานทุกครั้งที่เปิดเครื่อง'}
        </p>

        <SetQuestion 
          id="T8"
          questionText={currentLang === 'en' ? "What single command flag can you append to `systemctl enable` to achieve both states at once?" : "Flag เพียงตัวเดียวที่คุณสามารถเพิ่มเข้าไปใน `systemctl enable` เพื่อทำให้มันทำงานทั้งสองสถานะพร้อมกันคืออะไร?"}
          correctAnswer="--now"
          explanation="Running 'systemctl enable --now nginx' prevents you from having to type both 'enable' and 'start' as separate commands."
        />
      </section>

      <section className="lesson" id="T9">
        <h2>Q9: Port Listening States</h2>
        <p>
          {currentLang === 'en'
            ? 'A user claims Nginx is broken because they cannot access it from their browser. You check the server, and the firewall is disabled. You run `ss -tln`.'
            : 'ผู้ใช้อ้างว่า Nginx พังเพราะพวกเขาเข้าหน้าเว็บไม่ได้ คุณตรวจสอบเซิร์ฟเวอร์และพบว่าปิดไฟร์วอลล์อยู่ คุณจึงรัน `ss -tln`'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">State  Recv-Q Send-Q  Local Address:Port</span>
            <span className="ln">LISTEN 0      511         127.0.0.1:80</span>
          </div>
        </div>

        <SetQuestion 
          id="T9"
          questionText={currentLang === 'en' ? "Based on the ss output above, what IP address is Nginx currently bound to? (This is why the user cannot reach it!)" : "จากผลลัพธ์ของคำสั่ง ss ด้านบน Nginx ถูกผูกติดกับ IP Address ใด? (นี่คือเหตุผลที่ผู้ใช้เชื่อมต่อไม่ได้!)"}
          correctAnswer="127.0.0.1"
          explanation="Nginx is listening only on 127.0.0.1 (localhost). It needs to bind to 0.0.0.0 (all interfaces) to accept connections from the outside network."
        />
      </section>

      <section className="lesson" id="T10">
        <h2>Q10: Safety First Testing</h2>
        <p>
          {currentLang === 'en'
            ? 'You edited `/etc/nginx/conf.d/site.conf` to add a new server block. If you restart Nginx and there is a typo, the entire web server crashes and goes offline.'
            : 'คุณเพิ่งแก้ไขไฟล์ `/etc/nginx/conf.d/site.conf` เพื่อเพิ่ม Server Block ใหม่ หากคุณรีสตาร์ท Nginx และมีข้อผิดพลาดจากการพิมพ์ Web Server ทั้งหมดจะล่มและออฟไลน์ทันที'}
        </p>
        
        <div className="callout">
          <strong>Goal:</strong> Validate the syntax of your configuration files before applying them.
        </div>

        <SetQuestion 
          id="T10"
          questionText={currentLang === 'en' ? "What specific single-letter flag must you pass to the `nginx` command to test the configuration files without actually restarting the service?" : "Flag ตัวอักษรเดียวใดที่คุณต้องส่งให้คำสั่ง `nginx` เพื่อทดสอบไฟล์คอนฟิกโดยไม่ต้องรีสตาร์ทเซอร์วิสจริงๆ?"}
          correctAnswer="-t"
          explanation="Running 'nginx -t' parses the configuration files. If there is a missing semicolon or bracket, it warns you safely so you can fix it before running 'systemctl reload'."
        />
      </section>
    </main>
  );
}
