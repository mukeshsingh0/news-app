

function NewsItem({title,description,src,url}) {
  return (
    <div className="card bg-dark text-light d-inline-block my-3 mx-3 px2 py-2" style={{maxWidth:"345px"}}>
  <img src={src?src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaTXr7FzJmDhD7Mh1pC5MTPbL8qx_LDW7D_Q&s"} style={{height:"200px", width:"343px"}} className="card-img-top" alt="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaTXr7FzJmDhD7Mh1pC5MTPbL8qx_LDW7D_Q&s"/>
  <div className="card-body">
    <h5 className="card-title">{title.slice(0,50)}</h5>
    <p className="card-text">{description?description.slice(0,90):"random news"}</p>
    <a href={url} className="btn btn-primary">Read More</a>
  </div>
</div>
  )
}

export default NewsItem
