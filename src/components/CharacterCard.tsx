import type { Character as CharacterType } from '../rickandmorty/interfaces';
export default function CharacterCard({ character }: { character: CharacterType }) {
  return (
    <article className="character-card">
      <div className="characterCardImg">
        <img src={character.image} alt={character.name} />
      </div>
      <div className="characterCardContentWrapper">
        <div className="section">
          <a href={`/character/${character.id}`} className="characterCardLink">
            <h2>{character.name}</h2>
          </a>
          <span className="status">
            <span className="statusIcon"></span>
            {character.status} - {character.species}
          </span>
        </div>
        <div className="section">
          <span className="text-gray">Type:</span>
          {character.type}
        </div>
        <div className="section">
          <span className="text-gray">Last known location:</span>
          {character.location.name}
        </div>
      </div>
    </article>
  );
}
