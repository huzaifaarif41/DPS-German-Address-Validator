export async function fetchByLocality(localityName) {
  const encodedLocality = encodeURIComponent(`^${localityName}`);
  const response = await fetch(
    `https://openplzapi.org/de/Localities?name=${encodedLocality}`
  );
  if (!response.ok) throw new Error('API request failed');
  return response.json();
}

export async function fetchByPostalCode(code) {
  const response = await fetch(
    `https://openplzapi.org/de/Localities?postalCode=${code}`
  );
  if (!response.ok) throw new Error('API request failed');
  return response.json();
}