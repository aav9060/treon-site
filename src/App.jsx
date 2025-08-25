import { useState } from 'react'
import './App.css'
import Navbar from './assets/navBar.jsx'
import HeroImageRight from './assets/heroImage.jsx'
import EmblaCarousel from './assets/acceptedInsurance.jsx'
import Services from './assets/services.jsx'
import Staff from './assets/staff.jsx'
import Gallery from './assets/imageGallery.jsx'
import History from './assets/history.jsx'
import {APIProvider, Map, Marker, InfoWindow} from '@vis.gl/react-google-maps'
import { ReactGoogleReview, ReactGoogleReviews } from 'react-google-reviews'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faPhone, faLocationDot} from '@fortawesome/free-solid-svg-icons'
import "react-google-reviews/dist/index.css"
import Footer from './assets/footer.jsx'

function App() {

  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
    <Navbar/>
    <HeroImageRight/>
    <History/>
    <Staff/>
    <Services/>
     <EmblaCarousel
      slides={[
        { id: 1, insuranceImage: 'src/assets/images/deltaDental.png', insuranceName: 'Delta Dental' },
        { id: 2, insuranceImage: 'src/assets/images/BCBS.png', insuranceName: 'Blue Cross Blue Shield' },
        { id: 3, insuranceImage: 'src/assets/images/Cigna.png', insuranceName: 'Cigna' },
        { id: 4, insuranceImage: 'src/assets/images/guardian.png', insuranceName: 'Guardian' },
        { id: 5, insuranceImage: 'src/assets/images/principal.png', insuranceName: 'Principal' },
        { id: 6, insuranceImage: 'src/assets/images/Ameritas.png', insuranceName: 'Ameritas' },
        { id: 7, insuranceImage: 'src/assets/images/dominion.png', insuranceName: 'Dominion' },
        { id: 8, insuranceImage: 'src/assets/images/anthem.png', insuranceName: 'Anthem' },

      ]}
      options={{ loop: true, draggable:false, dragFree: false, containScroll:'trimSnaps' }}
      />
     <div className="reviewCarousel">
        {/*<h1>What Our Patients Say</h1>
        <ReactGoogleReviews layout="carousel" featurableId='5256c37c-b822-4a5f-a4f7-0c7833924d72'/>*/}
      </div>
        <script type="text/javascript" src="https://birdeye.com/embed/v7/174561522161760/11/987654321301115183" async></script>
        <div id="bf-revz-widget-987654321301115183" ></div>
      <div className='map-background'>
        <div className='map'>
          <APIProvider apiKey={import.meta.env.VITE_API_KEY}>
            <Map
              style={{width: '100%  ', height: 'auto'}}
              defaultCenter={{lat: 42.2795895395796, lng: -71.13525666522412}}
              defaultZoom={18}
              gestureHandling={'cooperative'}
              zoomControl={true}
              mapTypeControl={false}
              scaleControl={true}
              streetViewControl={false}
              rotateControl={false}
              fullscreenControl={false}
              cameraControl={false}
            >
            <Marker 
            position={{lat: 42.2795895395796, lng: -71.13525666522412}}
            title = "Dental Collaborative"
            />
          </Map>
          </APIProvider>
          <div className="map-info"> 
            <h2>Phone Number:</h2>
            <p><FontAwesomeIcon icon={faPhone} /> +1 (781) 323-6020</p>
            <h2>Address:</h2>
            <p><FontAwesomeIcon icon={faLocationDot} /> 4452 Washington St</p><p> Rosindale, MA 02131</p>
            <h2>Hours of Operations:</h2>
              <p>Monday: 9am - 5pm</p>
              <p>Tuesday: 9am - 6pm</p>
              <p>Wednesday: 9am - 5pm</p>
              <p>Thursday: 9am - 6pm</p>
              <p>Friday: Closed</p>
              <p>Saturday: 8am - 2pm</p>
              <p>Sunday: Closed</p>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default App
