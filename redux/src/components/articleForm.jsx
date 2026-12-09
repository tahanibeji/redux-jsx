import { useState } from "react";
import { useDispatch } from "react-redux";
import { addArticle } from "../redux/actions/articleActions";
 
function ArticleForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
 
  const handleSubmit = () => {
    dispatch(addArticle({ id: Date.now(), title }));
    setTitle("");
  };
  // return <input /> et <button onClick={handleSubmit} />

return (
  <div>
    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />
    <button onClick={handleSubmit}>Ajouter</button>
  </div>
);
}   
export default ArticleForm;