import { format } from 'date-fns';
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Current Date and Time</h1>
      <p>{format(new Date(), 'yyyy-MM-dd HH:mm:ss')}</p>
    </div>
  )
}

export default App;