import CountryFacts from "../api/countryData.json";

const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are the Interesting Fact <br />
        we're proud of
      </h2>

      <div className="gradient-cards">
        {CountryFacts.map((items, i) => {
          return (
            <div key={i} className="card">
              <div className="container-card bg-green-box">
                <p className="card-title">{items.countryName}</p>
                <p>
                  <span className="card-description">Capital: </span>
                  {items.capital}
                </p>
                <p>
                  <span className="card-description">Population: </span>
                  {items.population}
                </p>
                <p>
                  <span className="card-description">Intresting Fact: </span>
                  {items.interestingFact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default About;
