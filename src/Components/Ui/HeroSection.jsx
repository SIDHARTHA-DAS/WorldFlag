import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">Explore the World, One country at a Time</h1>
          <p className="paragraph">"A country is a defined region with its own government, culture, and identity. It represents people living together under common laws, traditions, and values that shape their society and future."</p>
          <button className="btn btn-darken btn-inline bg-white-box">Start Exploring <FaLongArrowAltRight/></button>
        </div>
        <div className="hero-image">
          <img src="/world.png" alt="world" className="banner-image " />
        </div>
      </div>
    </main>
  )
}

export default HeroSection
