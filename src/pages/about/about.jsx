import React from "react";

function About() {
  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family: Arial, sans-serif;
        }

        body{
          background: #f5f7fb;
        }

        .about-container{
          width:100%;
          min-height:100vh;
          padding:60px 20px;
          background: linear-gradient(to right, #eef2ff, #fdf2f8);
        }

        .about-wrapper{
          max-width:1200px;
          margin:auto;
        }

        .hero{
          text-align:center;
          margin-bottom:60px;
        }

        .hero h1{
          font-size:55px;
          color:#4f46e5;
          margin-bottom:20px;
        }

        .hero p{
          font-size:18px;
          color:#555;
          max-width:800px;
          margin:auto;
          line-height:1.8;
        }

        .section-title{
          text-align:center;
          font-size:40px;
          margin-bottom:40px;
          color:#4f46e5;
        }

        .card-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:25px;
          margin-bottom:70px;
        }

        .card{
          background:white;
          padding:30px;
          border-radius:20px;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
          transition:0.3s;
        }

        .card:hover{
          transform:translateY(-8px);
        }

        .card h2{
          margin-bottom:15px;
          color:#ec4899;
        }

        .card p{
          line-height:1.7;
          color:#555;
        }

        .features{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:25px;
          margin-bottom:70px;
        }

        .feature-box{
          background:white;
          padding:25px;
          border-radius:20px;
          text-align:center;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
          transition:0.3s;
        }

        .feature-box:hover{
          transform:scale(1.05);
        }

        .feature-icon{
          font-size:45px;
          margin-bottom:15px;
        }

        .feature-box h3{
          color:#4f46e5;
          margin-bottom:12px;
        }

        .feature-box p{
          color:#666;
          line-height:1.6;
        }

        .tech-section{
          background:white;
          padding:50px 30px;
          border-radius:25px;
          box-shadow:0 5px 15px rgba(0,0,0,0.08);
          margin-bottom:70px;
        }

        .tech-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:20px;
        }

        .tech-box{
          background:#eef2ff;
          padding:25px;
          border-radius:18px;
          text-align:center;
        }

        .tech-box h3{
          color:#4f46e5;
          margin-bottom:10px;
        }

        .future-section{
          background:linear-gradient(to right,#4f46e5,#ec4899);
          padding:50px 30px;
          border-radius:25px;
          color:white;
        }

        .future-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:20px;
          margin-top:30px;
        }

        .future-box{
          background:rgba(255,255,255,0.15);
          padding:25px;
          border-radius:18px;
        }

        .future-box h3{
          margin-bottom:10px;
        }

        .footer{
          text-align:center;
          margin-top:50px;
          color:#555;
        }

        @media(max-width:768px){

          .hero h1{
            font-size:40px;
          }

          .section-title{
            font-size:32px;
          }
        }
      `}</style>

      <div className="about-container">
        <div className="about-wrapper">

          <div className="hero">
            <h1>About MindMate</h1>
            <p>
              MindMate is an AI-powered mental health companion platform
              designed to provide emotional support, stress dealing, and mood tracking for users seeking mental wellness assistance. Our mission is to create a safe and supportive digital environment where individuals can express their emotions, manage stress, and track their mental health journey with the help of intelligent AI technology. MindMate combines the power of Google Gemini AI with secure user authentication through Firebase to offer a comprehensive mental wellness experience that promotes self-care
              and wellness tracking in a safe and user-friendly environment.
            </p>
          </div>

          <h2 className="section-title">Our Mission</h2>

          <div className="card-grid">
            <div className="card">
              <h2>Accessible Mental Wellness</h2>
              <p>
                We aim to make mental wellness support accessible for everyone
                using AI-powered technology and a supportive digital experience.
              </p>
            </div>

            <div className="card">
              <h2>Emotional Support</h2>
              <p>
                MindMate helps users express emotions, understand mutual feelings, and manage stress, and
                receive supportive responses through intelligent AI interaction.
              </p>
            </div>

            <div className="card">
              <h2>Safe Environment</h2>
              <p>
                The platform provides a secure and comfortable space where users
                can focus on mental wellness and self-care.
              </p>
            </div>
          </div>

          <h2 className="section-title">Key Features</h2>

          <div className="features">

            <div className="feature-box">
              <div className="feature-icon">🤖</div>
              <h3>AI Chatbot</h3>
              <p>
                Intelligent mental health conversations powered by Google
                Gemini AI.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">🔐</div>
              <h3>Secure Login</h3>
              <p>
                Firebase Authentication ensures safe and secure user accounts.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">📊</div>
              <h3>Mood Tracking</h3>
              <p>
                Monitor emotions and maintain mental wellness records easily.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">💬</div>
              <h3>Real-Time Support</h3>
              <p>
                Get instant responses and support through AI-powered messaging.
              </p>
            </div>

          </div>

          <div className="tech-section">

            <h2 className="section-title">Technologies Used</h2>

            <div className="tech-grid">

              <div className="tech-box">
                <h3>Frontend</h3>
                <p>React.js, HTML, CSS, JavaScript</p>
              </div>

              <div className="tech-box">
                <h3>Backend</h3>
                <p>Node.js, Express.js</p>
              </div>

              <div className="tech-box">
                <h3>Database</h3>
                <p>MongoDB & Mongoose</p>
              </div>

              <div className="tech-box">
                <h3>Authentication</h3>
                <p>Firebase Authentication</p>
              </div>

            </div>

          </div>

          <div className="future-section">

            <h2 className="section-title" style={{color:"white"}}>
              Future Enhancements
            </h2>

            <div className="future-grid">

              <div className="future-box">
                <h3>🎤 Voice Assistant</h3>
                <p>
                  Voice-based emotional support and AI conversations.
                </p>
              </div>

              <div className="future-box">
                <h3>📅 Therapist Integration</h3>
                <p>
                  Connect users with mental health professionals and sessions.
                </p>
              </div>

              <div className="future-box">
                <h3>📖 Smart Journaling</h3>
                <p>
                  AI-assisted journaling with emotional sentiment analysis.
                </p>
              </div>

            </div>

          </div>

          <div className="footer">
            <p>
              © 2026 MindMate • Empowering Mental Wellness Through Technology
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default About;