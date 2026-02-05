import { useEffect, useState } from "react"
import NewsItem from "./NewsItem";


const NewsBord = ({category}) => {
    let [articles,setArticles]=useState([]);

   useEffect(()=>{
      let url=`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
      fetch (url).then(Response=>Response.json()).then(data=>setArticles(data.articles))
    },[category])
  return (
    <div>
      <h2 className="text-center">Latest <span className="badge bg-danger">News</span></h2>
      {articles.map((news,index)=>{
         return<NewsItem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url}/>
       })
      }
    </div>
  )
}

export default NewsBord
// import { useEffect, useState } from "react";
// import NewsItem from "./NewsItem";

// const NewsBord = () => {
//   let [articles, setArticles] = useState([]);

//   useEffect(() => {
//     const fetchNews = async () => {
//       try {
//         let url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${
//           import.meta.env.VITE_API_KEY
//         }`;

//         const response = await fetch(url);
//         const data = await response.json();

//         if (data.articles) {
//           setArticles(data.articles);
//         } else {
//           setArticles([]); // fallback if no articles
//           console.error("No articles found:", data);
//         }
//       } catch (err) {
//         console.error("Error fetching news:", err);
//       }
//     };

//     fetchNews();
//   }, []);

//   return (
//     <div>
//       <h2 className="text-center">
//         Latest <span className="badge bg-danger">News</span>
//       </h2>

//       {articles.length > 0 ? (
//         articles.map((news, index) => (
//           <NewsItem
//             key={index}
//             title={news.title}
//             description={news.description}
//             src={news.urlToImage} // ✅ fixed property name
//             url={news.url}
//           />
//         ))
//       ) : (
//         <p className="text-center">No news available</p>
//       )}
//     </div>
//   );
// };

// export default NewsBord;
