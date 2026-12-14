import About from './components/About.jsx';
import useApiData from './utils/useApiData.js';

export default function Home() {
  const { data, error } = useApiData('about/');

  return (
    <>
      <h1>Welcome to the Oliver Institute of Technology!</h1>
      <p>Home of the theorists, innovators, and trendsetters</p>
      {error && <p role="alert">About information is temporarily unavailable.</p>}
      {!data && !error && <p role="status">Loading about information…</p>}
      {data && <div className="App"><About data={data} /></div>}
    </>
  );
}
