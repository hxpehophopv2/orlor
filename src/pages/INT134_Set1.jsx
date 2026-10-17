import React, { useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import SetQuestion from '../components/SetQuestion';

export default function INT134_Set1() {
  const { currentLang } = useI18n();

  useEffect(() => {
    document.title = "INT134 Set 1: Service Management | OrLor";
  }, []);

  return (
    <main className="int134-theme page-content">
      <div className="hero">
        <span className="eyebrow-badge">INT134: Set 1</span>
        <h1>{currentLang === 'en' ? 'Service Management' : 'การจัดการบริการ (Service)'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'An advanced practice set covering process hierarchies, signal trapping, background resilience, and systemd deployment.' 
            : 'แบบฝึกทักษะขั้นสูงครอบคลุมเรื่อง Process Hierarchies, Signal Trapping, Background Resilience และการ Deploy ด้วย systemd'}
        </p>
      </div>

      <section className="lesson" id="T1">
        <h2>Q1: Identify Shell PPID</h2>
        <p>
          {currentLang === 'en'
            ? 'When you log into your Linux server, your shell is spawned by a parent process. Your task is to identify the exact command name of the parent process that spawned your current interactive shell.'
            : 'เมื่อคุณล็อกอินเข้าสู่เซิร์ฟเวอร์ Linux Shell ของคุณจะถูกสร้างโดย Parent Process หน้าที่ของคุณคือระบุชื่อคำสั่งที่แท้จริงของ Parent Process นั้น'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Find the parent process ID (PPID) of your current shell (<code>$$</code>), and then look up the specific command name running at that PPID.
        </div>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ # Find the PPID of $$ and trace it</span>
          </div>
        </div>

        <SetQuestion 
          id="T1"
          questionText={currentLang === 'en' ? "What is the command name of your shell's parent process?" : "ชื่อคำสั่งของ Parent Process ของ Shell ของคุณคืออะไร?"}
          correctAnswer="sshd"
          explanation="Your shell is spawned by the SSH daemon (sshd) when you connect remotely."
        />
      </section>

      <section className="lesson" id="T2">
        <h2>Q2: Identify Init Process</h2>
        <p>
          {currentLang === 'en'
            ? 'Linux processes form a strict hierarchy. If a parent process dies, its children do not necessarily die; they are adopted by the root of the process tree.'
            : 'Process ใน Linux มีโครงสร้างแบบลำดับชั้น หาก Parent Process ตาย Children ของมันจะไม่ตายตาม แต่จะถูกรับไปดูแลโดย Root ของ Process Tree'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Determine which process acts as the ultimate parent (PID 1) on your modern Ubuntu server. Check its absolute path.
        </div>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ # Inspect process ID 1</span>
          </div>
        </div>

        <SetQuestion 
          id="T2"
          questionText={currentLang === 'en' ? "What is the absolute path to the executable running as PID 1?" : "Absolute Path ของโปรแกรมที่ทำงานใน PID 1 คืออะไร?"}
          correctAnswer="/sbin/init"
          explanation="/sbin/init is typically a symlink to systemd on modern Ubuntu systems."
        />
      </section>

      <section className="lesson" id="T3">
        <h2>Q3: Background Resilience</h2>
        <p>
          {currentLang === 'en'
            ? 'If you run a script in the background and close your SSH session, the terminal sends a specific signal that kills the script by default. We need a way to make a script survive this.'
            : 'หากคุณรันสคริปต์ใน Background แล้วปิด SSH Session Terminal จะส่ง Signal พิเศษที่ทำให้สคริปต์ถูกปิดไปโดยปริยาย เราต้องหาวิธีทำให้สคริปต์รอดจากการถูกปิดนี้'}
        </p>

        <div className="callout">
          <strong>Goal:</strong> Identify the standard command utility used to run a script immune to the hangup signal.
        </div>

        <SetQuestion 
          id="T3"
          questionText={currentLang === 'en' ? "Which command is used to run a process immune to terminal hangups?" : "คำสั่งใดที่ใช้รัน Process ให้รอดพ้นจากการ Hangup ของ Terminal?"}
          correctAnswer="nohup"
          explanation="nohup (no hangup) catches the SIGHUP signal and prevents it from terminating your script."
        />
      </section>

      <section className="lesson" id="T4">
        <h2>Q4: Log Destinations</h2>
        <p>
          {currentLang === 'en'
            ? 'When you run a process immune to terminal hangups using the utility from Q3, it automatically redirects standard output and standard error so they are not lost.'
            : 'เมื่อคุณรัน Process ด้วยเครื่องมือจาก Q3 มันจะทำการ Redirect Standard Output และ Standard Error โดยอัตโนมัติเพื่อไม่ให้ข้อมูลสูญหาย'}
        </p>

        <SetQuestion 
          id="T4"
          questionText={currentLang === 'en' ? "What is the default filename created to collect this output?" : "ชื่อไฟล์เริ่มต้นที่ถูกสร้างขึ้นเพื่อเก็บ Output นี้คืออะไร?"}
          correctAnswer="nohup.out"
          explanation="By default, nohup appends all output to a file named nohup.out in the current directory."
        />
      </section>

      <section className="lesson" id="T5">
        <h2>Q5: Terminal Signals</h2>
        <p>
          {currentLang === 'en'
            ? 'You have a stubborn background script that refuses to shut down when you send the default termination signal. You need to force the kernel to terminate it instantly.'
            : 'คุณมีสคริปต์ดื้อรั้นที่ไม่ยอมปิดตัวเมื่อได้รับ Signal เริ่มต้น คุณจำเป็นต้องบังคับให้ Kernel ปิดมันทันที'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ kill -[SIGNAL_NUMBER] &lt;pid&gt;</span>
          </div>
        </div>

        <SetQuestion 
          id="T5"
          questionText={currentLang === 'en' ? "Which exact signal number forces the kernel to instantly kill a process?" : "Signal Number ใดที่บังคับให้ Kernel ปิด Process ทันที?"}
          correctAnswer="9"
          explanation="Signal 9 (SIGKILL) cannot be caught or ignored by the application. The kernel terminates it immediately."
        />
      </section>

      <section className="lesson" id="T6">
        <h2>Q6: systemd Verification</h2>
        <p>
          {currentLang === 'en'
            ? 'You have successfully deployed a service file in `/etc/systemd/system/`. You need to ensure it is configured to start automatically on system boot.'
            : 'คุณสร้าง Service File ใน `/etc/systemd/system/` เสร็จเรียบร้อยแล้ว คุณต้องตรวจสอบให้แน่ใจว่ามันถูกตั้งค่าให้เปิดทำงานอัตโนมัติเมื่อเปิดเครื่อง'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ systemctl is-[STATE] my-service</span>
          </div>
        </div>

        <SetQuestion 
          id="T6"
          questionText={currentLang === 'en' ? "What specific command flag verifies if a service will start on boot? (e.g., is-active, is-failed, etc.)" : "คำสั่งใดที่ใช้ตรวจสอบว่า Service จะทำงานอัตโนมัติเมื่อเปิดเครื่องหรือไม่? (เช่น is-active, is-failed)"}
          correctAnswer="is-enabled"
          explanation="systemctl is-enabled checks if the symlinks exist in the multi-user.target.wants directory, ensuring it runs on boot."
        />
      </section>

      <section className="lesson" id="T7">
        <h2>Q7: Network Listening</h2>
        <p>
          {currentLang === 'en'
            ? 'When running a service that exposes a port, you need to verify if the OS is actually listening on that port. The legacy command is netstat, but the modern replacement is socket statistics.'
            : 'เมื่อรัน Service ที่มีการใช้พอร์ต คุณต้องตรวจสอบว่าระบบปฏิบัติการกำลังเปิดรับการเชื่อมต่อที่พอร์ตนั้นหรือไม่ คำสั่งเก่าคือ netstat แต่ปัจจุบันเราใช้เครื่องมือตรวจสอบ socket แทน'}
        </p>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="terminal-title">sysadmin@int134:~</div>
          </div>
          <div className="terminal-body">
            <span className="ln">sysadmin@int134:~$ &lt;command&gt; -tln</span>
          </div>
        </div>

        <SetQuestion 
          id="T7"
          questionText={currentLang === 'en' ? "What is the two-letter command used to inspect listening TCP ports?" : "คำสั่งสองตัวอักษรที่ใช้ตรวจสอบ TCP Port ที่กำลังทำงานอยู่คือคำสั่งใด?"}
          correctAnswer="ss"
          explanation="The 'ss' command (socket statistics) is the modern, faster replacement for netstat."
        />
      </section>

      <section className="lesson" id="T8">
        <h2>Q8: Load Averages</h2>
        <p>
          {currentLang === 'en'
            ? 'When monitoring system performance with interactive tools like top or htop, the top row displays load averages representing CPU utilization over three distinct timeframes.'
            : 'เมื่อตรวจสอบประสิทธิภาพระบบด้วยเครื่องมืออย่าง top หรือ htop แถวบนสุดจะแสดงค่า Load Average ซึ่งบ่งบอกถึงการใช้งาน CPU ในสามช่วงเวลา'}
        </p>

        <SetQuestion 
          id="T8"
          questionText={currentLang === 'en' ? "The third load average number represents the average load over the last how many minutes?" : "ตัวเลข Load Average ตัวที่สาม แสดงค่าเฉลี่ยในช่วงกี่นาทีที่ผ่านมา?"}
          correctAnswer="15"
          explanation="The three numbers represent 1-minute, 5-minute, and 15-minute load averages."
        />
      </section>

      <section className="lesson" id="T9">
        <h2>Q9: systemd Reload</h2>
        <p>
          {currentLang === 'en'
            ? 'You modify a .service file using nano. When you check its status, systemd displays a warning because the file on disk no longer matches the configuration loaded in memory.'
            : 'คุณแก้ไขไฟล์ .service ด้วย nano เมื่อเช็คสถานะ systemd จะแสดงคำเตือนเพราะไฟล์ในดิสก์ไม่ตรงกับคอนฟิกูเรชันที่โหลดอยู่ในหน่วยความจำ'}
        </p>

        <SetQuestion 
          id="T9"
          questionText={currentLang === 'en' ? "Which systemctl command instructs systemd to re-read all unit files from disk?" : "คำสั่ง systemctl ใดที่ใช้บอกให้ systemd โหลดไฟล์ Unit ใหม่จากดิสก์?"}
          correctAnswer="daemon-reload"
          explanation="systemctl daemon-reload is strictly required every time you edit a .service file."
        />
      </section>

      <section className="lesson" id="T10">
        <h2>Q10: Service Logs</h2>
        <p>
          {currentLang === 'en'
            ? 'Instead of logging to nohup.out or text files, systemd captures all standard output centrally in the system journal.'
            : 'แทนที่จะบันทึก Log ลงใน nohup.out หรือ Text File อื่นๆ systemd จะเก็บ Standard Output ทั้งหมดไว้ที่ส่วนกลางใน System Journal'}
        </p>

        <SetQuestion 
          id="T10"
          questionText={currentLang === 'en' ? "What command is used to read these logs for a specific service? (Exclude the -u flag in your answer)" : "คำสั่งใดที่ใช้ดู Log ของ Service เฉพาะเจาะจง? (ไม่ต้องใส่ flag -u ในคำตอบ)"}
          correctAnswer="journalctl"
          explanation="journalctl -u service-name is the standard way to debug backend applications deployed via systemd."
        />
      </section>

      <section className="lesson" id="T11">
        <h2>Q11: Auto Restart</h2>
        <p>
          {currentLang === 'en'
            ? 'Your application crashes. Because your service file contains Restart=always, systemd immediately spins up a new instance.'
            : 'แอปพลิเคชันของคุณเกิด Crash แต่เนื่องจากในไฟล์ Service มีการกำหนด Restart=always ไว้ systemd จึงเริ่มทำงาน Instance ใหม่ทันที'}
        </p>

        <SetQuestion 
          id="T11"
          questionText={currentLang === 'en' ? "Will the new process instance have the same Process ID (PID) as the crashed instance? (yes or no)" : "Process Instance ใหม่จะมีหมายเลข Process ID (PID) เดียวกับตัวที่ Crash ไปหรือไม่? (ตอบ yes หรือ no)"}
          correctAnswer="no"
          explanation="PIDs are unique and incremental. When a process dies and restarts, it always receives a new PID."
        />
      </section>

      <section className="lesson" id="T12">
        <h2>Q12: Reboot Survival</h2>
        <p>
          {currentLang === 'en'
            ? 'Deploying applications properly ensures resilience against hardware restarts and maintenance cycles.'
            : 'การ Deploy แอปพลิเคชันที่ถูกต้องต้องรับประกันได้ว่ามันจะกลับมาทำงานแม้จะมีการรีสตาร์ทฮาร์ดแวร์หรือการซ่อมบำรุง'}
        </p>

        <SetQuestion 
          id="T12"
          questionText={currentLang === 'en' ? "Does a background script started purely with nohup (e.g., nohup ./script.sh &) survive a machine reboot? (yes or no)" : "สคริปต์ที่รันใน Background ด้วยคำสั่ง nohup อย่างเดียว จะกลับมาทำงานเองหรือไม่หากเครื่องเซิร์ฟเวอร์รีบูต? (ตอบ yes หรือ no)"}
          correctAnswer="no"
          explanation="nohup only protects against shell termination (logout). It does not configure the OS to restart the process on boot. Only 'systemctl enable' handles boot initialization."
        />
      </section>

    </main>
  );
}
