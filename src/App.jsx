import Navbar from './components/Navbar'
import Theme from './components/Theme'
import Visits from './components/Visits'
import Head from './components/Head'


const App = () => {
  const Data = [{
    img: 'https://i.pinimg.com/736x/87/52/f7/8752f76983d6852084cbf2af191c92e0.jpg',
    place: 'Maldives',
    resort: 'Paradise Island Resort',
    pricee: '₹45,000',
    original: '₹65,000',
    ratings: '4.5'
  },
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0KUISseBm-nz6xq9S-C60_rOyY4PlY44XmsvQHkBkXdbjfaGo94qblIj8&s=10',
    place: 'Greese',
    resort: 'Luxury Sea View Hotel',
    pricee: '₹75,000',
    original: '₹95,000',
    ratings: '4.9'
  }, {
    img: 'https://i.szalas.hu/hotels/1412308/original/38223649.jpg',
    place: 'Indonesia',
    resort: 'Zen Garden Resort',
    pricee: '₹38,000',
    original: '48,000',
    ratings: '4.6'
  }, {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2n9r-RmZU_oRD0bLFufzBXaTPw0pe3xLcIfktasfcioM7hc-idwrqzbc&s=10',
    place: 'Dubai',
    resort: 'Skyline Premium Hotel',
    pricee: '56,000',
    original: '66,000',
    ratings: '4.8'
  }, {
    img: 'https://i.pinimg.com/736x/87/52/f7/8752f76983d6852084cbf2af191c92e0.jpg',
    place: 'Maldives',
    resort: 'Paradise Island Resort',
    pricee: '₹45,000',
    original: '₹65,000',
    ratings: '4.5'
  },
  {
    img: 'https://img.vistarooms.com/gallery/compressed/ocean-breeze-c207db.jpg',
    place: 'Bali',
    resort: 'Ocean Breeze Resort',
    pricee: '₹52,000',
    original: '₹68,000',
    ratings: '4.7'
  },
  {
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
    place: 'Switzerland',
    resort: 'Alpine Peak Hotel',
    pricee: '₹82,000',
    original: '₹98,000',
    ratings: '4.9'
  },
  {
    img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    place: 'Thailand',
    resort: 'Royal Beach Resort',
    pricee: '₹36,000',
    original: '₹48,000',
    ratings: '4.6'
  },
  {
    img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
    place: 'Singapore',
    resort: 'Marina Bay Hotel',
    pricee: '₹61,000',
    original: '₹76,000',
    ratings: '4.8'
  },
  {
    img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800',
    place: 'Paris',
    resort: 'Grand Palace Stay',
    pricee: '₹74,000',
    original: '₹89,000',
    ratings: '4.9'
  }
  ];
  return (
    <div>
      <Navbar />
      <Theme />
      <Head />
      <div className='Info'>
        {Data.map(function (elem) {
          return <Visits img={elem.img} place={elem.place} resort={elem.resort} pricee={elem.pricee} original={elem.original} ratings={elem.ratings} />
        })}
      </div>
    </div>
  )
}

export default App
