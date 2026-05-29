import axios from 'axios';


const options = { 
    key: "55964404-2a93521496c9cce28db3b5c43",
    q: "",
    image_type: "photo", 
    orientation: "horizontal",
    safesearch: true,
}

export async function getImagesByQuery(query, page) { 
  const params = { ...options, per_page: 15, page: page };
  params.q = query;
  const response = await axios.get('https://pixabay.com/api/', { params});
  return response.data;

}

