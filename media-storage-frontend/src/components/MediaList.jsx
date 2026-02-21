import { useEffect, useState } from "react";
import API from "../services/api";


function MediaList() {

  const [media, setMedia] = useState([]);

  useEffect(() => {
    
    API.get("/media")
      .then(res => setMedia(res.data));
      console.log(media);
  }, []);

  return (
    <div >
      {media.map((item) => (
        <div class= "img-container">
          <img 
          src={item.url} 
          alt="image" 
          />
        </div>
      ))}

    </div>
  );
}

export default MediaList;
