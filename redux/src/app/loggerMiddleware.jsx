export const logger = (store) => (next) => (action) => {
  console.log("Action :", action);
  const result = next(action);
  console.log("Nouvel état :", store.getState());
  return result;
};