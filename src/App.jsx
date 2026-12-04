import { useState } from "react";
import profileImage from "./assets/daryl-profile.jpg";
import workspaceImage from "./assets/daryl-workspace.jpg";
import { motion } from "framer-motion";
import bookingImage from "./assets/screenshots/booking-system.png";
import vipImage from "./assets/screenshots/vip-verification.png";
import adminImage from "./assets/screenshots/admin-dashboard.png";
import socialImage1 from "./assets/screenshots/social-media/nhbe1.jpg";
import socialImage2 from "./assets/screenshots/social-media/nhbe2.jpg";
import socialImage3 from "./assets/screenshots/social-media/nhbe3.jpg";
import {
  Code2,
    Palette,
      Share2,
        ArrowUpRight,
          Download,
            Menu,
              Sparkles,
              } from "lucide-react";
              import "./App.css";

              const skills = [
                {
                    icon: Code2,
                        title: "Web Development",
                            description: "Building responsive and user-friendly websites.",
                              },
                                {
                                    icon: Palette,
                                        title: "Graphic Design",
                                            description: "Creating engaging visuals and digital designs.",
                                              },
                                                {
                                                    icon: Share2,
                                                        title: "Social Media Management",
                                                            description: "Creating content and managing online presence.",
                                                              },
                                                              ];

                                                              function App() {
                                                                const [selectedImage, setSelectedImage] = useState(null);
                                                                return (
                                                                    <main>
                                                                          <nav className="navbar">
                                                                                  <a href="#" className="logo">DL<span>.</span></a>
                                                                                          <div className="nav-links">
                                                                                                    <a href="#about">About</a>
                                                                                                              <a href="#skills">Skills</a>
                                                                                                                        <a href="#projects">Projects</a>
                                                                                                                                  <a href="#contact">Contact</a>
                                                                                                                                          </div>
                                                                                                                                                  <a href="#contact" className="nav-button">
                                                                                                                                                            Let's Talk <ArrowUpRight size={16} />
                                                                                                                                                                    </a>
                                                                                                                                                                          </nav>

                                                                                                                                                                                <section className="hero">
                                                                                                                                                                                        <motion.div
                                                                                                                                                                                                  className="hero-content"
                                                                                                                                                                                                            initial={{ opacity: 0, y: 35 }}
                                                                                                                                                                                                                      animate={{ opacity: 1, y: 0 }}
                                                                                                                                                                                                                                transition={{ duration: 0.8 }}
                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                  <div className="availability">
                                                                                                                                                                                                                                                              <span className="pulse"></span>
                                                                                                                                                                                                                                                                          OPEN TO OPPORTUNITIES
                                                                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                                                                              <p className="eyebrow">HELLO, I'M</p>

                                                                                                                                                                                                                                                                                                        <h1>
                                                                                                                                                                                                                                                                                                                    Daryl <span>Libres.</span>
                                                                                                                                                                                                                                                                                                                              </h1>

                                                                                                                                                                                                                                                                                                                                        <h2>
                                                                                                                                                                                                                                                                                                                                                    Digital Creative &amp;
                                                                                                                                                                                                                                                                                                                                                                <br />
                                                                                                                                                                                                                                                                                                                                                                            Aspiring Web Developer
                                                                                                                                                                                                                                                                                                                                                                                      </h2>

                                                                                                                                                                                                                                                                                                                                                                                                <p className="hero-description">
                                                                                                                                                                                                                                                                                                                                                                                                            I create digital experiences, meaningful visuals,
                                                                                                                                                                                                                                                                                                                                                                                                                        and engaging online presence through web development,
                                                                                                                                                                                                                                                                                                                                                                                                                                    graphic design, and social media management.
                                                                                                                                                                                                                                                                                                                                                                                                                                              </p>

                                                                                                                                                                                                                                                                                                                                                                                                                                                        <div className="hero-actions">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <a href="#projects" className="primary-button">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  Explore My Work <ArrowUpRight size={18} />
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              </a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          <a href="#about" className="secondary-button">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        About Me
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <div className="hero-footer">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <Sparkles size={16} />
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                Always learning. Always creating.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  </motion.div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          <motion.div
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    className="hero-visual"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              initial={{ opacity: 0, scale: 0.85 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        animate={{ opacity: 1, scale: 1 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  transition={{ duration: 1 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <div className="orb orb-one"></div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              <div className="orb orb-two"></div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <div className="profile-card">
  <img
    src={profileImage}
    alt="Daryl Libres"
    className="profile-image"
  />
  <div className="profile-overlay">
    <span className="profile-caption">CREATIVE MINDSET</span>
    <span className="profile-line"></span>
    <span className="profile-role">DESIGN · CODE · CREATE</span>
  </div>
</div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            <div className="floating-tag">✦ Creative Explorer</div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </motion.div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </section>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
<section id="about" className="section about-section">
  <div className="about-image-wrapper">
    <div className="about-image-glow"></div>
    <img
      src={workspaceImage}
      alt="Daryl Libres working creatively"
      className="about-image"
    />
    <div className="about-image-label">
      <span>✦</span> CREATIVITY IN ACTION
    </div>
  </div>

  <div className="about-content">
    <p className="section-label">01 / ABOUT ME</p>

    <h2>
      Turning ideas into <span>digital experiences.</span>
    </h2>

    <p className="section-description">
      I'm Daryl Libres, a digital creative interested in
      technology, design, and digital communication.
      I enjoy building websites, creating graphics, and
      helping brands connect with their audiences.
    </p>

    <p className="section-description">
      I'm continuously developing my skills through
      practice, creativity, and real-world projects.
      My goal is to turn ideas into meaningful digital
      experiences.
    </p>

    <div className="about-stats">
      <div>
        <strong>03</strong>
        <span>Creative Skills</span>
      </div>
      <div>
        <strong>∞</strong>
        <span>Ideas to Create</span>
      </div>
    </div>
  </div>
</section>


                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <section id="skills" className="section">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <p className="section-label">02 / WHAT I DO</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <h2>My creative <span>skill set.</span></h2>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <div className="skills-grid">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          {skills.map((skill, index) => {
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      const Icon = skill.icon;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  return (
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <motion.article
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                className="skill-card"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                key={skill.title}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                initial={{ opacity: 0, y: 25 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                whileInView={{ opacity: 1, y: 0 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                viewport={{ once: true }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                transition={{ delay: index * 0.15 }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              >
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              <Icon size={30} />
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              <h3>{skill.title}</h3>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              <p>{skill.description}</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </motion.article>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  })}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </section>

<section id="tools" className="section">
  <p className="section-label">03 / MY TOOLKIT</p>

    <h2>Tools I <span>work with.</span></h2>

      <div className="skills-grid">
          {[
                {
                        title: "Website Development",
                                tools: ["Google Apps Script", "Google Sheets", "VS Code", "GitHub Codespaces", "Vercel"]
                                      },
                                            {
                                                    title: "Video Editing",
                                                            tools: ["CapCut", "Adobe After Effects"]
                                                                  },
                                                                        {
                                                                                title: "Graphic Design",
                                                                                        tools: ["Canva"]
                                                                                              },
                                                                                                    {
                                                                                                            title: "Photo Editing",
                                                                                                                    tools: ["Adobe Photoshop", "PicsArt"]
                                                                                                                          },
                                                                                                                                {
                                                                                                                                        title: "AI Tools",
                                                                                                                                                tools: ["ChatGPT", "Claude", "Google Gemini"]
                                                                                                                                                      },
                                                                                                                                                            {
                                                                                                                                                                    title: "Productivity & Business",
                                                                                                                                                                            tools: ["Google Calendar", "Meta Business Suite", "Peddler POS"]
                                                                                                                                                                                  }
                                                                                                                                                                                      ].map((group, index) => (
                                                                                                                                                                                            <motion.article
                                                                                                                                                                                                    className="skill-card"
                                                                                                                                                                                                            key={group.title}
                                                                                                                                                                                                                    initial={{ opacity: 0, y: 25 }}
                                                                                                                                                                                                                            whileInView={{ opacity: 1, y: 0 }}
                                                                                                                                                                                                                                    viewport={{ once: true }}
                                                                                                                                                                                                                                            transition={{ delay: index * 0.1 }}
                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                          <h3>{group.title}</h3>
                                                                                                                                                                                                                                                                  <p>{group.tools.join(" · ")}</p>
                                                                                                                                                                                                                                                                        </motion.article>
                                                                                                                                                                                                                                                                            ))}
                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                              </section>



                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      <section id="projects" className="section projects-section">
  <p className="section-label">04 / SELECTED WORK</p>

  <h2>
    Projects I've <span>built.</span>
  </h2>

  <p className="section-description">
    Real projects where creativity meets practical problem-solving.
  </p>

  <div className="project-feature">
    <div className="project-heading">
      <div>
        <span className="project-category">WEB APPLICATION · BUSINESS AUTOMATION</span>
        <h3>Nail House By Ellie</h3>
      </div>
      <span className="project-number">01</span>
    </div>

    <p className="project-description">
      Built a custom booking and VIP membership management system
      from scratch using Google Apps Script and Google Sheets.
      The system helps manage customer appointments, verify VIP
      membership cards, and access administrative functions.
    </p>

    <div className="project-gallery">
        <button
            className="project-shot"
                onClick={() => setSelectedImage({
                      src: bookingImage,
                            title: "Online Booking"
                                })}
                                  >
                                      <img src={bookingImage} alt="Nail House booking system" />
                                          <span>01 — Online Booking</span>
                                            </button>
                                            
                                              <button
                                                  className="project-shot"
                                                      onClick={() => setSelectedImage({
                                                            src: vipImage,
                                                                  title: "VIP Verification"
                                                                      })}
                                                                        >
                                                                            <img src={vipImage} alt="VIP card verification" />
                                                                                <span>02 — VIP Verification</span>
                                                                                  </button>
                                                                                  
                                                                                    <button
                                                                                        className="project-shot"
                                                                                            onClick={() => setSelectedImage({
                                                                                                  src: adminImage,
                                                                                                        title: "Admin Dashboard"
                                                                                                            })}
                                                                                                              >
                                                                                                                  <img src={adminImage} alt="Admin dashboard" />
                                                                                                                      <span>03 — Admin Dashboard</span>
                                                                                                                        </button>
                                                                                                                        </div>

    <div className="project-tech">
      <span>Google Apps Script</span>
      <span>Google Sheets</span>
      <span>Web Application</span>
    </div>

    <div className="project-links">
      <a
        href="https://script.google.com/macros/s/AKfycbxiwP2aN5KVvSWgCtHB7N_zDVrcN7EKEycI-cbd4OXCOYmRmw3s2PAnMiiMfd5_I81pxA/exec"
        target="_blank"
        rel="noreferrer"
      >
        Booking & Admin System ↗
      </a>

      <a
        href="https://script.google.com/macros/s/AKfycbwTFXyR3CHtDZejrweCe_YtNTSWWUv91fo-t3NCXGyYldXeCxNKWsoV-Ft7idhzLGbnpw/exec"
        target="_blank"
        rel="noreferrer"
      >
        VIP Verification ↗
      </a>
    </div>
  </div>
  {selectedImage && (
      <div
          className="image-lightbox"
              onClick={() => setSelectedImage(null)}
                >
                    <div
                          className="lightbox-content"
                                onClick={(e) => e.stopPropagation()}
                                    >
                                          <button
                                                  className="lightbox-close"
                                                          onClick={() => setSelectedImage(null)}
                                                                  aria-label="Close image preview"
                                                                        >
                                                                                ×
                                                                                      </button>

                                                                                            <h3>{selectedImage.title}</h3>

                                                                                                  <img
                                                                                                          src={selectedImage.src}
                                                                                                                  alt={selectedImage.title}
                                                                                                                        />

                                                                                                                              <p>Tap outside the image to close</p>
                                                                                                                                  </div>
                                                                                                                                    </div>
                                                                                                                                    )}
</section>
<section id="creative-work" className="section creative-section">
    <p className="section-label">05 / CREATIVE WORK</p>

      <h2>
          Design that builds <span>brands.</span>
            </h2>

              <p className="section-description">
                  Social media content and promotional graphics created for
                      Nail House By Ellie.
                        </p>

                          <div className="creative-gallery">
                              <div className="creative-card">
                                    <img src={socialImage1} alt="Nail House By Ellie design 1" />
                                          <span>01 — Promotional Design</span>
                                              </div>

                                                  <div className="creative-card">
                                                        <img src={socialImage2} alt="Nail House By Ellie design 2" />
                                                              <span>02 — Brand Graphics</span>
                                                                  </div>

                                                                      <div className="creative-card">
                                                                            <img src={socialImage3} alt="Nail House By Ellie design 3" />
                                                                                  <span>03 — Social Media Content</span>
                                                                                      </div>
                                                                                        </div>

                                                                                          <div className="creative-skills">
                                                                                              <span>Graphic Design</span>
                                                                                                  <span>Content Creation</span>
                                                                                                      <span>Social Media Management</span>
                                                                                                          <span>Brand Consistency</span>
                                                                                                            </div>
                                                                                                            </section>

<section id="contact" className="section contact-section">
  <p className="section-label">06 / GET IN TOUCH</p>

  <h2>
    Let's create something <span>great.</span>
  </h2>

  <p className="section-description">
    I'm open to job opportunities, collaborations, freelance projects,
    and creative partnerships. Feel free to reach out!
  </p>

  <a
    href="mailto:darylvirtual2329@gmail.com"
    className="contact-email"
  >
    darylvirtual2329@gmail.com ↗
  </a>

  <div className="contact-links">
    <a href="https://github.com/darylvirtual2329-ui"
       target="_blank" rel="noreferrer">
      GitHub ↗
    </a>

    <a href="https://www.facebook.com/share/18kCpxCSrC/"
       target="_blank" rel="noreferrer">
      Personal Facebook ↗
    </a>

    <a href="https://www.facebook.com/share/1E8KhzHMGq/"
       target="_blank" rel="noreferrer">
      Nail House By Ellie ↗
    </a>
  </div>

  <div className="contact-availability">
    <span className="availability-dot"></span>
    OPEN TO OPPORTUNITIES
  </div>
</section>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <footer>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <a href="#" className="logo">DL<span>.</span></a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <p>© {new Date().getFullYear()} Daryl Libres. Built with creativity.</p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      </footer>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            export default App;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            