const api = 'https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/';

export default async function getData(endpoint, signal) {
  const response = await fetch(new URL(endpoint, api), { signal });
  if (!response.ok) {
    throw new Error('RIT data request failed (' + response.status + ')');
  }
  return response.json();
}
