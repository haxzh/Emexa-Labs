"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote, UserRound } from "lucide-react";

const testimonials = [
  {
    name: "Aman",
    project: "Gym Website Development",
    category: "Fitness & Gym",
    draft:
      "The new gym website feels modern and works smoothly on mobile. It presents our services in a clear, attractive way.",
  },
  {
    name: "Nitin",
    project: "Restaurant Website Development",
    category: "Restaurant",
    draft:
      "The restaurant website gives our food and menu a welcoming presentation, with a mobile experience that is easy to use.",
  },
  {
    name: "Deepak",
    project: "Gym Website Development",
    category: "Fitness & Gym",
    draft:
      "Our online presence feels more professional, and visitors can understand our membership options more easily.",
  },
  {
    name: "Rajesh",
    project: "Restaurant Website Development",
    category: "Restaurant",
    draft:
      "The website gives our restaurant a modern presentation and makes it simple for visitors to explore the menu.",
  },
  {
    name: "Vinay",
    project: "Website Development",
    category: "Business Website",
    draft:
      "The website presents our business professionally, with a responsive layout that is straightforward to navigate.",
  },
];

export function TestimonialsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <div className="testimonial-heading">
          <span className="testimonial-eyebrow">Client feedback</span>
          <h2>What Our Clients Say</h2>
          <p>
            Real partnerships. Meaningful digital experiences. Websites built
            to help businesses grow.
          </p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <motion.article
              className="testimonial-card"
              key={testimonial.name}
              aria-label={`Draft testimonial for ${testimonial.name}, pending client approval`}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: reduceMotion ? 0 : (index % 3) * 0.06,
              }}
            >
              <div className="testimonial-card-top">
                <span className="testimonial-project">{testimonial.project}</span>
                <Quote aria-hidden="true" size={22} />
              </div>
              <blockquote>{testimonial.draft}</blockquote>
              <span className="testimonial-approval">
                Draft · pending client approval
              </span>
              <div className="testimonial-client">
                <span
                  className="testimonial-avatar"
                  role="img"
                  aria-label={`${testimonial.name} avatar placeholder`}
                >
                  <UserRound aria-hidden="true" size={22} />
                </span>
                <span className="testimonial-client-name">{testimonial.name}</span>
                <span className="testimonial-category">{testimonial.category}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
