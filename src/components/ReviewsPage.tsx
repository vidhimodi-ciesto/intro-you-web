import { Helmet } from "react-helmet-async";
import HeaderApp from "./HeaderApp";
import FooterApp from "./FooterApp";
import heartButtonIcon from "figma:asset/3b78bb2c9df6774abaf1349c5427ba87c276ded9.png";
import eventPhoto1 from "../assets/reviews/image-1.png";
import eventPhoto2 from "../assets/reviews/image-2.png";
import eventPhoto3 from "../assets/reviews/image-3.png";
import eventPhoto4 from "../assets/reviews/image-4.jpg";

interface ReviewItem {
  id: string;
  name: string;
  membership: string;
  quote: string;
}

const REVIEWS_BY_ID: Record<string, ReviewItem> = {
  gurps: {
    id: "gurps",
    name: "Gurps",
    membership: "Concierge Member",
    quote:
      "“Thank you for building something different in a space that often feels quite impersonal! It feels like there are real people behind this platform who actually care about users.Your support & the customer experience has been excellent!”",
  },
  priya: {
    id: "priya",
    name: "Priya",
    membership: "Complete Member",
    quote:
      "“I’ve absolutely loved the concept of this platform and in my case it’s proven successful. Thank you for all your support and for introducing me to Amit! Things progressed positively and we’re now in a relationship.”",
  },
  vikesh: {
    id: "vikesh",
    name: "Vikesh",
    membership: "Concierge Member",
    quote:
      "“The whole process with IntroYou feels professional but personal at the same time, which makes dating that little bit easier. I’ve been introduced to a number of compatible people. It’s different from the typical dating apps.”",
  },
  sim: {
    id: "sim",
    name: "Sim",
    membership: "Complete Member",
    quote:
      "“Never thought anything would come of this but so glad I took that leap of faith. I have connected with someone and things are going well. I’d love to keep the team updated. Thank you for what you do, it’s amazing!”",
  },
  meera: {
    id: "meera",
    name: "Meera",
    membership: "Complete Member",
    quote:
      "“I opened up to dating again after a while and decided to join IntroYou. I’ve since been on a few dates and I feel optimistic about meeting my person! The team took the time to understand what’s important to me, which I’m really grateful for.”",
  },
  raj: {
    id: "raj",
    name: "Raj",
    membership: "Free Member",
    quote:
      "“I like that IntroYou is built around intention. Getting introduced to people who actually want the same thing is refreshing. Only on the free membership for now but have had a few intros already. Happy with it overall!”",
  },
  tara: {
    id: "tara",
    name: "Tara",
    membership: "Concierge Member",
    quote:
      "“Appreciated how private the service is. As someone working in media, I'm not comfortable having a public profile on dating apps, so IntroYou has been the perfect fit for me. It also saves me a lot of time. Thank you again!”",
  },
  shyam: {
    id: "shyam",
    name: "Shyam",
    membership: "Complete Member",
    quote:
      "“A family member recommended IntroYou to me, so I decided to go for the complete membership. I met my partner through the platform and we've been together for just over six months now. Things are going really well and I'm glad I gave it a go. I'll definitely be recommending IntroYou to friends.”",
  },
  gurleen: {
    id: "gurleen",
    name: "Gurleen",
    membership: "Complete Member",
    quote:
      "“Happy to have joined you guys. The intros on the platform have felt really thoughtful. I went to one of your events recently and actually met someone I'd matched with on the platform. Since then, we've properly started talking and are now dating. Thanks again for providing this service, it's very much needed!”",
  },
};

function ReviewCard({
  review,
  fullWidth = false,
  mobileOrder,
}: {
  review: ReviewItem;
  fullWidth?: boolean;
  mobileOrder: number;
}) {
  return (
    <article
      className={`reviews-page-card ${fullWidth ? "reviews-grid-full" : ""} reviews-mob-order-${mobileOrder}`}
    >
      <div>
        <span className="reviews-page-quote-mark" aria-hidden="true">
          “
        </span>
        <p className="reviews-page-quote">{review.quote}</p>
      </div>
      <div className="reviews-page-meta">
        <p className="reviews-page-author">{review.name}</p>
        <p className="reviews-page-tier">{review.membership}</p>
      </div>
    </article>
  );
}

