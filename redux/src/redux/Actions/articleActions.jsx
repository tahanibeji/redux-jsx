import { ADD_ARTICLE, DELETE_ARTICLE } from "../Constants/actionTypes";
 
//Cette fonction reçoit un article en paramètre et retourne un objet JavaScript.
export const addArticle = (articles) => ({
  type: ADD_ARTICLE,
  payload: articles,
});
 
export const deleteArticle = (id) => ({
  type: DELETE_ARTICLE,
  payload: id,
});