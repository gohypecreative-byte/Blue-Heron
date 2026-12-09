"use client";

const examples = [
  { topic: "Property tours", quote: "Walking through the home helped us see how the rooms connected. We had time to ask about natural light, storage and the outdoor space." },
  { topic: "Buying a home", quote: "Going through the floor plan room by room made it easier to picture how our family would use the home day to day." },
  { topic: "Interior selections", quote: "Seeing the timber, stone and tapware samples together helped us choose finishes that felt consistent from the kitchen through to the bathrooms." },
  { topic: "Property handover", quote: "The handover walkthrough gave us a chance to ask how things worked and understand what to check before moving in." },
  { topic: "Land partnerships", quote: "We appreciated being able to discuss our site and ask what each stage of the development process would involve." },
  { topic: "Client support", quote: "It was helpful to have someone talk through our questions about the plans and explain what would happen next." },
];

export function HomeReviews() {
  return <section className="section home-reviews" aria-labelledby="home-reviews-title">
    <div className="wrap">
      <h2 id="home-reviews-title">What our customers say about <span>Blue Heron</span></h2>
    </div>
      <div className="home-reviews-bubbles" onKeyDown={(event) => {
        if (event.key === "Escape") {
          const openReview = event.currentTarget.querySelector<HTMLDetailsElement>("details[open]");
          if (openReview) openReview.open = false;
        }
      }}>
        <svg className="home-review-waves" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => <path key={index} transform={`translate(0 ${index * 22})`} d="M0 20 C270 -9 500 -7 720 22 S1160 62 1440 29" />)}
        </svg>
        {examples.map(({ topic, quote }, index) => <details
          className="home-review-bubble"
          name="home-review-bubbles"
          key={topic}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") event.currentTarget.open = false;
          }}
        >
          <summary
            aria-label={`Read the ${topic.toLowerCase()} review`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                const review = event.currentTarget.closest("details");
                if (review) review.open = true;
              }
            }}
            onClick={(event) => {
              if (event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType === "mouse") event.preventDefault();
            }}
          >
            <span className={`home-review-avatar home-review-avatar-${index % 3}`} aria-hidden="true" />
          </summary>
          <div className="home-review-preview">
            <div className="home-review-meta"><span className="home-review-stars" aria-hidden="true">★★★★★</span><span className="home-review-badge">Sample review</span></div>
            <blockquote>“{quote}”</blockquote>
            <h3>{topic}</h3>
          </div>
        </details>)}
      </div>
    <div className="home-reviews-viewport">
      <div className="home-reviews-track">
        {[false, true].map((duplicate) => <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {examples.map(({ topic, quote }, index) => <li key={topic}>
            <div className="home-review-meta"><span className="home-review-stars" aria-hidden="true">★★★★★</span><span className="home-review-badge">Sample review</span></div>
            <blockquote>“{quote}”</blockquote>
            <div className="home-review-byline"><span className={`home-review-avatar home-review-avatar-${index % 3}`} aria-hidden="true" /><h3>{topic}</h3></div>
          </li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}
