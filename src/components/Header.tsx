import { PostContext } from "@/contexts/PostContext";
import { useContext, useState } from "react";

export const Header = () => {
    const postCTX = useContext(PostContext);

    const [titleInput, setTitleInput] = useState("");
    const [bodyInput, setBodyInput] = useState("");

    const handleAddButton = () => {
        if (titleInput && bodyInput) {
            postCTX?.addPost(titleInput, bodyInput);
            setTitleInput("");
            setBodyInput("");
        }
    }

    return (
        <header className="bg-gray-800 text-white p-4">
            <h1 className="text-2xl font-bold">Título Da Página </h1>

            <div className="max-w-xl flex flex-col mt-4 border-dotted border border-gray-300 p-4 rounded">
                <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="Digite o título do post"
                    className="p-2 rounded text-white border border-gray-300 w-full outline-none"
                />

                <textarea
                    value={bodyInput}
                    onChange={(e) => setBodyInput(e.target.value)}
                    placeholder="Digite o conteúdo do post"
                    className="h-24 p-2 rounded text-white mt-4 w-full border border-gray-300 outline-none"
                ></textarea>

                <button
                    onClick={handleAddButton}
                    className="bg-blue-500 text-white hover:bg-blue-700 
                    p-2 rounded mt-2 cursor-pointer duration-300">
                    Adicionar Post
                </button>
            </div>
        </header>
    );
}