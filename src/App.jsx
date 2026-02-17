import { useState } from 'react';

function App() {
  // Pamięć dla listy wydatków
  const [expenses, setExpenses] = useState([
    { id: 1, name: 'Kawa', amount: 15 },
    { id: 2, name: 'Paliwo', amount: 200 }
  ]);

  // Pamięć dla formularza (to, co wpisujesz w pola)
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');

  // Funkcja dodająca nowy wydatek
  const handleAddExpense = (e) => {
    e.preventDefault(); // Zapobiega odświeżeniu strony
    
    // Sprawdzamy, czy pola nie są puste
    if (!newName || !newAmount) return alert('Wypełnij wszystkie pola!');

    // Tworzymy nowy obiekt wydatku
    const newExpense = {
      id: Date.now(), // unikalne ID
      name: newName,
      amount: parseFloat(newAmount)
    };

    // Dodajemy do pamięci
    setExpenses([...expenses, newExpense]);
    
    // Czyścimy formularz
    setNewName('');
    setNewAmount('');
  };

  // Dynamiczna suma wszystkich wydatków
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Funkcja usuwająca wydatek po id
  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Mój Tracker Wydatków</h1>
      <p
        style={{
          textAlign: 'center',
          fontSize: '28px',
          fontWeight: 'bold',
          margin: '10px 0 25px',
          color: '#4CAF50'
        }}
      >
        Suma wydatków: {totalAmount.toFixed(2)} zł
      </p>

      {/* Formularz wprowadzania */}
      <form onSubmit={handleAddExpense} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Nazwa (np. Zakupy)" 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <input 
          type="number" 
          placeholder="Kwota (zł)" 
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
          style={{ width: '120px', padding: '10px', fontSize: '16px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Dodaj
        </button>
      </form>

      {/* Tabela wydatków */}
      <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ddd' }}>
            <th style={{ padding: '12px', textAlign: 'left', color: '#333' }}>Nazwa</th>
            <th style={{ padding: '12px', textAlign: 'right', color: '#333' }}>Kwota</th>
            <th style={{ width: '70px' }} aria-label="Akcje">Akcje</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px', color: '#555' }}>{expense.name}</td>
              <td style={{ padding: '12px', textAlign: 'right', color: '#4CAF50', fontWeight: 'bold' }}>
                {expense.amount} zł
              </td>
              <td style={{ padding: '12px', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => handleDeleteExpense(expense.id)}
                  style={{
                    padding: '4px 10px',
                    fontSize: '12px',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: '#f44336',
                    color: '#fff',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)'
                  }}
                >
                  Usuń
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;