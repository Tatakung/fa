import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [activeRoom, setActiveRoom] = useState("all");
  const [activeProjectCat, setActiveProjectCat] = useState("all");

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: false,
        offset: 60,
      });
    }
  }, [activeRoom]);

  const handleRoomChange = (room) => {
    setActiveRoom(room);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const projects = [
    {
      id: 1,
      category: "thesis",
      categoryLabel: "โปรเจคจบปี 4",
      title: "ระบบ ERP สำหรับร้านชุดและเครื่องประดับ",
      description: [
        "บริหารจัดการสินค้า (ชุดและเครื่องประดับ) และบันทึกติดตามออเดอร์ เช่าชุด, ตัดชุด, เช่าเครื่องประดับ พร้อมออกใบเสร็จรับเงิน PDF",
        "มีระบบบันทึกรายจ่ายและบัญชีร้าน พร้อม Dashboard แสดงสถิติรายรับ-รายจ่าย รายเดือน/รายปี และกราฟสรุปยอด",
        "ช่วยลดระยะเวลาในการจัดการออเดอร์ และเพิ่มประสิทธิภาพการทำงานของพนักงานภายในร้าน",
      ],
      tech: ["Laravel", "PHP", "Bootstrap", "MySQL", "Chart.js"],
      link: "https://bitit0367.cpkkuhost.com",
      images: ["one1.png", "one3.png", "one44.png", "one55.png", "one66.png", "one777.png", "one878.png"],
    },
    {
      id: 2,
      category: "freelance",
      categoryLabel: "งานฟรีแลนซ์",
      title: "ระบบยื่นขอรับเงินสนับสนุนเกษตรกรชาวสวนยาง (กยท. ขอนแก่น)",
      description: [
        "พัฒนาระบบสำหรับยื่นแบบฟอร์มออนไลน์ แนบไฟล์เอกสาร และติดตามสถานะคำขอโครงการผ่านระบบ",
        "เจ้าหน้าที่ตรวจสอบเอกสารและอนุมัติโครงการได้ผ่านระบบ",
        "สามารถส่งออกเอกสารโครงการในรูปแบบไฟล์ PDF ลดขั้นตอนงานเอกสาร",
      ],
      tech: ["Laravel", "PHP", "Bootstrap", "MySQL"],
      link: "https://khonkaenraot.com/",
      images: ["15.png"],
    },
    {
      id: 3,
      category: "webapp",
      categoryLabel: "เว็บแอปพลิเคชัน",
      title: "ระบบร้านค้าออนไลน์ (E-Commerce)",
      description: [
        "พัฒนา RESTful API สำหรับจัดการหมวดหมู่ เพิ่มสินค้า ตะกร้าสินค้า และคำสั่งซื้อ",
        "ออกแบบฐานข้อมูล และใช้ Prisma ORM จัดการข้อมูล",
        "ใช้ JWT Token และ Middleware ยืนยันตัวตน พร้อมสร้างใบเสร็จ PDF อัตโนมัติ",
      ],
      tech: ["React.js", "Node.js", "Express.js", "MySQL", "Prisma ORM"],
      link: "https://ecom-shop-user.vercel.app/",
      images: ["16.png", "17.png", "18.png", "20.png", "21.png", "22.png"],
    },
    {
      id: 4,
      category: "webapp",
      categoryLabel: "เว็บแอปพลิเคชัน",
      title: "ระบบอ่านบล็อก / เขียนบล็อก",
      description: [
        "แยกส่วนผู้อ่านกับผู้เขียนชัดเจน",
        "อ่านบล็อก / เขียนบล็อก / คอมเมนต์พูดคุย และแยกหมวดหมู่เนื้อหา",
      ],
      tech: ["Python", "Django", "HTML/CSS/JS", "Bootstrap"],
      link: "https://tatakung.pythonanywhere.com/",
      images: ["joyta1.png", "joyta2.png", "joyta3.png"],
    },
  ];

  const filteredProjects =
    activeProjectCat === "all"
      ? projects
      : projects.filter((item) => item.category === activeProjectCat);

  return (
    <div className="sakunthai-house">
      {/* แถบนำทางประจำบ้าน */}
      <nav className="navbar navbar-expand-lg sticky-top house-nav">
        <div className="container">
          <button
            className="navbar-brand house-logo border-0 bg-transparent"
            onClick={() => handleRoomChange("all")}
          >
            <i className="fas fa-door-open me-2"></i>sakunthai-home
          </button>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#houseRoomsNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="houseRoomsNav">
            <ul className="navbar-nav gap-1 align-items-center mt-2 mt-lg-0">
              <li className="nav-item">
                <button
                  className={`room-nav-btn ${activeRoom === "all" ? "active" : ""}`}
                  onClick={() => handleRoomChange("all")}
                >
                  <i className="fas fa-home me-1"></i> เดินชมทั้งบ้าน
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`room-nav-btn ${activeRoom === "profile" ? "active" : ""}`}
                  onClick={() => handleRoomChange("profile")}
                >
                  <i className="fas fa-id-card me-1"></i> ห้องประวัติ
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`room-nav-btn ${activeRoom === "skills" ? "active" : ""}`}
                  onClick={() => handleRoomChange("skills")}
                >
                  <i className="fas fa-toolbox me-1"></i> ห้องทักษะ
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`room-nav-btn ${activeRoom === "works" ? "active" : ""}`}
                  onClick={() => handleRoomChange("works")}
                >
                  <i className="fas fa-images me-1"></i> ห้องผลงาน
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`room-nav-btn ${activeRoom === "contact" ? "active" : ""}`}
                  onClick={() => handleRoomChange("contact")}
                >
                  <i className="fas fa-paper-plane me-1"></i> หน้าบ้าน / ติดต่อ
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* =========================================================
          ห้องที่ 1: ห้องนั่งเล่น (Welcome / Living Room)
         ========================================================= */}
      {activeRoom === "all" && (
        <header className="living-room-hero">
          <div className="container">
            <div className="hero-card" data-aos="fade-up">
              <div className="row align-items-center g-4">
                <div className="col-lg-4 text-center">
                  <div className="portrait-wrapper">
                    <img
                      src="enjoyjune.jpg"
                      alt="ศุภเชษฐ ชัยเลิศ"
                      className="portrait-img"
                    />
                  </div>
                </div>
                <div className="col-lg-8 text-center text-lg-start">
                  <div className="room-label">
                    <i className="fas fa-sparkles me-2"></i>ห้องนั่งเล่น • ยินดีต้อนรับ
                  </div>
                  <h1 className="hero-name mt-2">ศุภเชษฐ ชัยเลิศ</h1>
                  <p className="hero-tagline">
                    พื้นที่ส่วนตัวที่รวบรวมเรื่องราว ประวัติการศึกษา และผลงานของผมไว้เป็นสัดส่วน 
                    เลือกเดินเข้าชมทีละห้องด้านบน หรือเลื่อนลงเพื่อเดินชมบรรยากาศทั้งบ้านได้เลยครับ
                  </p>

                  {/* ปุ่มเข้าห้อง + ลิงก์โซเชียลด่วน */}
                  <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mt-4">
                    <button
                      onClick={() => handleRoomChange("profile")}
                      className="btn btn-rose-gradient"
                    >
                      เข้าห้องประวัติของฉัน
                    </button>
                    <button
                      onClick={() => handleRoomChange("works")}
                      className="btn btn-soft-pink"
                    >
                      เข้าห้องเก็บผลงาน
                    </button>
                  </div>

                  {/* แถบ Social ด่วนหน้าห้องนั่งเล่น */}
                  <div className="hero-socials d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mt-4 pt-2">
                    <a
                      href="https://www.instagram.com/luk__yaaa__/"
                      target="_blank"
                      rel="noreferrer"
                      className="mini-social-pill"
                      title="Instagram"
                    >
                      <i className="fab fa-instagram"></i> luk__yaaa__
                    </a>
                    <a
                      href="https://www.facebook.com/supached.chailoet.tatakung"
                      target="_blank"
                      rel="noreferrer"
                      className="mini-social-pill"
                      title="Facebook"
                    >
                      <i className="fab fa-facebook"></i> Facebook
                    </a>
                    <a
                      href="https://www.tiktok.com/@italers."
                      target="_blank"
                      rel="noreferrer"
                      className="mini-social-pill"
                      title="TikTok"
                    >
                      <i className="fab fa-tiktok"></i> @italers.
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      )}

      <main className="house-corridor">
        {/* =========================================================
            ห้องที่ 2: ห้องประวัติของฉัน (Profile Room)
           ========================================================= */}
        {(activeRoom === "all" || activeRoom === "profile") && (
          <section className="room-section" data-aos="fade-up">
            <div className="container">
              <div className="room-container">
                <div className="room-header">
                  <div>
                    <span className="room-badge">ROOM 01 • PROFILE</span>
                    <h2 className="room-title">ห้องประวัติของฉัน</h2>
                  </div>
                  <p className="room-subtitle mb-0">
                    เรื่องราวตัวตน การศึกษา และเส้นทางการเติบโต
                  </p>
                </div>

                <div className="row g-4 mt-2">
                  {/* มุมที่ 1: แนะนำตัว */}
                  <div className="col-lg-4">
                    <div className="corner-box h-100">
                      <div className="corner-icon">
                        <i className="fas fa-user-circle"></i>
                      </div>
                      <h4 className="corner-title">ข้อมูลส่วนตัว</h4>
                      <div className="info-item">
                        <span className="info-label">ชื่อ - นามสกุล</span>
                        <span className="info-value">ศุภเชษฐ ชัยเลิศ</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">สายงาน</span>
                        <span className="info-value">Full-Stack Web Developer</span>
                      </div>
                      <div className="info-item border-0 pb-0">
                        <span className="info-label">ตัวตน & ความชอบ</span>
                        <p className="info-desc mt-1 mb-0">
                          หลงใหลในการสร้างเว็บแอปพลิเคชันที่ใช้งานง่าย แก้ปัญหาได้จริง 
                          ชอบเรียนรู้เทคโนโลยีใหม่ๆ และใส่ใจรายละเอียดของงานออกแบบ
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* มุมที่ 2: การศึกษา */}
                  <div className="col-lg-4">
                    <div className="corner-box h-100 highlight-corner">
                      <div className="corner-icon">
                        <i className="fas fa-graduation-cap"></i>
                      </div>
                      <h4 className="corner-title">ประวัติการศึกษา</h4>
                      <div className="edu-highlight">
                        <span className="edu-tag">ปริญญาตรี</span>
                        <h5 className="edu-degree-name">สาขาวิชาเทคโนโลยีสารสนเทศ</h5>
                        <p className="edu-dept">วิทยาลัยการคอมพิวเตอร์</p>
                        <div className="edu-school">
                          <i className="fas fa-university me-2"></i>
                          มหาวิทยาลัยขอนแก่น (KKU)
                        </div>
                      </div>
                      <p className="info-desc mt-3 mb-0">
                        ปูพื้นฐานด้านการเขียนโปรแกรม การออกแบบระบบฐานข้อมูล การวิเคราะห์ระบบ 
                        และการพัฒนาซอฟต์แวร์แบบครบวงจร
                      </p>
                    </div>
                  </div>

                  {/* มุมที่ 3: เส้นทางประสบการณ์ */}
                  <div className="col-lg-4">
                    <div className="corner-box h-100">
                      <div className="corner-icon">
                        <i className="fas fa-compass"></i>
                      </div>
                      <h4 className="corner-title">เส้นทางสายงาน</h4>
                      <ul className="timeline-simple">
                        <li>
                          <strong>Programmer (Full-Time)</strong>
                          <span>พัฒนาระบบเว็บแอปพลิเคชันและดูแลระบบสารสนเทศ</span>
                        </li>
                        <li>
                          <strong>Freelance Web Developer</strong>
                          <span>ออกแบบและพัฒนาระบบจัดการข้อมูลให้องค์กรและธุรกิจ</span>
                        </li>
                        <li>
                          <strong>เป้าหมาย</strong>
                          <span>พัฒนาซอฟต์แวร์ที่มีคุณภาพ ใช้งานง่าย และช่วยให้ชีวิตผู้คนสะดวกขึ้น</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            ห้องที่ 3: ห้องเครื่องมือและทักษะ (Workshop Room)
           ========================================================= */}
        {(activeRoom === "all" || activeRoom === "skills") && (
          <section className="room-section" data-aos="fade-up">
            <div className="container">
              <div className="room-container">
                <div className="room-header">
                  <div>
                    <span className="room-badge">ROOM 02 • WORKSHOP</span>
                    <h2 className="room-title">ห้องทักษะและเครื่องมือ</h2>
                  </div>
                  <p className="room-subtitle mb-0">
                    แยกชั้นวางตามหมวดหมู่ความถนัด
                  </p>
                </div>

                <div className="row g-4 mt-2">
                  <div className="col-sm-6 col-lg-3">
                    <div className="shelf-card h-100">
                      <div className="shelf-top">
                        <i className="fas fa-laptop-code"></i>
                        <h5>Frontend</h5>
                      </div>
                      <div className="shelf-items">
                        <span>HTML5 / CSS3</span>
                        <span>JavaScript</span>
                        <span>React</span>
                        <span>Bootstrap</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-sm-6 col-lg-3">
                    <div className="shelf-card h-100">
                      <div className="shelf-top">
                        <i className="fas fa-server"></i>
                        <h5>Backend</h5>
                      </div>
                      <div className="shelf-items">
                        <span>PHP (Laravel)</span>
                        <span>Node.js (Express)</span>
                        <span>Python (Django)</span>
                        <span>RESTful APIs</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-sm-6 col-lg-3">
                    <div className="shelf-card h-100">
                      <div className="shelf-top">
                        <i className="fas fa-database"></i>
                        <h5>Database</h5>
                      </div>
                      <div className="shelf-items">
                        <span>MySQL</span>
                        <span>MariaDB</span>
                        <span>MongoDB</span>
                        <span>Prisma ORM</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-sm-6 col-lg-3">
                    <div className="shelf-card h-100">
                      <div className="shelf-top">
                        <i className="fas fa-tools"></i>
                        <h5>Tools & Others</h5>
                      </div>
                      <div className="shelf-items">
                        <span>Git & GitHub</span>
                        <span>Postman</span>
                        <span>Figma</span>
                        <span>DirectAdmin</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            ห้องที่ 4: ห้องแสดงผลงาน (Gallery Room)
           ========================================================= */}
        {(activeRoom === "all" || activeRoom === "works") && (
          <section className="room-section" data-aos="fade-up">
            <div className="container">
              <div className="room-container">
                <div className="room-header flex-wrap gap-3">
                  <div>
                    <span className="room-badge">ROOM 03 • GALLERY</span>
                    <h2 className="room-title">ห้องเก็บผลงาน</h2>
                  </div>

                  {/* ปุ่มแยกหมวดหมู่ย่อยภายในห้องผลงาน */}
                  <div className="gallery-filter d-flex flex-wrap gap-2">
                    <button
                      className={`filter-pill ${activeProjectCat === "all" ? "active" : ""}`}
                      onClick={() => setActiveProjectCat("all")}
                    >
                      ทั้งหมด ({projects.length})
                    </button>
                    <button
                      className={`filter-pill ${activeProjectCat === "thesis" ? "active" : ""}`}
                      onClick={() => setActiveProjectCat("thesis")}
                    >
                      โปรเจคจบปี 4
                    </button>
                    <button
                      className={`filter-pill ${activeProjectCat === "freelance" ? "active" : ""}`}
                      onClick={() => setActiveProjectCat("freelance")}
                    >
                      งานฟรีแลนซ์
                    </button>
                    <button
                      className={`filter-pill ${activeProjectCat === "webapp" ? "active" : ""}`}
                      onClick={() => setActiveProjectCat("webapp")}
                    >
                      เว็บแอปพลิเคชัน
                    </button>
                  </div>
                </div>

                <div className="row g-4 mt-2">
                  {filteredProjects.map((project) => (
                    <div className="col-md-6" key={project.id}>
                      <div className="gallery-item-card h-100 d-flex flex-column">
                        {/* Carousel รูปภาพ */}
                        <div
                          id={`carouselProject${project.id}`}
                          className="carousel slide gallery-carousel"
                          data-bs-ride="carousel"
                        >
                          <div className="carousel-inner">
                            {project.images.map((img, i) => (
                              <div
                                className={`carousel-item ${i === 0 ? "active" : ""}`}
                                key={i}
                              >
                                <img
                                  src={img}
                                  className="d-block w-100 gallery-img"
                                  alt={project.title}
                                />
                              </div>
                            ))}
                          </div>
                          {project.images.length > 1 && (
                            <>
                              <button
                                className="carousel-control-prev"
                                type="button"
                                data-bs-target={`#carouselProject${project.id}`}
                                data-bs-slide="prev"
                              >
                                <span className="carousel-control-prev-icon"></span>
                              </button>
                              <button
                                className="carousel-control-next"
                                type="button"
                                data-bs-target={`#carouselProject${project.id}`}
                                data-bs-slide="next"
                              >
                                <span className="carousel-control-next-icon"></span>
                              </button>
                            </>
                          )}
                          <span className="gallery-cat-badge">{project.categoryLabel}</span>
                        </div>

                        <div className="gallery-body d-flex flex-column flex-grow-1">
                          <h4 className="gallery-title">{project.title}</h4>
                          <ul className="gallery-list">
                            {project.description.map((line, idx) => (
                              <li key={idx}>{line}</li>
                            ))}
                          </ul>

                          <div className="gallery-tech mt-auto pt-3">
                            {project.tech.map((t, idx) => (
                              <span key={idx}>{t}</span>
                            ))}
                          </div>

                          <div className="mt-4">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-rose-gradient btn-sm w-100"
                            >
                              <i className="fas fa-external-link-alt me-2"></i>เปิดดูเว็บไซต์
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================
            ห้องที่ 5: หน้าบ้าน / ช่องทางติดต่อ (Front Porch)
           ========================================================= */}
        {(activeRoom === "all" || activeRoom === "contact") && (
          <section className="room-section" data-aos="fade-up">
            <div className="container">
              <div className="room-container porch-box text-center">
                <span className="room-badge">ROOM 04 • FRONT PORCH</span>
                <h2 className="room-title mt-2">หน้าบ้าน & ช่องทางติดต่อ</h2>
                <p className="room-subtitle mx-auto mb-4" style={{ maxWidth: "560px" }}>
                  แวะมาทักทาย ติดตามไลฟ์สไตล์ หรือติดต่อร่วมงานกันได้ทุกช่องทางด้านล่างเลยครับ ยินดีต้อนรับเสมอครับ
                </p>

                {/* โซเชียลมีเดีย */}
                <div className="d-flex justify-content-center flex-wrap gap-3 mb-3">
                  <a
                    href="https://www.instagram.com/luk__yaaa__/"
                    target="_blank"
                    rel="noreferrer"
                    className="porch-contact-btn social-ig"
                  >
                    <i className="fab fa-instagram"></i>
                    <span>IG: luk__yaaa__</span>
                  </a>
                  <a
                    href="https://www.facebook.com/supached.chailoet.tatakung"
                    target="_blank"
                    rel="noreferrer"
                    className="porch-contact-btn social-fb"
                  >
                    <i className="fab fa-facebook"></i>
                    <span>Facebook: Supached Chailoet</span>
                  </a>
                  <a
                    href="https://www.tiktok.com/@italers."
                    target="_blank"
                    rel="noreferrer"
                    className="porch-contact-btn social-tt"
                  >
                    <i className="fab fa-tiktok"></i>
                    <span>TikTok: @italers.</span>
                  </a>
                </div>

                {/* ช่องทางติดต่องาน */}
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  <a href="mailto:supached.tata@gmail.com" className="porch-contact-btn">
                    <i className="fas fa-envelope"></i>
                    <span>supached.tata@gmail.com</span>
                  </a>
                  <a href="tel:+66993984272" className="porch-contact-btn">
                    <i className="fas fa-phone"></i>
                    <span>099-398-4272</span>
                  </a>
                  <a
                    href="https://line.me/ti/p/~supached111"
                    target="_blank"
                    rel="noreferrer"
                    className="porch-contact-btn"
                  >
                    <i className="fab fa-line"></i>
                    <span>Line: supached111</span>
                  </a>
                  <a
                    href="https://github.com/Tatakung"
                    target="_blank"
                    rel="noreferrer"
                    className="porch-contact-btn"
                  >
                    <i className="fab fa-github"></i>
                    <span>GitHub: Tatakung</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="house-footer text-center">
        <div className="container">
          <p className="mb-1 fw-semibold">sakunthai-home</p>
          <p className="mb-0 small">
            &copy; {new Date().getFullYear()} ศุภเชษฐ ชัยเลิศ. สงวนลิขสิทธิ์.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
