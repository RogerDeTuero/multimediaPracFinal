import './Cart.css';

function Cart({ cart, remove }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <h2>Les teves activitats</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">No has seleccionat activitats.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Activitat</th>
              <th>Quantitat</th>
              <th>Preu unitari (€)</th>
              <th>Subtotal (€)</th>
              <th>Acció</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button
                    className="remove-btn"
                    onClick={() => remove(item.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="cart-total">
        <strong>Total:</strong> {total} €
      </p>
    </section>
  );
}

export default Cart;

