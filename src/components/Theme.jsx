import image from "./image.png";

const Theme = () => {
    return (
        <div className='desc'>
            <img src={image} />
            <div className='overlay'>
                <div className='quotation'>
                    <h1>Explore the world</h1>
                    <h1 className="purple">Your adventure awaits!</h1>
                    <p>Find the best deals on flights, hotels and  holiday packages.</p>
                </div>
                <div className='search'>
                    <div className='ff'>
                        <i class="ri-map-pin-line"></i>
                        <div>
                            <p>Destination</p>
                            <p>Where to?</p>
                        </div>
                        <i class="ri-arrow-drop-down-line"></i>
                    </div>
                    <div className='ff'>
                        <i class="ri-calendar-view"></i>
                        <div>
                            <p>Check in</p>
                            <p>Add Date</p>
                        </div>
                        <i class="ri-arrow-drop-down-line"></i>
                    </div>
                    <div className='ff'>
                        <i class="ri-calendar-view"></i>
                        <div>
                            <p>Check out</p>
                            <p>Add Date</p>
                        </div>
                        <i class="ri-arrow-drop-down-line"></i>
                    </div>
                    <div className='ff'>
                        <i class="ri-user-line"></i>
                        <div>
                            <p>Travelers</p>
                            <p>2 Travelers</p>
                        </div>
                        <i class="ri-arrow-drop-down-line"></i>
                    </div>
                    <div>
                        <button>Search</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Theme
