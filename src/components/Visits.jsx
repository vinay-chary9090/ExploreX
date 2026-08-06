const Visits = (props) => {
    return (
        <div className='places'>
            <img src={props.img} />
            <div className='details'>
                <p className='mal'><span><i class="ri-map-pin-line"></i></span>{props.place}</p>
                <p className='rating'><i class="ri-star-s-fill"></i>{props.ratings}</p>
            </div>
            <div className='price'>
                <h1>{props.resort}</h1>
                <div className='prices'>
                    <h1>{props.pricee}</h1>
                    <h1 className='original'>{props.original}</h1>
                </div>
            </div>
        </div>
    )
}

export default Visits