export default function ReviewsPage() {
  const referrerSource =
    typeof window !== "undefined"
      ? sessionStorage.getItem("referrer_source") || "direct"
      : "direct";

  const isProductionHost =
    typeof window !== "undefined" &&
    (window.location.hostname === "intro-you.com" ||
      window.location.hostname === "www.intro-you.com");

  const registerUrl = `https://members.intro-you.com/profile?${new URLSearchParams(
    { source: referrerSource },
  ).toString()}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f6f9]">
      <Helmet>
        <title>IntroYou Reviews | Real Member Experiences</title>
        <meta
          name="description"
          content="Read genuine IntroYou reviews and discover what our members have to say about their personalised dating and matchmaking experiences."
        />
        <link rel="canonical" href="https://intro-you.com/introyou-reviews" />
        <meta
          name="robots"
          content={isProductionHost ? "index, follow" : "noindex, nofollow"}
        />
      </Helmet>

      <HeaderApp />

      <main className="reviews-page flex-1">
        <div className="reviews-page-container">
          <header className="reviews-page-header">
            <h1 className="playfair-display font-semibold letter-53 text-0E0E0E reviews-page-h1">
              <span style={{ color: "#820080" }}>IntroYou</span> Reviews
            </h1>
            <p className="reviews-page-subtitle">
              Read reviews from IntroYou members and discover their experiences.
            </p>
          </header>

          <div className="reviews-page-grid">
            {/* Row 1: Gurps (Full width) */}
            <ReviewCard review={REVIEWS_BY_ID.gurps} fullWidth mobileOrder={1} />

            {/* Row 2: Priya + Vikesh */}
            <ReviewCard review={REVIEWS_BY_ID.priya} mobileOrder={2} />
            <ReviewCard review={REVIEWS_BY_ID.vikesh} mobileOrder={4} />

            {/* Row 3: Picture 1 + Picture 2 */}
            <div className="reviews-photo-card reviews-mob-order-3">
              <img
                src={eventPhoto1}
                alt="Two signature cocktails stamped with the IntroYou logo at an IntroYou singles event"
                className="reviews-photo-img"
                style={{ objectPosition: "center center" }}
                decoding="async"
              />
            </div>
            <div className="reviews-photo-card reviews-mob-order-6">
              <img
                src={eventPhoto2}
                alt="IntroYou co-founders speaking with a microphone at an IntroYou members event"
                className="reviews-photo-img"
                style={{ objectPosition: "center 18%" }}
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Row 4: Sim (Full width) */}
            <ReviewCard review={REVIEWS_BY_ID.sim} fullWidth mobileOrder={5} />

            {/* Row 5: Picture 3 + Picture 4 */}
            <div className="reviews-photo-card reviews-mob-order-9">
              <img
                src={eventPhoto3}
                alt="Smiling guests dining together at an IntroYou curated dinner event"
                className="reviews-photo-img"
                style={{ objectPosition: "center 28%" }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="reviews-photo-card reviews-mob-order-12">
              <img
                src={eventPhoto4}
                alt="Guests mingling at an evening IntroYou matchmaking social event"
                className="reviews-photo-img"
                style={{ objectPosition: "center 42%" }}
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Row 6: Meera + Raj */}
            <ReviewCard review={REVIEWS_BY_ID.meera} mobileOrder={7} />
            <ReviewCard review={REVIEWS_BY_ID.raj} mobileOrder={8} />

            {/* Row 7: Tara (Full width) */}
            <ReviewCard review={REVIEWS_BY_ID.tara} fullWidth mobileOrder={10} />

            {/* Row 8: Shyam + Gurleen */}
            <ReviewCard review={REVIEWS_BY_ID.shyam} mobileOrder={11} />
            <ReviewCard review={REVIEWS_BY_ID.gurleen} mobileOrder={13} />
          </div>

          {/* Bottom Banner */}
          <section
            className="reviews-cta-banner"
            aria-labelledby="ready-to-try-introyou"
          >
            <h2
              id="ready-to-try-introyou"
              className="playfair-display font-semibold letter-53 text-0E0E0E reviews-cta-heading"
            >
              Ready to Try <span style={{ color: "#820080" }}>IntroYou?</span>
            </h2>
            <p className="reviews-cta-desc">
              A more personal approach to dating, with introductions based on
              compatibility, values and intentions.
            </p>
            <a href={registerUrl} className="reviews-cta-button btn-main">
              <span>Find your match</span>
              <img
                src={heartButtonIcon}
                alt=""
                aria-hidden="true"
                className="w-5 h-5 h-icon"
              />
            </a>
          </section>
        </div>
      </main>

      <FooterApp />
    </div>
  );
}
