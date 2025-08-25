import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    if (savedTheme) {
      setDarkMode(savedTheme === "true");
    }
  }, []);

  // Save theme preference
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <div className={`App ${darkMode ? "dark" : ""}`}>
      {/* Header / Nav */}
      <header>
        <div><strong>Joshua Ohuka</strong></div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#awards">Awards</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* Hero Section */}
      <section id="home">
        <h1>Data Scientist & Systems Analyst</h1>
        <p>
          Transforming complex data into clear, actionable insights.
          Versatile and detail-driven with 4+ years of experience in
          database management, analytics, optimization, and technical writing.
        </p>
        <div className="pills">
          <span className="pill">R</span>
          <span className="pill">SQL</span>
          <span className="pill">Excel</span>
          <span className="pill">Tableau</span>
          <span className="pill">Python</span>
          <span className="pill">Power BI</span>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <h2>About Me</h2>
        <p>
          I’m <strong>Joshua Ohuka</strong>, blending engineering fundamentals with analytics to build reliable,
          scalable data solutions. I enjoy turning messy, real-world
          data into systems, dashboards, and documentation that teams use.
        </p>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2>Skills & Proficiencies</h2>
        <div className="card">SQL Server / MySQL</div>
        <div className="card">R, Excel, Power BI, Tableau</div>
        <div className="card">ETL, Data Warehousing, Pipelines</div>
        <div className="card">Python (Intermediate)</div>
        <div className="card">JavaScript (Intermediate)</div>
        <div className="card">Technical Writing & Docs</div>
        <div className="card">Google Analytics</div>
        <div className="card">Git & GitHub</div>
      </section>

      {/* Projects */}
 <section id="projects">
  <h2>Selected Projects</h2>

  {/* Project 1 */}
  <div className="card">
    <h3>Project 1: Database Performance Optimization</h3>
    <p><strong>Client:</strong> Itabiyi Olayinka Consultants</p>
    <p>
      At Itabiyi Olayinka Consultants, reporting processes were hindered by 
      unoptimized queries and database schema inefficiencies. I investigated 
      performance bottlenecks, redesigned queries, and applied indexing 
      strategies to improve both speed and reliability of analytics.
    </p>
    <ul>
      <li><strong>Problem:</strong> Slow queries blocked reporting and analytics, causing delays for consultants and clients.</li>
      <li><strong>Tools:</strong> SQL, Excel, Visual Paradigm</li>
      <li><strong>Solution:</strong> Created targeted indexes, optimized query execution, and introduced schema changes. Designed a reporting dashboard linked to the optimized schema for real-time insights.</li>
      <li><strong>Impact:</strong> Reduced query execution time by 40%, enabling faster reporting and smoother workflows.</li>
    </ul>
    <details>
      <summary>View SQL Code</summary>
      <pre><code>{`CREATE INDEX idx_client_date ON transactions(client_id, transaction_date);

-- Identify slow queries using MySQL performance schema
SELECT SQL_TEXT, TIMER_WAIT/1000000000000 AS seconds
FROM performance_schema.events_statements_history_long
ORDER BY TIMER_WAIT DESC LIMIT 10;`}</code></pre>
    </details>
  </div>

  {/* Project 2 */}
  <div className="card">
    <h3>Project 2: User-Centric Documentation</h3>
    <p><strong>Client:</strong> Iatro Pharmacy</p>
    <p>
      At Iatro Pharmacy, business users and pharmacists struggled to interpret 
      dashboards and analytics outputs, limiting their ability to use insights 
      effectively. I carried out behavioral analysis and developed customized 
      documentation that made technical dashboards accessible to non-technical staff.
    </p>
    <ul>
      <li><strong>Problem:</strong> Users found dashboards confusing, reducing adoption and decision-making effectiveness.</li>
      <li><strong>Tools:</strong> Google Analytics, Excel, Canva</li>
      <li><strong>Solution:</strong> Conducted user behavior analysis, then produced simplified guides and infographics tailored to workflows.</li>
      <li><strong>Impact:</strong> Increased engagement with dashboards by 30%, enabling better tracking and informed management decisions.</li>
    </ul>
    <details>
      <summary>View JavaScript (Google Analytics) Code</summary>
      <pre><code>{`// Example of user behavior tracking setup in Google Analytics
ga('create', 'UA-XXXX-Y', 'auto');
ga('send', 'pageview');`}</code></pre>
    </details>
  </div>

  {/* Project 3 */}
  <div className="card">
    <h3>Project 3: Data Integration Workflow Automation</h3>
    <p><strong>Client:</strong> Itabiyi Olayinka Consultants</p>
    <p>
      The client’s datasets were scattered across systems, requiring manual entry 
      and reconciliation that frequently led to errors. I developed an automated 
      ETL workflow integrating data from SQL Server and Google Sheets into a 
      central repository, improving accuracy and accessibility.
    </p>
    <ul>
      <li><strong>Problem:</strong> Disconnected data sources led to duplication and inconsistency.</li>
      <li><strong>Tools:</strong> SQL Server, Google Sheets, VBA Macros</li>
      <li><strong>Solution:</strong> Designed and automated ETL pipelines that consolidated user and transaction records, with scheduled updates and consistency checks.</li>
      <li><strong>Impact:</strong> Reduced manual entry by 80% and improved trust in reporting dashboards used by consultants.</li>
    </ul>
    <details>
      <summary>View SQL Code</summary>
      <pre><code>{`MERGE INTO central_db.dbo.users AS target
USING staging_db.dbo.new_users AS source
ON target.user_id = source.user_id
WHEN MATCHED THEN
  UPDATE SET target.email = source.email
WHEN NOT MATCHED THEN
  INSERT (user_id, name, email)
  VALUES (source.user_id, source.name, source.email);`}</code></pre>
    </details>
  </div>

  {/* Project 4 */}
  <div className="card">
    <h3>Project 4: Maintenance Data Insights</h3>
    <p><strong>Client:</strong> Fertilizer and Superphosphate Company Limited</p>
    <p>
      The maintenance team faced frequent equipment breakdowns due to lack of 
      structured analysis of downtime logs. I cleaned, analyzed, and modeled the 
      maintenance data in R to uncover patterns and provide predictive insights 
      into failures, enabling preventive scheduling.
    </p>
    <ul>
      <li><strong>Problem:</strong> Frequent, unpredictable equipment failures reduced operational uptime.</li>
      <li><strong>Tools:</strong> Excel, R</li>
      <li><strong>Solution:</strong> Cleaned downtime logs, created models to flag high-risk equipment, and produced visual summaries to guide preventive maintenance.</li>
      <li><strong>Impact:</strong> Enabled proactive interventions, improving plant uptime and reducing emergency breakdowns.</li>
    </ul>
    <details>
      <summary>View R Code</summary>
      <pre><code>{`# Flagging high downtime equipment
maintenance_flag <- ifelse(
  equipment_downtime$hours > quantile(equipment_downtime$hours, 0.75),
  "Schedule Maintenance", "OK"
)

# Summarizing counts of flagged vs OK equipment
table(maintenance_flag)

# Visualize downtime distribution
hist(equipment_downtime$hours, main="Downtime Hours", xlab="Hours")`}</code></pre>
    </details>
  </div>
