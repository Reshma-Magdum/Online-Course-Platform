// src/components/FeaturedCourses.jsx
import logo1 from "../assets/featured1.png";
import logo2 from "../assets/featured2.png";
import logo3 from "../assets/featured3.png";

import CourseCard from "./CourseCard";

const courses = [
  {
    id: 1,
    image: logo1,
    category: "User Experience",
    title: "Fundamental of UX for Application design",
    description:
      "Discover tools and techniques to engage effectively with vulnerable children and young people.",
    rating: 4.5,
    reviews: 120,
    price: 135,
  },
  {
    id: 2,
    image: logo2,
    category: "User Experience",
    title: "Fundamental of UX for Application design",
    description:
      "Discover tools and techniques to engage effectively with vulnerable children and young people.",
    rating: 4.5,
    reviews: 120,
    price: 135,
  },
  {
    id: 3,
    image: logo3,
    category: "User Experience",
    title: "Fundamental of UX for Application design",
    description:
      "Discover tools and techniques to engage effectively with vulnerable children and young people.",
    rating: 4.5,
    reviews: 120,
    price: 135,
  },
];
console.log("FeaturedCourses loaded!");

export default function FeaturedCourses() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="mb-4 text-center">Featured Courses</h2>
        <div className="row g-4">
          {courses.map((course) => (
            <div className="col-md-4" key={course.id}>
              <CourseCard {...course} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
