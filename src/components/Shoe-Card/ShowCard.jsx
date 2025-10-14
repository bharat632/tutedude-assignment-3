// import white from '../../assets/images/white.jpg'

function ShowCard(props){
    return (
        <div className="card" style={{width: "18rem", margin: "10px 0",  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)", background: "mediumaquamarine"}}>
            <img src={props.shoe.image} style={{maxHeight: "200px"}} className="card-img-top" alt={props.shoe.image.slice(props.shoe.image.lastIndexOf("/")+1, props.shoe.image.lastIndexOf("."))  } />
            <div className="card-body">
                <h5 className="card-title">{props.shoe.title}</h5>
                <p className="card-text">${props.shoe.price}</p>
                <a className="btn btn-warning" onClick={()=> props.addShoe(props.shoe)}>Add to Cart</a>
            </div>
        </div>
    )
}

export default ShowCard;    