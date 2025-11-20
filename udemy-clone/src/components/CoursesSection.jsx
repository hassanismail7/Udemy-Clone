import "./CoursesSection.css";
import { courseTabs, aiCourses } from "../data";
import { useState } from "react";

function CoursesSection() {
  const [activeTab, setActiveTab] = useState(courseTabs[0]); // Only AI tab is filled for now

  return (
    <section className="courses">
      <h2>Skills to transform your career and life</h2>
      <p className="courses-subtitle">
        From critical skills to technical topics, Udemy supports your professional
        development.
      </p>

      <div className="courses-tabs">
        {courseTabs.map(tab => (
          <button
            key={tab}
            className={`courses-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="courses-grid">
        {aiCourses.map(course => (
          <article key={course.id} className="course-card">
            <div className="course-image" />
            <div className="course-body">
              <h3>{course.title}</h3>
              <p className="course-instructor">{course.instructor}</p>

              <div className="course-meta">
                <span className="course-tag">{course.tag}</span>
                <span className="course-rating">
                  ★ {course.rating} <span className="course-count">
                    ({course.ratingsCount})
                  </span>
                </span>
              </div>

              <p className="course-price">{course.price}</p>
            </div>
          </article>
        ))}
      </div>

      <button className="courses-link">
        Show all Artificial Intelligence (AI) courses →
      </button>
    </section>
  );
}

export default CoursesSection;
