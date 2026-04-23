import profile from "../images/me.jpeg";
function Home() {
  return (
    <div className="container">
      <h1>My Portfolio</h1>
      <img src="/me.jpeg" alt="profile" className="profile-pic" />

      <div className="card">
        <h2>About Me</h2>
        <p>I am a 3rd year Computer Science and engineering student at Mahindra Univerity.</p>
      </div>

      <div className="card">
        <h2>Research Interests</h2>
        <p>AI, Machine Learning, Data Science, Deep Neural Netwoks</p>
      </div>

      <div className="card">
        <h2>Personal Details</h2>
        <p>Name: Sree Mayukha Bharatam</p>
        <p>Phone: +91 9989393828</p>
        <p>College Email: se23ucse037@mahindrauniversity.edu.in</p>
        <p>Email: mayukha@outlook.com</p>
      </div>

      <div className="card">
        <h2>Skills and Projects</h2>
        <p>React, JavaScript, Python, Java, C, C#</p>
        <p>Projects: E-commerce website, Portfolio website</p>
      </div>
    </div>
  );
}
export default Home;