</section>



      {/* Experience */}
      <section id="experience">
        <h2>Work Experience</h2>
        <div className="card"><strong>Technical Writer (Freelance)</strong> — 2022–Present</div>
        <div className="card"><strong>Database Administrator</strong>, Itabiyi Olayinka Consultants — 2021–2023</div>
        <div className="card"><strong>Maintenance Technician</strong>, Fertilizer & Superphosphate — 2019–2020</div>
        <div className="card"><strong>Administrative Assistant</strong>, Latro Pharmacy — 2016–2018</div>
      </section>

      {/* Education */}
      <section id="education">
        <h2>Education</h2>
        <div className="card">B.Sc. Mechanical Engineering — University of Nigeria, Nsukka</div>
        <div className="card">CS/Science Training — Khemsafe Academy</div>
        <div className="card">IBM SkillsBuild — Data Fundamentals</div>
        <div className="card">Digital Skill-Up Africa — Data Reporting & Cybersecurity</div>
        <div className="card">Grasshopper by Google — JavaScript Proficiency</div>
      </section>

      {/* Awards */}
      <section id="awards">
        <h2>Awards & Achievements</h2>
        <div className="card">$18,000 Academic Scholarship — West Texas A&M</div>
        <div className="card">Tech Mastery Award — Digital Skill-Up Africa</div>
        <div className="card">IBM Data Fundamentals Certificate</div>
        <div className="card">JavaScript Proficiency — Grasshopper by Google</div>
      </section>

      {/* Testimonials */}
      <section id="testimonials">
        <h2>Testimonials</h2>
        <div className="card"><em>“Joshua is precise and adaptable. His ability to simplify complex data into usable insights made a huge impact.”</em> — Mr. Olayinka Itabiyi</div>
        <div className="card"><em>“His documentation made it easier for non-technical users to navigate our systems.”</em> — Aisha Bello</div>
        <div className="card"><em>“Joshua approaches every data challenge with curiosity and purpose.”</em> — Freelance Client</div>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2>Contact</h2>
        <div className="card">Email: <a href="mailto:joshua.ohuka@yahoo.com">joshua.ohuka@yahoo.com</a></div>
        <div className="card">Phone: <a href="tel:+2348189430375">+234 818 943 0375</a></div>
        <div className="card">GitHub: <a href="https://github.com/JoshuaOhuka" target="_blank" rel="noreferrer">github.com/JoshuaOhuka</a></div>
        <div className="card">LinkedIn: <a href="https://www.linkedin.com/in/joshua-ohuka-a7b623bb" target="_blank" rel="noreferrer">LinkedIn</a></div>
        <div className="card">Linktree: <a href="https://linktr.ee/JoshuaOhuka" target="_blank" rel="noreferrer">linktr.ee/JoshuaOhuka</a></div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        <a className="cv-button" href="/Joshua-Ohuka-CV.pdf" download>
          Download CV
        </a>
      </section>

      {/* Footer */}
      <footer>
        © 2025 Joshua Ohuka. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
