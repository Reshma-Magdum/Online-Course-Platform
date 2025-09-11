import CourseCard from "./CourseCard";
import courses from "../data/courses";

export default function CourseList() {
  return (
    <div className="container my-5">
      <div className="row g-4">
        {courses.map((course) => (
          <div className="col-md-4" key={course.id}>
            <CourseCard title={course.title} description={course.description} />
          </div>
        ))}
      </div>
    </div>
  );
}
