import { Link } from "react-router"

const About = () => {
  return (
    <div className="about-container">
        <p>EONET is an open-source Application Programmer Interface (API) built to provide a curated reference of continuously updated, near real-time, natural event metadata. The metadata data are accessible via web services that link natural events to thematically-related image sources. Using client applications, such as NASA Worldview, users can browse the entire globe daily and look for natural events as they occur. Some applications include monitoring storms in the tropics, dust storms over deserts, or wildland fires in the summers. These events are constantly occurring, and NASA NRT imagery can represent them all using a variety of different data parameters. EONET provides flexibility by providing the curated data and leaving it to the application developer to decide how the data is displayed and paired for their application needs.</p>
        <h1>Event Curation</h1>
        <p>The curation of events is a significant component of the EONET system, and while the technical details are, to an extent, straight forward, the definition of what exactly constitutes an event is fluid and daring us to be constrained. What are the contextual parameters of an event? If one curator defines a specific wildfire in Idaho as a discrete event and another defines the summer wildfire season in the Pacific Northwest as a single event, what does that mean for the end user? If an end user can filter by source/curator, does that provide them with ample context for the development of their application?</p>
        <button>
          <Link to="events" className="link">
            See Events
          </Link>
        </button>
    </div>
  )
}

export default About