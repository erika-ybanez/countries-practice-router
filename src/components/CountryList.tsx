import { Link } from 'react-router'

import countries from '../data/countries'

function CountryList() {
  return (
    <>
      <h1>Countries</h1>
      <ul>
        {countries.map((country) => (
          <li key={country.id}>
            <Link to={`/countries/${country.id}`}>
              {/* Flag image built from the country id, e.g. nz.png.
                  alt="" because the name is right next to it. */}
              <img
                className="flag"
                src={`https://flagcdn.com/w80/${country.id}.png`}
                alt=""
              />
              {country.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default CountryList