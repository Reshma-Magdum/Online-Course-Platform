// src/components/CourseCard.jsx

export default function CourseCard({
  image,
  category,
  title,
  description,
  rating,
  reviews,
  price,
}) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={image} className="card-img-top" alt={title} />
      <div className="card-body d-flex flex-column">
        <small className="text-muted">{category}</small>
        <h5 className="card-title text-primary mt-2">{title}</h5>
        <p className="card-text text-secondary">{description}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <div>
            <span className="text-warning">★</span>
            <span className="text-warning">★</span>
            <span className="text-warning">★</span>
            <span className="text-warning">★</span>
            <span className="text-warning">½</span>
            <br />
            <small className="text-muted">
              ({rating}) based on {reviews}
            </small>
          </div>
          <strong className="text-primary">${price}</strong>
        </div>
      </div>
    </div>
  );
}
