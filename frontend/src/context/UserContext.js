import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { userAPI } from '../services/api';

const UserContext = createContext();

const initialState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null,
};

const userReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: action.payload ? null : state.error };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_USERS':
      return { ...state, users: action.payload, loading: false, error: null };
    
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload, loading: false, error: null };
    
    case 'ADD_USER':
      return { ...state, users: [action.payload, ...state.users], loading: false, error: null };
    
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(user => 
          user.id === action.payload.id ? action.payload : user
        ),
        currentUser: state.currentUser?.id === action.payload.id ? action.payload : state.currentUser,
        loading: false,
        error: null
      };
    
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(user => user.id !== action.payload),
        currentUser: state.currentUser?.id === action.payload ? null : state.currentUser,
        loading: false,
        error: null
      };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  const fetchUsers = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Add timeout to prevent infinite loading
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout')), 10000)
      );
      
      const response = await Promise.race([
        userAPI.getAllUsers(),
        timeoutPromise
      ]);
      
      dispatch({ type: 'SET_USERS', payload: response.data });
    } catch (error) {
      console.error('Error fetching users:', error);
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error.message === 'Request timeout' 
          ? 'Server is not responding. Please check if the backend is running.'
          : error.response?.data?.error || 'Failed to fetch users' 
      });
    }
  }, []); // Empty dependency array to prevent recreation

  const fetchUserById = useCallback(async (id) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await userAPI.getUserById(id);
      dispatch({ type: 'SET_CURRENT_USER', payload: response.data });
    } catch (error) {
      dispatch({ 
        type: 'SET_ERROR', 
        payload: error.response?.data?.error || 'Failed to fetch user' 
      });
    }
  }, []);

  const createUser = useCallback(async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await userAPI.createUser(userData);
      dispatch({ type: 'ADD_USER', payload: response.data });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create user';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw new Error(errorMessage);
    }
  }, []);

  const updateUser = useCallback(async (id, userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await userAPI.updateUser(id, userData);
      dispatch({ type: 'UPDATE_USER', payload: response.data });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to update user';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw new Error(errorMessage);
    }
  }, []);

  const deleteUser = useCallback(async (id) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await userAPI.deleteUser(id);
      dispatch({ type: 'DELETE_USER', payload: id });
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to delete user';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw new Error(errorMessage);
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const value = {
    ...state,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
    clearError,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
