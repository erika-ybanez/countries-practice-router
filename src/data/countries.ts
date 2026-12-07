// Describes the shape of one country.
// TypeScript checks every country below has all these fields.
export interface Country {
  id: string
  name: string
  capital: string
  continent: string
  population: string
  language: string
}

// The data the app displays.
// Country[] means "an array of Country objects".
const countries: Country[] = [
  {
    id: 'nz',
    name: 'New Zealand',
    capital: 'Wellington',
    continent: 'Oceania',
    population: 'About 5.3 million',
    language: 'English, te reo Māori, NZ Sign Language',
  },
  {
    id: 'au',
    name: 'Australia',
    capital: 'Canberra',
    continent: 'Oceania',
    population: 'About 27 million',
    language: 'English',
  },
  {
    id: 'jp',
    name: 'Japan',
    capital: 'Tokyo',
    continent: 'Asia',
    population: 'About 124 million',
    language: 'Japanese',
  },
  {
    id: 'ca',
    name: 'Canada',
    capital: 'Ottawa',
    continent: 'North America',
    population: 'About 41 million',
    language: 'English, French',
  },
  {
    id: 'ke',
    name: 'Kenya',
    capital: 'Nairobi',
    continent: 'Africa',
    population: 'About 56 million',
    language: 'Swahili, English',
  },
  {
    id: 'br',
    name: 'Brazil',
    capital: 'Brasília',
    continent: 'South America',
    population: 'About 212 million',
    language: 'Portuguese',
  },
]

export default countries