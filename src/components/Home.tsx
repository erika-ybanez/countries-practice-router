import { Link } from 'react-router'

// Import the data so Home can show how many countries there are
import countries from '../data/countries'

function Home() {
  return (
    <>
      <h1>Let's explore the world</h1>
      <p>Learn a few facts about {countries.length} featured countries.</p>
    </>
  )
}

export default Home