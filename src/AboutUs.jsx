import './AboutUs.css';

function AboutUs({ heading: Heading = 'h2' }) {
  return (
    <div className="about-us-container">
      <Heading className="about-us-description">About Paradise Nursery</Heading>
      <p className="about-us-content">
        Paradise Nursery sells houseplants grown in our own greenhouse. We stock leafy
        foliage plants, plants with a strong scent, plants traditionally grown to keep insects away
        and plants that survive with little care.
      </p>
      <p className="about-us-content">
        We check every plant for pests and root health before we pack it. Each order comes with a
        care card that tells you how much light and water the plant needs.
      </p>
      <p className="about-us-content">
        Have a question about a plant? Ask us before you buy and we will help you pick one that
        fits your room.
      </p>
    </div>
  );
}

export default AboutUs;
