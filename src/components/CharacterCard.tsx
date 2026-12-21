import type { Character as CharacterType } from '../rickandmorty/interfaces';
import { Link } from 'react-router';
export default function CharacterCard({
  character,
  isLink = true,
}: {
  character: CharacterType;
  isLink?: boolean;
}) {
  return (
    <article className="character-card">
      <div className="characterCardImg">
        <img src={character.image} alt={character.name} />
      </div>
      <div className="characterCardContentWrapper">
        <div className="section">
          {isLink ? (
            <Link to={`/character/${character.id}`} className="characterCardLink">
              <h2>{character.name}</h2>
            </Link>
          ) : (
            <h2>{character.name}</h2>
          )}
          <span className="status">
            <span className="statusIcon" data-status={character.status}></span>
            {character.status} - {character.species}
          </span>
        </div>
        <div className="section">
          <span className="text-gray">Type:</span>
          {character.type || 'N/A'}
        </div>
        <div className="section">
          <span className="text-gray">Gender:</span>
          {character.gender}
        </div>
        <div className="section">
          <span className="text-gray">Last known location:</span>
          {character.location.name}
        </div>
      </div>
    </article>
  );
}
