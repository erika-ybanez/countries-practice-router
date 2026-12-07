import { Link, useParams } from 'react-router'

import countries from '../data/countries'

function CountryDetail() {
  const { id } = useParams()
  const country = countries.find((c) => c.id === id)

  if (!country) {
    return (
      <>
        <h1>Country not found</h1>
        <Link to="/countries">Back to all countries</Link>
      </>
    )
  }

  return (
    <>
      {/* Bigger flag. It gets alt text because it's the main image. */}
      <img
        className="flag-large"
        src={`https://flagcdn.com/w320/${country.id}.png`}
        alt={`Flag of ${country.name}`}
      />
      <h1>{country.name}</h1>
      <dl>
        <dt>Capital</dt>
        <dd>{country.capital}</dd>
        <dt>Continent</dt>
        <dd>{country.continent}</dd>
        <dt>Population</dt>
        <dd>{country.population}</dd>
        <dt>Languages</dt>
        <dd>{country.language}</dd>
      </dl>
      <Link to="/countries">Back to all countries</Link>
    </>
  )
}

export default CountryDetail