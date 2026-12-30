type TestimonialsProps = { testimonials: Testimonial[] };

const Testimonials = ({ testimonials }: TestimonialsProps) => {
  if (!testimonials?.length) return null;

  return (
    <section className="testimonials" id="testimonials">
      <h2>Kind words</h2>
      <div className="testimonials-grid">
        {testimonials.map(({ name, description, position }) => (
          <figure key={name}>
            <blockquote>{description}</blockquote>
            <figcaption>
              <strong>{name}</strong>
              {position}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
