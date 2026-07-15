const app = document.getElementById("app");
const demoLogin = {
  username: "aayush",
  password: "bit123",
};

const semData = {
  I: {
    session: "(MO2024) ENGINEERING EXAMINATION (I SEM)",
    term: "I",
    sgpa: "7.41",
    totalCredits: "22.00",
    totalGrade: "163.00",
    rows: [
      ["1", "CE24101", "ENVIRONMENTAL SCIENCE", "2", "B", "8.00", "16.00"],
      ["2", "CH24101", "CHEMISTRY", "4", "C", "7.00", "28.00"],
      ["3", "CH24102", "CHEMISTRY LAB", "1", "A", "9.00", "9.00"],
      ["4", "EC24101", "BASIC ELECTRONICS", "3", "D", "6.00", "18.00"],
      ["5", "EC24102", "BASIC ELECTRONICS LAB", "1", "B", "8.00", "8.00"],
      ["6", "MA24101", "MATHEMATICS-I", "4", "B", "8.00", "32.00"],
      ["7", "MC24103", "PT AND GAMES", "1", "A", "9.00", "9.00"],
      ["8", "ME24101", "BASICS OF MECHANICAL ENGINEERING", "3", "D", "6.00", "18.00"],
      ["9", "ME24102", "ENGINEERING GRAPHICS", "2", "A", "9.00", "18.00"],
      ["10", "PE24102", "WORKSHOP PRACTICE", "1", "C", "7.00", "7.00"],
    ],
  },
  II: {
    session: "(SP2025) ENGINEERING EXAMINATION",
    term: "II",
    sgpa: "7.42",
    totalCredits: "22.50",
    totalGrade: "167.00",
    rows: [
      ["1", "BE24101", "BIOLOGICAL SCIENCE FOR ENGINEERS", "2", "C", "7.00", "14.00"],
      ["2", "CS24101", "PROGRAMMING FOR PROBLEM SOLVING", "4", "B", "8.00", "32.00"],
      ["3", "CS24102", "PROGRAMMING FOR PROBLEM SOLVING LAB", "1", "A+", "10.00", "10.00"],
      ["4", "EE24101", "BASICS OF ELECTRICAL ENGINEERING", "3", "D", "6.00", "18.00"],
      ["5", "EE24102", "ELECTRICAL ENGINEERING LAB", "1", "B", "8.00", "8.00"],
      ["6", "HS24131", "COMMUNICATION SKILL - I", "1.5", "B", "8.00", "12.00"],
      ["7", "MA24103", "MATHEMATICS-II", "4", "C", "7.00", "28.00"],
      ["8", "MC24108", "PT AND GAMES", "1", "A+", "10.00", "10.00"],
      ["9", "PH24101", "PHYSICS", "4", "C", "7.00", "28.00"],
      ["10", "PH24102", "PHYSICS LAB", "1", "C", "7.00", "7.00"],
    ],
  },
  III: {
    session: "(MO2025) ENGINEERING EXAMINATION",
    term: "III",
    sgpa: "7.087",
    totalCredits: "23.00",
    totalGrade: "163.00",
    rows: [
      ["1", "EC24201", "ELECTRONIC DEVICES", "4", "B", "8.00", "32.00"],
      ["2", "EC24202", "ELECTRONIC DEVICES LAB", "1", "B", "8.00", "8.00"],
      ["3", "EC24203", "DIGITAL SYSTEM DESIGN", "3", "C", "7.00", "21.00"],
      ["4", "EC24204", "DIGITAL SYSTEM DESIGN LAB", "1", "B", "8.00", "8.00"],
      ["5", "EC24205", "NETWORK THEORY", "4", "D", "6.00", "24.00"],
      ["6", "EC24209", "PROBABILITY AND RANDOM PROCESSES", "3", "E", "5.00", "15.00"],
      ["7", "MT24131", "UHV-II: UNDERSTANDING HARMONY", "3", "B", "8.00", "24.00"],
      ["8", "EC24207", "SIGNALS AND SYSTEMS", "3", "C", "7.00", "21.00"],
      ["9", "MC24203", "PT AND GAMES", "1", "A+", "10.00", "10.00"],
    ],
  },
  IV: {
    session: "(SP2026) ENGINEERING EXAMINATION",
    term: "IV",
    sgpa: "6.71",
    totalCredits: "21.00",
    totalGrade: "141.00",
    rows: [
      ["1", "EC24251", "Analog Circuits", "4", "C", "7.00", "28.00"],
      ["2", "EC24252", "Analog Circuits Lab", "1", "D", "6.00", "6.00"],
      ["3", "EC24253", "Analog Communication", "4", "E", "5.00", "20.00"],
      ["4", "EC24255", "Computer Architecture", "3", "C", "7.00", "21.00"],
      ["5", "EC24257", "VLSI Design", "4", "E", "5.00", "20.00"],
      ["6", "EC24258", "VLSI Design Lab", "1", "C", "7.00", "7.00"],
      ["7", "HS24211", "INDIAN KNOWLEDGE SYSTEM", "-", "A+", "10.00", "-"],
      ["8", "MC24207", "PT AND GAMES", "1", "A", "9.00", "9.00"],
      ["9", "MO24201", "MASSIVE OPEN ONLINE COURSE -I", "3", "A+", "10.00", "30.00"],
    ],
  },
};

