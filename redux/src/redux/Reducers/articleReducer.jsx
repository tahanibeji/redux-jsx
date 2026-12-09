import { ADD_ARTICLE, DELETE_ARTICLE } from "../Constants/actionTypes";
 
const initialState = { articles: [] };
 
function articleReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ARTICLE:
      return { ...state, articles: [...state.articles, action.payload] };
    case DELETE_ARTICLE:
      return {
        ...state,
        articles: state.articles.filter((a) => a.id !== action.payload),
      };
    default:
      return state;
  }
}
 
export default articleReducer;