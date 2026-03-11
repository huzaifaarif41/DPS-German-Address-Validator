import './App.css';
import { AddressForm } from './components/AddressForm';
import { HintBox } from './components/HintBox';

export default function App() {
  return (
    <div className="page">
      <div className="header">
        <div className="header-title">
          <div className="header-accent" />
          <h1>German Address Validator</h1>
        </div>
        <p className="header-subtitle">
          Enter a locality or PLZ
        </p>
      </div>
      <AddressForm />
      <HintBox />
    </div>
  );
}