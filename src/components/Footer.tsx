import { PostContext } from "@/contexts/PostContext";
import { useContext } from "react";

export const Footer = () => {
    const postCTX = useContext(PostContext);
    
    return(
        <footer className="bg-gray-800 text-white p-4 mt-4">
            Total de Post: {postCTX?.posts.length}
            <p>&copy; 2023 Minha Aplicação. Todos os direitos reservados.</p>
        </footer>
    );
}