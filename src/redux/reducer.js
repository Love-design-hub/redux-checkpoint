import { ADD_TASK, TOGGLE_TASK, EDIT_TASK, SET_FILTER } from './actions';

const initialState = {
  tasks: [],    
  filter: 'all' 
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload] // Adds the new task to the list
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        )
      };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, description: action.payload.newDescription } : task
        ) 
      };

    case SET_FILTER:
      return {
        ...state,
        filter: action.payload 
      };

    default:
      return state;
  }
};

export default todoReducer;