let activeView = "login";
let activeTerm = "IV";

function imageOrFallback(src, className, fallbackText) {
  return `<img class="${className}" src="${src}" alt="" onerror="this.outerHTML='<span class=&quot;${className.includes("mini") ? "juno-fallback" : "seal-fallback"}&quot;>${fallbackText}</span>'">`;
}

function renderLogin() {
  app.innerHTML = `
    <section class="login-page">
      <div class="login-shell">
        <div class="login-copy">
          ${imageOrFallback("assets/bit-logo.png", "seal", "BIT<br>MESRA")}
          <h1>BIRLA INSTITUTE OF TECHNOLOGY, MESRA</h1>
          <h2>Institute Vision</h2>
          <p>To become a globally recognized academic institution in consonance with the social, economic and ecological environment, striving continuously for excellence in education, research and technological service to the national needs.</p>
          <h2>Institute Mission</h2>
          <p>1. To educate students at Undergraduate, Post Graduate, Doctoral and Post Doctoral levels to perform challenging engineering and managerial jobs in industry<br>
          2. To provide excellent research and development facilities to take up Ph.D programmes and research projects<br>
          3. To develop effective teaching and learning skills and state-of-the-art research potential of the faculty<br>
          4. To build national capabilities in technology, education and research in emerging areas<br>
          5. To provide excellent technological services to satisfy the requirements of the industry and overall academic needs of society</p>
        </div>
        <form class="login-card" id="loginForm">
          <h2>Welcome! Please login to continue.</h2>
          <input id="username" placeholder="Enter username" />
          <div class="password-row">
            <input id="password" placeholder="Enter password" type="password" />
            <button class="eye" type="button">&#9673;</button>
          </div>
          <div id="loginError" class="login-error"></div>
          <button class="primary-btn" type="submit">Login</button>
          <a class="login-link" href="#">Forgot password?</a>
          <div class="login-register">Applicant Employee Registration</div>
        </form>
      </div>
      <footer class="login-footer"><span>Terms & Conditions</span><span>Powered by JUNO Campus</span></footer>
    </section>
  `;
  document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    if (username !== demoLogin.username || password !== demoLogin.password) {
      document.getElementById("loginError").textContent = "Invalid username or password";
      return;
    }
    activeView = "dashboard";
    render();
  });
}

function chrome() {
  return `
    <section class="erp">
      <header class="topbar">
        <div class="brand">
          ${imageOrFallback("assets/juno-logo.png", "mini-logo", "JUNO")}
          ${imageOrFallback("assets/bit-logo.png", "mini-logo", "BIT")}
        </div>
        <div class="top-icons"><span>&#128227;</span><span>&#9638;</span><span>&#8599;</span></div>
        <div class="userbox">
          <div>Aayush Arya<span class="role">Student</span></div>
          <img class="profile-pic" src="assets/profile.jpg" alt="" onerror="this.src='assets/references/dashboard.png'">
          <span class="gear">&#9881;</span>
        </div>
      </header>
      <nav class="nav">
        <button>Personal &#8964;</button>
        <button id="resultNav">Academic Functions &#8964;</button>
        <button>Student Academic Fees Payment</button>
        <button>Student Hostel Fees Details</button>
      </nav>
      <div id="page"></div>
      <footer class="erp-footer">
        <div class="footer-links"><span>Support</span><span>Blogs</span><span>Career</span><span>Forum</span><div class="powered">Powered by <strong>JUNO Campus</strong></div></div>
        <div class="footer-juno">JUNO</div>
      </footer>
    </section>
  `;
}

