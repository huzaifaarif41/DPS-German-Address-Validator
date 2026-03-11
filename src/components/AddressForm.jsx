import { useState, useEffect, useCallback } from 'react';
import { useDebounce } from '../useDebounce';
import { fetchByLocality, fetchByPostalCode } from '../api';
import { TextInput } from './TextInput';
import { PostalCodeField } from './PostalCodeField';
import { StatusMessage } from './StatusMessage';

export function AddressForm() {
  const [locality, setLocality] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [postalCodesList, setPostalCodesList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const debounce = useDebounce();

  const searchByLocality = useCallback(async (localityName) => {
    if (!localityName || localityName.length < 2) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchByLocality(localityName);
      if (data.length === 0) {
        setError('No localities found');
        setShowDropdown(false);
        setPostalCodesList([]);
      } else {
        const uniqueCodes = [...new Set(data.map(item => item.postalCode))];
        if (uniqueCodes.length === 1) {
          setPostalCode(uniqueCodes[0]);
          setShowDropdown(false);
          setPostalCodesList([]);
        } else {
          setPostalCodesList(uniqueCodes);
          setShowDropdown(true);
          setPostalCode('');
        }
      }
    } catch {
      setError('Error fetching data from API');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByPostalCode = useCallback(async (code) => {
    if (!code || code.length < 3) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchByPostalCode(code);
      if (data.length === 0) {
        setError('Invalid postal code');
        setLocality('');
      } else {
        const uniqueLocalities = [...new Set(data.map(item => item.name))];
        setLocality(uniqueLocalities[0]);
        setError('');
      }
    } catch {
      setError('Error fetching data from API');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLocalityChange = (e) => {
    const value = e.target.value;
    setLocality(value);
    setPostalCode('');
    setShowDropdown(false);
    debounce(() => searchByLocality(value), 1000);
  };

  const handlePostalCodeChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      setPostalCode(value);
      debounce(() => searchByPostalCode(value), 1000);
    }
  };

  const handlePostalCodeSelect = (selectedCode) => {
    setPostalCode(selectedCode);
    setShowDropdown(false);
    searchByPostalCode(selectedCode);
  };

  return (
    <div className="form-card">
      <TextInput
        id="locality"
        label="Locality (City / Town)"
        value={locality}
        onChange={handleLocalityChange}
        placeholder="Enter city or town name"
        hasError={!!error && !postalCode}
      />
      <PostalCodeField
        value={postalCode}
        onChange={handlePostalCodeChange}
        showDropdown={showDropdown}
        options={postalCodesList}
        onSelect={handlePostalCodeSelect}
        hasError={!!error && !locality}
      />
      <StatusMessage
        loading={loading}
        error={error}
        locality={locality}
        postalCode={postalCode}
      />
    </div>
  );
}