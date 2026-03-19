import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Engineering</h4>
                <h5>SJC Institute of Technology</h5>
              </div>
              <h3>2028-2029</h3>
            </div>
            <p>
              Electronics and Communication Engineering. Secured 8.71 CGPA in
              first semester. Built advanced AI and blockchain-based projects
              early in academic journey.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Open Source Contributor</h4>
                <h5>GitHub</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Active contributor on GitHub. Experience with pull requests, debugging,
              and collaborative development. Contributing to real-world projects and
              improving code quality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
