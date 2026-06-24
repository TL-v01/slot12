import PropTypes from 'prop-types'
import './AnimalCard.css'

export default function AnimalCard({ name, scientificName, size, diet, additional, showAdditional }) {
  return (
    <article className="animal-card">
      <div className="animal-card__image" aria-hidden="true" />
      <div className="animal-card__body">
        <h2>{name}</h2>
        <p className="animal-card__subtitle">Scientific Name: {scientificName}</p>
        <ul className="animal-card__info">
          <li>{size} kg</li>
          <li>{diet.join(', ')}</li>
        </ul>
        <button type="button" onClick={() => showAdditional(additional)}>
          More Info
        </button>
      </div>
    </article>
  )
}

AnimalCard.propTypes = {
  additional: PropTypes.shape({
    link: PropTypes.string,
    notes: PropTypes.string,
  }),
  diet: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  scientificName: PropTypes.string.isRequired,
  showAdditional: PropTypes.func.isRequired,
  size: PropTypes.number.isRequired,
}

AnimalCard.defaultProps = {
  additional: {
    notes: 'No Additional Information',
  },
}
