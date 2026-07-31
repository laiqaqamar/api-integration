import { useEffect, useState} from "react";
import api from "../services/api";

function Posts(){
    const [posts,setposts]=useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        fetchPosts();
    }, []);

    const fetchPosts= async () =>{
        try {
            const response = await api.get("/posts");
            setposts(response.data);
            setLoading(false);
        }
        catch(error){
            console.log(error);
            setLoading(false);
        }
    };
         if (loading) {

  return( <h2>Loading Posts...</h2>);
}
    return (
   
        <div>
            <h1>Posts List</h1>
            {posts.map((post)=>(
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <hr/>
                </div>
            ))}
        </div>
    );
}
export default Posts;