function renderDashboard() {
  app.innerHTML = chrome();
  document.getElementById("page").innerHTML = `
    <section class="dashboard-layout">
      <aside>
        <div class="side-card">
          <dl class="student-meta">
            <dt>Enrollment No.</dt><dd>-</dd>
            <dt>Programme</dt><dd>(P) BTECH ECE BT0108</dd>
            <dt>Semester</dt><dd>2024-2028-V (MO 2026)</dd>
            <dt>Division</dt><dd>Sec-A</dd>
            <dt>Batch</dt><dd>2024 - 2028</dd>
            <dt>Unique No.</dt><dd>BTECH/15206/24</dd>
            <dt>Student Unique ID</dt><dd>-</dd>
          </dl>
          <button class="outline-btn">Load Admission Link</button>
        </div>
        <div class="side-card quick">
          <h2>Quick Links</h2>
          <p>Open common student actions directly.</p>
          <div class="quick-list">
            ${["&#128100; Profile", "&#9745; Attendance", "&#128227; Announcement", "&#9998; Assessments", "&#9636; Courses", "&#9711; Time Table", "&#8377; Fees Details", "&#9637; Library"].map((x) => `<button class="quick-link">${x}</button>`).join("")}
          </div>
        </div>
      </aside>
      <section class="main-stack">
        ${["Today's Schedule|Today's timetable stays unloaded until the student asks for it.|Click Load to fetch today's sessions.", "Tasks|Student task tray items, loaded only when requested.|Click Load to fetch pending tasks.", "Builtenboard|Recent posts from the bulletin area.|Click Load to open bulletin content."].map((item) => {
          const [title, sub, line] = item.split("|");
          return `<article class="dash-card"><h2>${title}</h2><p>${sub}</p><p>${line}</p><button class="load-btn">Load</button></article>`;
        }).join("")}
      </section>
    </section>
  `;
  bindNav();
}

function renderResult() {
  app.innerHTML = chrome();
  const data = semData[activeTerm];
  document.getElementById("page").innerHTML = `
    <section class="result-page">
      <div class="crumb"><span>ACADEMIC FUNCTIONS &raquo; UNIVERSITY EXAM/RESULT &raquo; AUTONOMOUS STUDENT RESULT</span><span class="clock">JUL 15, 2026&nbsp;&nbsp; 10:26:03 PM</span></div>
      <div class="form-shell">
        <div class="form-frame">
          <div class="field"><label>Exam Session <span class="req">*</span></label><select><option>${data.session}</option></select></div>
          <div class="field"><label>Term <span class="req">*</span></label><select id="termSelect">${Object.keys(semData).map((term) => `<option ${term === activeTerm ? "selected" : ""}>${term}</option>`).join("")}</select></div>
          <button class="submit-btn">&#9656; Submit</button>
        </div>
      </div>
      <div class="result-shell">
        <div class="tab-label">&#9754; Provisional Result</div>
        <div class="result-frame">
          <section class="identity-card">
            <div class="identity-top">
              <div>${imageOrFallback("assets/bit-logo.png", "top-seal", "BIT<br>MESRA")}</div>
              <div class="center-title">
                <strong>BIRLA INSTITUTE OF TECHNOLOGY MESRA</strong><br><br>
                Campus - Mesra<br>
                <strong>[ Bachelor of Technology (Electronics and Communication Engineering) ]</strong>
              </div>
              <img class="student-photo" src="assets/profile.jpg" alt="" onerror="this.style.display='none'">
            </div>
            <div class="student-info">
              <div><span>Student Name :</span><strong>Aayush Arya</strong></div>
              <div><span>Roll No :</span><strong>BTECH/15206/24</strong></div>
              <div><span>ABC ID:</span></div>
              <div><span>Exam :</span><strong>${data.session}</strong></div>
              <div><span>Term :</span><strong>${data.term}</strong></div>
              <div></div>
            </div>
          </section>
          <section class="marks-wrap">
            <table>
              <thead><tr><th>Sr.No</th><th>Course Code</th><th>Course</th><th>Course Credit (C)</th><th>Grade</th><th>Pointer (G)</th><th>Credit Grade (C*G)</th></tr></thead>
              <tbody>${data.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
              <tfoot><tr><td></td><td></td><td>TOTAL</td><td>${data.totalCredits}</td><td></td><td>-</td><td>${data.totalGrade}</td></tr></tfoot>
            </table>
          </section>
          <div class="sgpa">SGPA : ${data.sgpa}</div>
        </div>
        <section class="notice-card">
          <strong>Disclaimer :</strong>
          <ol>
            <li>The result published on the ERP portal is to be considered <strong>PROVISIONAL.</strong></li>
            <li>These results should not be copied, reproduced, published, uploaded, transmitted, distributed or dealt with in any manner without the express authorization of <strong>BIRLA INSTITUTE OF TECHNOLOGY MESRA.</strong> Final results shall be reflected in the Grade Card.</li>
            <li>The Office of the CoE shall have complete authority to publish the verified results in the form of Grade Cards after all errors, omissions and corrections have been investigated and appropriate actions taken.</li>
            <li>In view of the results published on the portal being provisional, students should be aware that changes may happen in their final grades either in the form of improvement from lower to higher grade or adjustment in terms of higher grade to lower grade, as found during verification.</li>
          </ol>
        </section>
      </div>
    </section>
  `;
  document.getElementById("termSelect").addEventListener("change", (event) => {
    activeTerm = event.target.value;
    renderResult();
  });
  bindNav();
}

function bindNav() {
  document.getElementById("resultNav").addEventListener("click", () => {
    activeView = "result";
    render();
  });
}

function render() {
  if (activeView === "login") renderLogin();
  if (activeView === "dashboard") renderDashboard();
  if (activeView === "result") renderResult();
}

render();
