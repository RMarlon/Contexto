import { PostContext } from "@/contexts/PostContext";
import { useContext } from "react";

export const PostList = () =>{
    const postCTX = useContext(PostContext);

    return(
        <div>
            {postCTX?.posts.map((item) => (
                <div key={item.id} className="border p-4 mb-4">
                    <h2 className="text-xl font-bold">{item.title}</h2>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    );
}