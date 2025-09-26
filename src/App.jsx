import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Navbar, Nav, Button, Card } from 'react-bootstrap';


import './App.css'

const App = () => {
  const courses = [
    {
      title: "School Tuition",
      desc: "Classes 4-12 covering CBSE, ICSE, and State syllabi",
      points: [
        "Interactive Live Classes",
        "Doubt Clearing Sessions",
        "Regular Assessments",
      ],
      icon: <i className="fa-solid fa-book-open" style={{ color: "blue" }}></i>,
      color: "#16589dff",
    },
    {
      title: "College Tuition",
      desc: "BSc, BCom, BA, BTech and other degree programs",
      points: ["Subject Experts", "Practical Learning", "Project Guidance"],
      icon: <i class="fa-solid fa-graduation-cap"></i>,
      color: "#6f42c1",
    },
    {
      title: "Entrance Coaching",
      desc: "NEET, JEE, KEAM, CUET preparation",
      points: ["Mock Tests", "Previous Year Papers", "Rank Prediction"],
      icon: <i class="fa-regular fa-circle-dot"></i>,
      color: "#28a745",
    },
    {
      title: "Government Exams",
      desc: "SSC, Bank, PSC, Railway exam preparation",
      points: ["Current Affairs", "Speed Training", "Interview Prep"],
      icon: <i class="fa-solid fa-medal"></i>,
      color: "#fd7e14",
    },
    {
      title: "UPSC Coaching",
      desc: "Prelims, Mains, Interview, Optional subjects",
      points: [
        "Comprehensive Coverage",
        "Essay Writing",
        "Personality Dev",
      ],
      icon: <i class="fa-solid fa-crown"></i>,
      color: "#dc3545",
    },
    {
      title: "Skill Development",
      desc: "Professional skills and certification courses",
      points: ["Industry Relevant", "Hands-on Practice", "Certificate"],
      icon: <i class="fa-solid fa-user-group"></i>,
      color: "#20c997",
    },
  ];


  return (
    <>


      <div>

        <div style={{ margin: 0, fontFamily: "Arial, sans-serif" }}>
          {/* Navbar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 40px",
              background: "#fff",
              borderBottom: "1px solid #ddd",
            }}
          >
            <div style={{ fontSize: "20px", fontWeight: "bold", display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "22px", marginRight: "8px" }}><i class="fa-solid fa-graduation-cap"></i></span> EduPlatform
            </div>
            <div style={{ display: "flex", gap: "25px", alignItems: "center", fontSize: "16px" }}>
              <a href="#" style={{ textDecoration: "none", color: "#333" }}>Home</a>
              <a href="#" style={{ textDecoration: "none", color: "#333" }}>Courses ▾</a>
              <a href="#" style={{ textDecoration: "none", color: "#333" }}>My Learning</a>
              <a href="#" style={{ textDecoration: "none", color: "#333" }}>Test Practice</a>
              <a href="#" style={{ textDecoration: "none", color: "#333" }}>About Us</a>
              <a href="#" style={{ padding: "1px 5px", border: "1px solid #16589dff", borderRadius: "6px", textDecoration: "none", color: "#16589dff" }}>Login</a>
              <a href="#" style={{ padding: "1px 5px", background: "#16589dff", borderRadius: "6px", textDecoration: "none", color: "#fff" }}>Sign Up</a>
            </div>
          </div>

          {/*  Section 1 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "60px 80px",
              background: "linear-gradient(90deg,#d4145a,#3a7bd5)",
              color: "#fff",
            }}
          >
            
            <div style={{ maxWidth: "50%" }}>
              <h1 style={{ fontSize: "46px", fontWeight: 'bold', margin: "0 0 20px 0", lineHeight: "1.3" }}>
                Master Your <br /> <span style={{ color: "#16589dff" }}>Academic Goals</span> <br />
                with Expert <br /> Guidance
              </h1>
              <p style={{ fontSize: "18px", marginBottom: "25px", lineHeight: "1.6" }}>
                From school tuition to competitive exam preparation, get <br /> personalized online coaching that adapts to your learning <br /> style and schedule.
              </p>

              
              <div style={{ display: "flex", gap: "25px", marginBottom: "30px", fontSize: "15px" }}>
                <div><i className="fa-solid fa-star" style={{ color: "gold" }}></i>

                  4.9/5 Rating</div>
                <div><i className="fa-solid fa-users" style={{ color: "blue" }}></i>
                  50,000+ Students</div>
                <div><i className="fa-solid fa-book-open" style={{ color: "orange" }}></i>
                  500+ Courses</div>
              </div>

              <div style={{ display: "flex", gap: "15px" }}>
                <a href="#" style={{ padding: "12px 20px", background: "#16589dff", borderRadius: "6px", textDecoration: "none", color: "#fff", fontWeight: "bold" }}>
                  Explore Courses
                </a>
                <a href="#" style={{ padding: "12px 20px", background: "#fff", borderRadius: "6px", textDecoration: "none", color: "##16589dff", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
                  <i class="fa-regular fa-circle-play"></i>Watch Demo
                </a>
              </div>
            </div>

          
            <div style={{ position: "relative" }}>
              <img
                src="https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg"
                alt="Students"
                style={{ width: "500px", height: "auto", borderRadius: "10px" }}
              />

              
              <div
                style={{
                  position: "absolute",
                  top: "-20px",
                  left: "-20px",
                  background: "#fff",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  fontSize: "11px",
                  color: "#7d7979ff",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ width: "10px", height: "10px", background: "#00c853", borderRadius: "50%", display: "inline-block" }}></span> Live Classes
              </div>

              
              <div
                style={{
                  position: "absolute",
                  bottom: "-10px",
                  right: "-20px",
                  background: "#fff",
                  padding: "1px 2px",
                  borderRadius: "8px",
                  fontSize: "11px",
                  color: "#7d7979ff",
                  textAlign: "center",

                }}
              >
                <span style={{ fontSize: "22px", color: "#16589dff", fontWeight: "bold" }}>98%</span>
                <br />
                Success Rate
              </div>
            </div>
          </div>
        </div>


        {/* Section 2 */}
        <section className="container py-5 text-center">
          <h2 className="fw-bold mb-3">Comprehensive Learning Programs</h2>
          <p className="text-muted mb-5">
            Choose from our wide range of courses designed to help you achieve your <br />
            academic and career goals
          </p>

          <div className="row g-4">
            {courses.map((course, i) => (
              <div key={i} className="col-md-4">
                <div className="card shadow-sm h-100 border-0">
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "20px auto 10px",
                      background: course.color,
                      color: "#fff",
                      fontSize: "24px",
                    }}
                  >
                    {course.icon}
                  </div>
                  <div className="card-body">
                    <h5 className="fw-semibold">{course.title}</h5>
                    <p className="text-muted small">{course.desc}</p>
                    <ul className="list-unstyled text-start small">
                      {course.points.map((point, j) => (
                        <li key={j} className="mb-1">
                          <span style={{ color: course.color }}>●</span> {point}
                        </li>
                      ))}
                    </ul>
                    <div className="text-center">
                      <button className="btn btn-outline ">
                        Explore Courses
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        {/* section 3 */}
        
        <section class="container py-5 text-center">
          <h2 class="fw-bold mb-3">Popular Courses</h2>
          <p class="text-muted mb-5">
            Join thousands of students already learning with our top-rated courses
          </p>

          <div class="row g-4">

            <div class="col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 h-100">
                <img src="http://upload.wikimedia.org/wikipedia/commons/8/89/Pure-mathematics-formul%C3%A6-blackboard.jpg" class="card-img-top h-10" alt="" />
                <div class="card-body text-start">
                  <span class="badge bg-secondary me-2">Advanced</span>
                  <span className="text-warning" style={{ marginLeft: "85px" }}>★ 4.8 (12,500)</span>

                  <h6 class="fw-bold mt-2">Complete Mathematics for Class 10 CBSE</h6>
                  <p class="text-muted small mb-1">Dr. Rajesh Kumar</p>
                  <p class="text-muted small mb-1"><i class="fa-regular fa-clock"></i> 6 months &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  <i class="fa-solid fa-book-open"></i> 180 lessons</p>
                  <h5 class="fw-bold text-dark">₹2,999 <small class="text-muted text-decoration-line-through">₹8,999</small></h5>
                  <a
                    href="#"
                    className="btn w-100 mt-2"
                    style={{ backgroundColor: "#16589dff", color: "white" }}
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            </div>


            <div class="col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 h-100">
                <img src="https://wallpapers.com/images/hd/schematic-physics-equations-8cq4y1nzy9jkrmqe.jpg" class="card-img-top h-100" alt="" />
                <div class="card-body text-start">
                  <span class="badge bg-info text-dark me-2">Intermediate</span>
                  <span class="text-warning" style={{ marginLeft: "85px" }}>★ 4.7 (8,900)</span>
                  <h6 class="fw-bold mt-2">CBSE Class 12 Physics Complete Course</h6>
                  <p class="text-muted small mb-1">Prof. Meera Sharma</p>
                  <p class="text-muted small mb-1"><i class="fa-regular fa-clock"></i> 4 months &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; <i class="fa-solid fa-book-open"></i> 120 lessons</p>
                  <h5 class="fw-bold text-dark">₹2,999 <small class="text-muted text-decoration-line-through">₹4,999</small></h5>
                  <a
                    href="#"
                    className="btn w-100 mt-2"
                    style={{ backgroundColor: "#16589dff", color: "white" }}
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            </div>


            <div class="col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 h-100">
                <img src="https://i0.wp.com/iasbabuji.com/wp-content/uploads/2021/01/Best-books-for-UPSC-Books.jpg?resize=600%2C300&ssl=1" class="card-img-top h-100" alt="" />
                <div class="card-body text-start">
                  <span class="badge bg-dark me-2">Expert</span>
                  <span class="text-warning" style={{ marginLeft: "85px" }}>★ 4.9 (15,600)</span>
                  <h6 class="fw-bold mt-2">UPSC Prelims & Mains Strategy 2024</h6>
                  <p class="text-muted small mb-1">IAS Priya Joshi</p>
                  <p class="text-muted small mb-1"><i class="fa-regular fa-clock"></i> 12 months &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;<i class="fa-solid fa-book-open"></i>300 lessons</p>
                  <h5 class="fw-bold text-dark">₹7,999 <small class="text-muted text-decoration-line-through">₹12,999</small></h5>
                  <a
                    href="#"
                    className="btn w-100 mt-2"
                    style={{ backgroundColor: "#16589dff", color: "white" }}
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            </div>


            <div class="col-md-6 col-lg-3">
              <div class="card shadow-sm border-0 h-100">
                <img src="https://wallpaperaccess.com/full/4521595.jpg" class="card-img-top h-100" alt="" />
                <div class="card-body text-start">
                  <span class="badge bg-info text-dark me-2">Intermediate</span>
                  <span class="text-warning" style={{ marginLeft: "85px" }}>★ 4.6 (6,700)</span>
                  <h6 class="fw-bold mt-2">SSC CGL Complete <br /> Preparation</h6>
                  <p class="text-muted small mb-1">Amit Verma</p>
                  <p class="text-muted small mb-1"><i class="fa-regular fa-clock"></i> 5 months &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; <i class="fa-solid fa-book-open"></i> 150lessons</p>
                  <h5 class="fw-bold text-dark">₹3,499 <small class="text-muted text-decoration-line-through">₹5,999</small></h5>
                  <a
                    href="#"
                    className="btn w-100 mt-2"
                    style={{ backgroundColor: "#16589dff", color: "white" }}
                  >
                    Enroll Now
                  </a>

                </div>
              </div>
            </div>
          </div>


          <div class="mt-5">
            <a href="#" class="btn btn-outline-primary px-4" >View All Courses <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </section>

        {/* section 4 */}

        <section
          style={{
            textAlign: "center",
            padding: "120px 20px",
            background: "#16589dff",
            color: "white",
            margin: 0,
            fontFamily: "Arial, sans-serif",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            Trusted by Thousands of Students
          </h2>
          <p
            style={{
              fontSize: "16px",
              marginBottom: "50px",
              color: "#e6e6e6",
            }}
          >
            Our numbers speak for the quality of education we provide
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "40px",
            }}
          >
       
            <div style={{ flex: "1 1 200px", maxWidth: "220px", textAlign: "center" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 15px",
                }}
              >
                <span style={{ fontSize: "28px" }}><i class="fa-solid fa-user-group"></i></span>
              </div>
              <h3 style={{ fontSize: "24px", margin: 0 }}>50,000+</h3>
              <p style={{ fontWeight: "bold", margin: "5px 0" }}>Active Students</p>
              <p style={{ fontSize: "14px", color: "#d9d9d9", margin: 0 }}>Learning with us</p>
            </div>

          
            <div style={{ flex: "1 1 200px", maxWidth: "220px", textAlign: "center" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 15px",
                }}
              >
                <span style={{ fontSize: "28px" }}><i class="fa-solid fa-book-open"></i></span>
              </div>
              <h3 style={{ fontSize: "24px", margin: 0 }}>500+</h3>
              <p style={{ fontWeight: "bold", margin: "5px 0" }}>Courses Available</p>
              <p style={{ fontSize: "14px", color: "#d9d9d9", margin: 0 }}>Across all categories</p>
            </div>

           
            <div style={{ flex: "1 1 200px", maxWidth: "220px", textAlign: "center" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 15px",
                }}
              >
                <span style={{ fontSize: "28px" }}><i class="fa-solid fa-medal"></i></span>
              </div>
              <h3 style={{ fontSize: "24px", margin: 0 }}>98%</h3>
              <p style={{ fontWeight: "bold", margin: "5px 0" }}>Success Rate</p>
              <p style={{ fontSize: "14px", color: "#d9d9d9", margin: 0 }}>In competitive exams</p>
            </div>

           
            <div style={{ flex: "1 1 200px", maxWidth: "220px", textAlign: "center" }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 15px",
                }}
              >
                <span style={{ fontSize: "28px" }}><i class="fa-solid fa-clock"></i></span>
              </div>
              <h3 style={{ fontSize: "24px", margin: 0 }}>10,000+</h3>
              <p style={{ fontWeight: "bold", margin: "5px 0" }}>Hours of Content</p>
              <p style={{ fontSize: "14px", color: "#d9d9d9", margin: 0 }}>High-quality videos</p>
            </div>
          </div>
        </section>
        {/* section 5 */}
        <section style={{ padding: "60px 20px", textAlign: "center", background: "#f9fbfd" }}>
          
          <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
            Why Choose EduPlatform?
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#666",
              marginBottom: "40px",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Experience the perfect blend of technology and personalized learning designed for your
            success
          </p>

        
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "20px",
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
           
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-video"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Live Interactive Classes
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Attend live classes with real-time interaction, whiteboard sharing, and instant doubt
                resolution.
              </p>
            </div>

           
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-comment"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Doubt Clearing
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                24/7 doubt clearing through chat, voice calls, or dedicated doubt clearing sessions.
              </p>
            </div>

        
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-calendar-days"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Flexible Scheduling
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Choose class timings that fit your schedule with recorded sessions for missed classes.
              </p>
            </div>

           
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-regular fa-newspaper"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Test Series & Practice
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Regular mock tests, chapter-wise quizzes, and previous year question papers.
              </p>
            </div>

            
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-arrow-trend-up"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Progress Tracking
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Detailed analytics of your performance with personalized improvement suggestions.
              </p>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-globe"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Multi-language Support
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Learn in your preferred language with content available in Hindi, English, and regional
                languages.
              </p>
            </div>

   
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-certificate"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                Certified Instructors
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Learn from experienced teachers with proven track records in their respective subjects.
              </p>
            </div>
  <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                width: "240px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "28px", color: "#16589dff", marginBottom: "10px" }}><i class="fa-solid fa-headset"></i></div>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px", color: "#1a1a1a" }}>
                24/7 Support
              </h3>
              <p style={{ fontSize: "14px", color: "#555", lineHeight: "1.5" }}>
                Round-the-clock technical and academic support to ensure smooth learning experience.
              </p>
            </div>
          </div>
        </section>
{/* section 6 */}
        <section style={{ padding: "60px 20px", textAlign: "center", background: "#f9fbfd" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "10px" }}>
            Success Stories
          </h2>
          <p style={{ color: "#666", fontSize: "16px", marginBottom: "40px" }}>
            Hear from our students who achieved their dreams with our guidance
          </p>

        
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
          
            <div
              style={{
                background: "#fff",
                borderRadius: "15px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
            
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "EduPlatform's NEET coaching was exceptional. The structured approach
                and regular mock tests helped me achieve my dream of getting into
                AIIMS."
              </p>
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://powersustainable.com/media/images/UK_-_Priya_headshot.2e16d0ba.fill-491x491.jpg"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Priya Sharma</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    NEET 2024 AIR 156
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  NEET
                </span>
              </div>
            </div>

          
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "The doubt clearing sessions and personalized attention from teachers
                made all the difference. Highly recommend for JEE preparation."
              </p>
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://www.jonesday.com/-/media/images/attorneys/p/arjunpatel.jpg?rev=44c4610ff29f44d49417612054a61025&hash=D251767712B30BB530AC7E11408B08EA"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Arjun Patel</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    JEE Advanced AIR 89
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  JEE
                </span>
              </div>
            </div>

            
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                       <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "The interactive classes and comprehensive study material helped me
                score excellent marks in my boards. The teachers are very supportive."
              </p>
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://alldating4u.com/wp-content/uploads/2022/09/foreign-women.jpg"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Sneha Reddy</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    Class 12 CBSE - 98.2%
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  CBSE
                </span>
              </div>
            </div>

         
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "EduPlatform’s UPSC course is comprehensive with excellent current
                affairs coverage. The essay writing sessions were particularly
                helpful."
              </p>
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://www.meet-the-right-man.com/wp-content/uploads/2019/04/dating-eastern-european-men.jpg"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Rahul Kumar</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    UPSC CSE 2023 - Rank 45
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  UPSC
                </span>
              </div>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                       <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "The speed training and mock tests for SSC were exactly what I needed.
                The quantitative aptitude sessions boosted my confidence significantly."
              </p>

              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://img.freepik.com/free-photo/lady-winter-wearing-ear-muffs_23-2148795452.jpg"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Ananya Singh</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    SSC CGL 2023 Selected
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  SSC
                </span>
              </div>
            </div>

            
            <div
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                       <div style={{ fontSize: "20px", color: "#3f3e3eff" }}><i className="fa-solid fa-quote-right"></i>
</div>
                <div style={{ color: "#ffb400", fontSize: "14px" }}>★★★★★</div>
              </div>

              <p
                style={{
                  fontSize: "15px",
                  color: "#555",
                  lineHeight: "1.6",
                  margin: "15px 0",
                }}
              >
                "The banking exam preparation course is well-structured with focus on
                reasoning and quantitative aptitude. Cleared SBI PO in first attempt!"
              </p>
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <img
                  src="https://tse1.mm.bing.net/th/id/OIP.mqVxz0RPw2ie54BNkFZD1QHaGe?pid=Api&P=0&h=180"
                  alt="student"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    marginRight: "10px",
                  }}
                />
                <div>
                  <strong>Vikash Mehta</strong>
                  <br />
                  <span style={{ fontSize: "13px", color: "#666" }}>
                    Banking PO - SBI
                  </span>
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: "12px",
                    background: "#e0f0ff",
                    color: "#16589dff",
                    padding: "3px 8px",
                    borderRadius: "5px",
                  }}
                >
                  Banking
                </span>
              </div>
            </div>
          </div>

          
          <div style={{ marginTop: "40px" }}>
            <p style={{ color: "#666", fontSize: "14px", marginBottom: "15px" }}>
              Join thousands of successful students
            </p>
            <button
              style={{
                padding: "10px 20px",
                background: "#16589dff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontSize: "14px",
                marginRight: "10px",
                cursor: "pointer",
              }}
            >
              Explore Courses
            </button>
            <button
              style={{
                padding: "10px 20px",
                background: "#f1f1f1",
                color: "#16589dff",
                border: "solid 3px #16589dff",
                borderRadius: "8px",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              View All Success Stories
            </button>
          </div>
        </section>
        {/*  Section 7 */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "60px",
            background: "linear-gradient(90deg, #16589dff, #d63384)",
            color: "white",
            fontFamily: "Arial, sans-serif",
          }}
        >
        
          <div style={{ maxWidth: "50%" }}>
            <h2
              style={{
                fontSize: "32px",
                fontWeight: "bold",
                marginBottom: "20px",
                lineHeight: "1.3",
              }}
            >
              Take Your Learning <br /> Anywhere with Our App
            </h2>
            <p
              style={{
                fontSize: "16px",
                marginBottom: "25px",
                lineHeight: "1.5",
                color: "#e0e0e0",
              }}
            >
              Download the EduPlatform mobile app and access all your courses, live
              classes, and study materials on the go.
            </p>

           
            <ul
              style={{
                listStyleType: "none",
                padding: 0,
                margin: "0 0 25px 0",
                fontSize: "15px",
                lineHeight: "1.8",
                color: "#f1f1f1",
              }}
            >
              <li>• Offline video downloads</li>
              <li>• Push notifications for classes</li>
              <li>• Interactive practice tests</li>
              <li>• Progress tracking & analytics</li>
            </ul>

            <p style={{ fontSize: "14px", margin: "15px 0", color: "#fff" }}>
              <i class="fa-regular fa-star"></i> 4.8/5 on App Store & Play Store
            </p>

            <div style={{

              padding: "5px"
            }}>

            
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  backgroundColor: "#000",
                  color: "#fff",
                  textDecoration: "none",
                  padding: "5px 10px",
                  borderRadius: "8px",
                  fontFamily: "Arial, sans-serif",
                  marginRight: "15px",
                  fontSize: "14px"
                }}
              >
                <span style={{ fontSize: "18px", marginRight: "8px" }}><i class="fa-solid fa-download"></i></span>
                <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                  <span style={{ fontSize: "12px" }}>Download on the</span>
                  <span style={{ fontSize: "16px", fontWeight: "bold" }}>App Store</span>
                </div>
              </a>

       
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  backgroundColor: "#000",
                  color: "#fff",
                  textDecoration: "none",
                  padding: "5px 10px",
                  borderRadius: "8px",
                  fontFamily: "Arial, sans-serif",
                  fontSize: "14px"
                }}
              >
                <span style={{ fontSize: "18px", marginRight: "8px" }}><i class="fa-solid fa-download"></i></span>
                <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                  <span style={{ fontSize: "12px" }}>Get it on</span>
                  <span style={{ fontSize: "16px", fontWeight: "bold" }}>Google Play</span>
                </div>
              </a>

            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              style={{
                background: "white",
                color: "black",
                width: "270px",
                height: "380px",
                borderRadius: "20px",
                padding: "20px",
                boxShadow: "0 8px 16px darken(0, 0, 0, 0.2)",
                border: "10px solid #0f0e0eff",

              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  margin: "0 0 20px 0",
                  fontWeight: "bold",
                }}
              >
                EduPlatform
              </h3>

              <div
                style={{
                  background: "#f0fff0",
                  padding: "12px",
                  borderRadius: "15px",
                  marginBottom: "12px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#16589dff", fontWeight: "bold" }}>
                  Live Class Starting
                </span>
                <br />
                <span style={{ color: "#333" }}>Mathematics - 10:00 AM</span>
              </div>

              <div
                style={{
                  background: "#f9f9f9",
                  padding: "12px",
                  borderRadius: "10px",
                  marginBottom: "12px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#333" }}>Today's Practice</span>
                <br />
                <span style={{ color: "#555" }}>5 questions remaining</span>
              </div>

              <div
                style={{
                  background: "#f0fff0",
                  padding: "12px",
                  borderRadius: "10px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "green", fontWeight: "bold" }}>
                  Test Results
                </span>
                <br />
                <span style={{ color: "#333" }}>Score: 85/100</span>
              </div>
            </div>

            
            <div
              style={{
                position: "absolute",
                top: "-30px",
                right: "-50px",
                background: "yellow",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
              }}
            >
              <i class="fa-regular fa-star"></i>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "-20px",
                left: "-80px",
                background: "#00c853",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                color: "white",
              }}
            >
              <i class="fa-solid fa-download"></i>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ backgroundColor: "#0b0f1a", padding: "40px 20px", color: "#fff" }}>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            maxWidth: "1200px",
            margin: "auto"
          }}>

        
            <div style={{ flex: 1, minWidth: "220px", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "20px", margin: "0 0 10px 0" }}><i class="fa-solid fa-graduation-cap color-blue"></i> EduPlatform</h2>
              <p style={{ fontSize: "14px", lineHeight: "1.6", margin: "0 0 15px 0" }}>
                Empowering students with quality education through comprehensive online tuition and coaching programs.
              </p>
              <div style={{ display: "flex", gap: "10px", fontSize: "18px" }}>
                <span><i class="fa-brands fa-facebook"></i></span>
                <span><i class="fa-brands fa-twitter"></i></span>
                <span><i class="fa-brands fa-instagram"></i></span>
                <span><i class="fa-brands fa-youtube"></i></span>
              </div>
            </div>

        
            <div style={{ flex: 1, minWidth: "150px", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 10px 0" }}>Quick Links</h3>
              <p style={{ margin: "5px 0" }}>School Tuition</p>
              <p style={{ margin: "5px 0" }}>College Tuition</p>
              <p style={{ margin: "5px 0" }}>Entrance Coaching</p>
              <p style={{ margin: "5px 0" }}>Government Exams</p>
              <p style={{ margin: "5px 0" }}>UPSC Coaching</p>
            </div>

         
            <div style={{ flex: 1, minWidth: "150px", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 10px 0" }}>Support</h3>
              <p style={{ margin: "5px 0" }}>Help Center</p>
              <p style={{ margin: "5px 0" }}>FAQ</p>
              <p style={{ margin: "5px 0" }}>Contact Us</p>
              <p style={{ margin: "5px 0" }}>Privacy Policy</p>
              <p style={{ margin: "5px 0" }}>Terms of Service</p>
            </div>

           
            <div style={{ flex: 1, minWidth: "200px", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 10px 0" }}>Contact Info</h3>
              <p style={{ margin: "5px 0" }}><i class="fa-solid fa-envelope"></i> support@eduplatform.com</p>
              <p style={{ margin: "5px 0" }}><i class="fa-solid fa-phone"></i> +91 98765 43210</p>
              <p style={{ margin: "5px 0" }}><i class="fa-solid fa-location-dot"></i> Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid #222", margin: "20px 0" }} />

          <p style={{ textAlign: "center", fontSize: "13px", color: "#aaa", margin: 0 }}>
            © 2024 EduPlatform. All rights reserved. | Designed for Excellence in Education
          </p>
        </footer>
      </div>



    </>
  )
}

export default App
