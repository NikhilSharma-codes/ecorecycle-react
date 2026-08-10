export default function Mascot({ className = "" }) {
  return (
    <div className={`mascot-wrapper ${className}`}>

      {/* Speech Bubble */}
      <div className="mascot-message">

        <div className="message-title">
          <span>💚</span>
          Evy says
        </div>

        <p>
          Wait! Don't throw that away!
          <br />
          Let's give it a second life! ✨♻️
        </p>

      </div>

      {/* Evy */}
      <img
        src="/Evy_character.png"
        alt="Evy - EcoRecycle mascot"
        className="evy-character"
      />

    </div>
  );
}