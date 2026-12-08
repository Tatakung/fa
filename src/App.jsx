import { useState } from "react";
import "./App.css";

function App() {
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = [
    {
      id: 1,
      category: "thesis",
      categoryLabel: "โปรเจคจบปี 4",
      title: "ระบบ ERP สำหรับร้านชุดและเครื่องประดับ",
      description: [
        "บริหารจัดการสินค้า (ชุดและเครื่องประดับ) และติดตามออเดอร์ เช่าชุด, ตัดชุด, เช่าเครื่องประดับ พร้อมออกใบเสร็จ PDF",
        "มีระบบบัญชีและ Dashboard แสดงกราฟสถิติรายรับ-รายจ่าย รายเดือน/รายปี เพื่อช่วยเจ้าของร้านตัดสินใจ",
        "ช่วยลดระยะเวลาการทำงานและจัดการออเดอร์ของพนักงานภายในร้าน",
      ],
      tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "Chart.js"],
      link: "https://bitit0367.cpkkuhost.com",
      image: "one1.png",
    },
    {
      id: 2,
      category: "freelance",
      categoryLabel: "งานฟรีแลนซ์",
      title: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกรชาวสวนยาง (กยท. ขอนแก่น)",
      description: [
        "ระบบยื่นแบบฟอร์มออนไลน์ แนบไฟล์เอกสาร และติดตามสถานะคำขอโครงการสำหรับเกษตรกร",
        "เจ้าหน้าที่สามารถตรวจสอบเอกสารและอนุมัติโครงการผ่านระบบได้ทันที",
        "ส่งออกเอกสารโครงการเป็นไฟล์ PDF ลดขั้นตอนงานเอกสาร",
      ],
      tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
      link: "https://khonkaenraot.com/",
      image: "15.png",
    },
    {
      id: 3,
      category: "webapp",
      categoryLabel: "เว็บแอปพลิเคชัน",
      title: "ระบบร้านค้าออนไลน์ (E-Commerce Platform)",
      description: [
        "พัฒนา RESTful API สำหรับจัดการหมวดหมู่ สินค้า ตะกร้าสินค้า และคำสั่งซื้อ",
        "ออกแบบฐานข้อมูลและจัดการข้อมูลด้วย Prisma ORM",
        "ระบบยืนยันตัวตนด้วย JWT Token พร้อมสร้างใบเสร็จ PDF อัตโนมัติ",
      ],
      tech: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM"],
      link: "https://ecom-shop-user.vercel.app/",
      image: "16.png",
    },
    {
      id: 4,
      category: "webapp",
      categoryLabel: "เว็บแอปพลิเคชัน",
      title: "แพลตฟอร์มอ่านและเขียนบล็อก (Blog Community)",
      description: [
        "แบ่งสิทธิ์การใช้งานชัดเจนระหว่างผู้อ่านและผู้เขียน",
        "รองรับการเขียนบทความ จัดหมวดหมู่ และระบบคอมเมนต์พูดคุย",
      ],
      tech: ["Python", "Django", "HTML/CSS/JS", "Bootstrap"],
      link: "https://tatakung.pythonanywhere.com/",
      image: "joyta1.png",
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  return (
    <div className="home-wrapper">
      {/* แถบเมนูด้านบน */}
      <nav className="navbar navbar-expand-lg sticky-top home-navbar">
        <div className="container">
          <a className="navbar-brand home-brand" href="#welcome">
            <i className="fas fa-home me-2"></i>sakunthai-home
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav gap-2">
              <li className="nav-item">
                <a className="nav-link" href="#welcome">หน้าแรก</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#profile">ประวัติของฉัน</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">ทักษะ & เครื่องมือ</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#works">ผลงาน</a>
              </li>
              <li className="nav-item">
                <a className="nav-link btn-contact-nav" href="#contact">ทักทาย / ติดต่อ</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* โซนที่ 1: หน้าต้อนรับเข้าบ้าน */}
      <header id="welcome" className="welcome-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 text-center">
              <div className="profile-frame">
                <img
                  src="enjoyjune.jpg"
                  alt="ศุภเชษฐ ชัยเลิศ"
                  className="profile-img"
                />
              </div>
            </div>
            <div className="col-lg-7 text-center text-lg-start">
              <span className="welcome-badge">
                <i className="fas fa-mug-hot me-2"></i>ยินดีต้อนรับสู่พื้นที่ของผม
              </span>
              <h1 className="welcome-title mt-3">
                สวัสดีครับ, ผม <span className="highlight-name">ศุภเชษฐ ชัยเลิศ</span>
              </h1>
              <p className="welcome-subtitle mt-3">
                บ้านหลังเล็กๆ ที่รวบรวมเรื่องราว การเติบโต การศึกษา และผลงานด้านการพัฒนาซอฟต์แวร์ของผมไว้ด้วยกัน 
                ยินดีที่ได้รู้จักและแลกเปลี่ยนไอเดียครับ
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mt-4">
                <a href="#profile" className="btn btn-home-primary">
                  รู้จักผมมากขึ้น
                </a>
                <a href="#works" className="btn btn-home-outline">
                  ชมผลงานทั้งหมด
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* โซนที่ 2: ประวัติของฉัน (แบ่งเป็นหมวดหมู่ชัดเจน) */}
      <section id="profile" className="section-padding">
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag">ABOUT ME</span>
            <h2 className="section-title">ประวัติของฉัน</h2>
            <p className="section-desc">ทำความรู้จักตัวตน การศึกษา และเส้นทางสายนักพัฒนาของผม</p>
          </div>

          <div className="row g-4">
            {/* หมวดที่ 1: แนะนำตัว */}
            <div className="col-md-4">
              <div className="story-card h-100">
                <div className="story-icon bg-soft-green">
                  <i className="fas fa-user"></i>
                </div>
                <h4 className="story-title">ข้อมูลทั่วไป</h4>
                <ul className="story-list">
                  <li><strong>ชื่อ-นามสกุล:</strong> ศุภเชษฐ ชัยเลิศ</li>
                  <li><strong>บทบาท:</strong> Full-Stack Web Developer</li>
                  <li><strong>ความสนใจ:</strong> การออกแบบระบบเว็บแอปพลิเคชัน, แก้ปัญหาด้วยโค้ด และเรียนรู้เทคโนโลยีใหม่ๆ</li>
                  <li><strong>สไตล์การทำงาน:</strong> เน้นใช้งานง่าย ตอบโจทย์ผู้ใช้จริง และโค้ดดูแลรักษาง่าย</li>
                </ul>
              </div>
            </div>

            {/* หมวดที่ 2: ประวัติการศึกษา */}
            <div className="col-md-4">
              <div className="story-card h-100">
                <div className="story-icon bg-soft-amber">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h4 className="story-title">ประวัติการศึกษา</h4>
                <div className="edu-box">
                  <span className="edu-degree">ระดับปริญญาตรี</span>
                  <h5 className="edu-major">สาขาวิชาเทคโนโลยีสารสนเทศ</h5>
                  <p className="edu-faculty">วิทยาลัยการคอมพิวเตอร์</p>
                  <p className="edu-uni">
                    <i className="fas fa-university me-2"></i>มหาวิทยาลัยขอนแก่น (KKU)
                  </p>
                </div>
                <p className="story-note mt-3">
                  ได้เรียนรู้ทั้งการเขียนโปรแกรม การออกแบบฐานข้อมูล การวิเคราะห์ระบบ และการทำโปรเจคจริงร่วมกับผู้ใช้งาน
                </p>
              </div>
            </div>

            {/* หมวดที่ 3: เส้นทางสายงาน */}
            <div className="col-md-4">
              <div className="story-card h-100">
                <div className="story-icon bg-soft-blue">
                  <i className="fas fa-briefcase"></i>
                </div>
                <h4 className="story-title">ประสบการณ์ & เส้นทาง</h4>
                <ul className="story-list">
                  <li>
                    <strong>นักพัฒนาซอฟต์แวร์ (Programmer):</strong> พัฒนาระบบเว็บแอปพลิเคชันทั้งฝั่ง Frontend และ Backend
                  </li>
                  <li>
                    <strong>นักพัฒนาอิสระ (Freelance):</strong> รับออกแบบและพัฒนาระบบสารสนเทศให้หน่วยงานและร้านค้า
                  </li>
                  <li>
                    <strong>เป้าหมาย:</strong> สร้างสรรค์ซอฟต์แวร์ที่ช่วยลดขั้นตอนการทำงานและสร้างคุณค่าให้ผู้ใช้งาน
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* โซนที่ 3: ทักษะและเครื่องมือ */}
      <section id="skills" className="section-padding bg-cream-alt">
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag">SKILLS & TOOLS</span>
            <h2 className="section-title">ทักษะและความถนัด</h2>
            <p className="section-desc">เครื่องมือและเทคโนโลยีที่ใช้ในการสร้างสรรค์ผลงาน</p>
          </div>

          <div className="row g-4">
            <div className="col-sm-6 col-lg-3">
              <div className="skill-box">
                <div className="skill-header">
                  <i className="fas fa-laptop-code"></i>
                  <h5>Frontend</h5>
                </div>
                <div className="skill-tags">
                  <span>HTML5 & CSS3</span>
                  <span>JavaScript</span>
                  <span>React</span>
                  <span>Bootstrap</span>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="skill-box">
                <div className="skill-header">
                  <i className="fas fa-server"></i>
                  <h5>Backend</h5>
                </div>
                <div className="skill-tags">
                  <span>PHP (Laravel)</span>
                  <span>Node.js (Express)</span>
                  <span>Python (Django)</span>
                  <span>RESTful APIs</span>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="skill-box">
                <div className="skill-header">
                  <i className="fas fa-database"></i>
                  <h5>Database</h5>
                </div>
                <div className="skill-tags">
                  <span>MySQL</span>
                  <span>MariaDB</span>
                  <span>MongoDB</span>
                  <span>Prisma ORM</span>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3">
              <div className="skill-box">
                <div className="skill-header">
                  <i className="fas fa-tools"></i>
                  <h5>Tools & Workflow</h5>
                </div>
                <div className="skill-tags">
                  <span>Git & GitHub</span>
                  <span>Postman</span>
                  <span>Figma</span>
                  <span>DirectAdmin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* โซนที่ 4: ผลงาน (แบ่งเป็นหมวดหมู่กดสลับดูได้) */}
      <section id="works" className="section-padding">
        <div className="container">
          <div className="section-header text-center mb-4">
            <span className="section-tag">PORTFOLIO</span>
            <h2 className="section-title">ห้องเก็บผลงาน</h2>
            <p className="section-desc">เลือกดูผลงานตามหมวดหมู่ที่สนใจได้เลยครับ</p>
          </div>

          {/* แถบหมวดหมู่ (Category Tabs) */}
          <div className="category-tabs d-flex justify-content-center flex-wrap gap-2 mb-5">
            <button
              className={`cat-btn ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => setActiveCategory("all")}
            >
              ทั้งหมด ({projects.length})
            </button>
            <button
              className={`cat-btn ${activeCategory === "thesis" ? "active" : ""}`}
              onClick={() => setActiveCategory("thesis")}
            >
              โปรเจคจบปี 4
            </button>
            <button
              className={`cat-btn ${activeCategory === "freelance" ? "active" : ""}`}
              onClick={() => setActiveCategory("freelance")}
            >
              งานฟรีแลนซ์
            </button>
            <button
              className={`cat-btn ${activeCategory === "webapp" ? "active" : ""}`}
              onClick={() => setActiveCategory("webapp")}
            >
              เว็บแอปพลิเคชัน
            </button>
          </div>

          {/* รายการผลงาน */}
          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div className="col-md-6" key={project.id}>
                <div className="work-card h-100 d-flex flex-column">
                  <div className="work-img-wrapper">
                    <img src={project.image} alt={project.title} className="work-img" />
                    <span className="work-badge">{project.categoryLabel}</span>
                  </div>
                  <div className="work-body d-flex flex-column flex-grow-1">
                    <h4 className="work-title">{project.title}</h4>
                    <ul className="work-desc-list">
                      {project.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                    <div className="work-tech-stack mt-auto pt-3">
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-home-primary btn-sm w-100"
                      >
                        <i className="fas fa-external-link-alt me-2"></i>เข้าชมเว็บไซต์
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* โซนที่ 5: ติดต่อ */}
      <section id="contact" className="section-padding bg-cream-alt">
        <div className="container">
          <div className="contact-box text-center">
            <span className="section-tag">CONTACT</span>
            <h2 className="section-title mt-2">แวะมาพูดคุยกันได้เสมอ</h2>
            <p className="section-desc mx-auto mb-4">
              หากสนใจร่วมงาน ปรึกษาเรื่องการทำเว็บไซต์ หรืออยากแลกเปลี่ยนพูดคุย สามารถติดต่อผมผ่านช่องทางด้านล่างนี้ได้เลยครับ
            </p>
            <div className="d-flex justify-content-center flex-wrap gap-3">
              <a href="mailto:supached.tata@gmail.com" className="contact-pill">
                <i className="fas fa-envelope text-danger"></i>
                <span>supached.tata@gmail.com</span>
              </a>
              <a href="tel:+66993984272" className="contact-pill">
                <i className="fas fa-phone text-success"></i>
                <span>099-398-4272</span>
              </a>
              <a
                href="https://line.me/ti/p/~supached111"
                target="_blank"
                rel="noreferrer"
                className="contact-pill"
              >
                <i className="fab fa-line text-success"></i>
                <span>Line: supached111</span>
              </a>
              <a
                href="https://github.com/Tatakung"
                target="_blank"
                rel="noreferrer"
                className="contact-pill"
              >
                <i className="fab fa-github text-dark"></i>
                <span>GitHub: Tatakung</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer text-center">
        <div className="container">
          <p className="mb-1 fw-semibold">sakunthai-home</p>
          <p className="mb-0 small text-muted">
            &copy; {new Date().getFullYear()} ศุภเชษฐ ชัยเลิศ. สงวนลิขสิทธิ์.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
