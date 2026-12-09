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
    rows: [
      ["1", "EC24251", "Analog Circuits", 4, "E"],
      ["2", "EC24252", "Analog Circuits Lab", 1, "C"],
      ["3", "EC24253", "Analog Communication", 4, "B"],
      ["4", "EC24255", "Computer Architecture", 3, "D"],
      ["5", "EC24257", "VLSI Design", 4, "E"],
      ["6", "EC24258", "VLSI Design Lab", 1, "D"],
      ["7", "HS24211", "Indian Knowledge System", 0, "A+"],
      ["8", "MC24208", "PT & Games", 1, "A+"],
      ["9", "MO24201", "Massive Open Online Course - I", 3, "A+"],
    ],
  },
  V: {
    session: "(MO2026) ENGINEERING EXAMINATION",
    term: "V",
    rows: [
      ["1", "ECMC24301", "Massive Open Online Course - I", 3, "A+"],
      ["2", "EC24300", "Project - I", 2, "B"],
      ["3", "EC24301", "Electromagnetic Fields and Waves", 4, "B"],
      ["4", "EC24303", "Digital Communication", 3, "E"],
      ["5", "EC24304", "Communication System Lab", 1, "A"],
      ["6", "EC24305", "Microprocessors", 3, "E"],
      ["7", "EC24306", "Microprocessors Lab", 1, "A"],
      ["8", "EC24307", "Data Communication and Computer Networking", 4, "C"],
      ["9", "EC24309", "Information Theory and Coding", 3, "E"],
    ],
  },
};

const gradePoints = { E: 5, D: 6, C: 7, B: 8, A: 9, "A+": 10 };
for (const term of ["IV", "V"]) {
  const result = semData[term];
  result.rows = result.rows.map(([number, code, course, credits, grade]) => {
    const points = gradePoints[grade];
    return [number, code, course, credits, grade, points, credits * points];
  });
  result.totalCredits = result.rows.reduce((total, row) => total + row[3], 0);
  result.totalGrade = result.rows.reduce((total, row) => total + row[6], 0);
  result.sgpa = (result.totalGrade / result.totalCredits).toFixed(2);
}

function renderLogin() {
  app.innerHTML = `
    <section class="panel login" aria-labelledby="title">
      <p class="tag">Course results demo</p>
      <h1 id="title">Student results</h1>
      <form id="loginForm">
        <label>Username<input name="username" autocomplete="username" required></label>
        <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
        <button type="submit">Sign in</button>
        <p id="loginError" role="alert"></p>
      </form>
    </section>`;
  document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (fields.get("username").trim() === demoLogin.username &&
        fields.get("password") === demoLogin.password) {
      renderResult("V");
      document.getElementById("termSelect").focus();
      return;
    }
    document.getElementById("loginError").textContent = "Invalid username or password.";
  });
}

function renderResult(term) {
  const data = semData[term];
  app.innerHTML = `
    <header class="topbar">
      <span>Course results demo</span>
      <button id="logout" type="button">Sign out</button>
    </header>
    <section class="panel results" aria-labelledby="title">
      <div class="heading">
        <div>
          <h1 id="title">Semester results</h1>
          <p>B.Tech in Electronics and Communication Engineering</p>
        </div>
        <label>Semester
          <select id="termSelect">
            ${Object.keys(semData).map((key) => `<option ${key === term ? "selected" : ""}>${key}</option>`).join("")}
          </select>
        </label>
      </div>
      <dl class="summary">
        <div><dt>Student</dt><dd>Aayush Arya</dd></div>
        <div><dt>Exam session</dt><dd>${data.session}</dd></div>
        <div><dt>SGPA</dt><dd class="sgpa">${data.sgpa}</dd></div>
      </dl>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Course grades">
        <table>
          <thead><tr><th scope="col">No.</th><th scope="col">Course code</th><th scope="col">Course</th><th scope="col">Earned credits</th><th scope="col">Grade</th><th scope="col">Credit grade</th></tr></thead>
          <tbody>${data.rows.map(([number, code, course, credits, grade, , creditGrade]) => `
            <tr><td>${number}</td><td>${code}</td><th scope="row">${course}</th><td>${credits}</td><td>${grade}</td><td>${Number(creditGrade)}</td></tr>`).join("")}</tbody>
          <tfoot><tr><th scope="row" colspan="3">Total</th><td>${Number(data.totalCredits)}</td><td></td><td>${Number(data.totalGrade)}</td></tr></tfoot>
        </table>
      </div>
    </section>`;
  document.getElementById("termSelect").addEventListener("change", (event) => {
    renderResult(event.target.value);
    document.getElementById("termSelect").focus();
  });
  document.getElementById("logout").addEventListener("click", () => {
    renderLogin();
    document.querySelector("input[name=username]").focus();
  });
}

renderLogin();
