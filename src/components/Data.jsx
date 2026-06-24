import { useState } from 'react'
import { useFetch } from './useFetch';
import Header from './Header';
import { InfinitySpin } from 'react-loader-spinner';

const Data = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useFetch('https://eonet.gsfc.nasa.gov/api/v3/events', setData, setLoading)

  return (
    <div className='data-wrapper'>
      <Header />

      {loading &&
        <div className="loading">
          <InfinitySpin
            width="200"
            color="#0B3D91"
            className='loading-item'
          />
        </div>
      }
      <div className="container">
        {
          data.map((item) => (
            <div key={item.id} className="event">
              <h1>{item.title}</h1>
              <p>{item.id}</p>
              <h3>{item.description}</h3>
              <a href={item.link}>{item.link}</a>
              <ul>
                <li>{item.geometry[0].date}</li>
                <li>{item.geometry[0].magnitudeUnit}</li>
                <li>{item.geometry[0].magnitudeValue}</li>
                <li>{item.geometry[0].type}</li>
                <li>{item.geometry[0].coordinates.join(', ')}</li>
              </ul>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Data