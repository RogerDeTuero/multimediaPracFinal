import './Activities.css';

const activities = [
  { id: 1, name: "Visita guiada pel poble vell", price: 15 },
  { id: 3, name: "Museu de la sal", price: 14 },
  { id: 4, name: "Museu de l'anxova'", price: 12 },
  { id: 5, name: "Dansa d'havaneres", price: 5 },
  { id: 6, name: "Viatge en barco", price: 30 },
  { id: 7, name: "Viatge en barco amb mirador submarí", price: 45 },
  { id: 8, name: "Curs de wind-surf", price: 50 },
  { id: 9, name: "Curs de kite-surf", price: 50 },
  { id: 10, name: "Sortida de submarinisme", price: 90 },
  { id: 11, name: "Concert folclòric", price: 10 }
  
];

function Activities({ onAdd }) {
  return (
    <section className="activities-section">
      <h2>Activitats turístiques</h2>
      <div className="activities-list">
        {activities.map((act) => (
          <div key={act.id} className="activity-item">
            <div className="activity-left">
              <button
                className="add-btn"
                onClick={() => onAdd(act)}
              >
                Afegir
              </button>
              <span className="activity-name">{act.name}</span>
            </div>

            <span className="activity-price">{act.price} €</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Activities;