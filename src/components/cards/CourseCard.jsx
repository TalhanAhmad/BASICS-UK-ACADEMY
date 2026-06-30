import { CheckCircle } from "@phosphor-icons/react";
import { Button } from "../ui/Button";

export function CourseCard({ course, featured = false }) {
  return (
    <article className={`course-card ${featured ? "course-card--featured" : ""}`}>
      <img src={course.image} alt="" />
      <div className="course-card__body">
        <span className="eyebrow">{course.category}</span>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-meta"><span>{course.duration}</span><span>{course.mode}</span><strong>{course.price}</strong></div>
        {featured && <ul>{course.features.map((item) => <li key={item}><CheckCircle weight="fill" /> {item}</li>)}</ul>}
        <Button to="/courses" variant={featured ? "primary" : "link"}>Explore course</Button>
      </div>
    </article>
  );
}
