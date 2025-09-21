import React, { createContext, useContext, useState, useReducer } from 'react'
import { mockData } from '../data/mockData'

const AppContext = createContext()

const initialState = {
  user: null,
  experiences: mockData.experiences,
  chefs: mockData.chefs,
  bookings: [],
  filters: {
    cuisine: '',
    location: '',
    priceRange: '',
    date: '',
    dietary: ''
  },
  searchQuery: ''
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload }
    case 'ADD_BOOKING':
      return { ...state, bookings: [...state.bookings, action.payload] }
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experiences: state.experiences.map(exp =>
          exp.experienceId === action.payload.experienceId ? action.payload : exp
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)

  const value = {
    ...state,
    dispatch,
    isBookingModalOpen,
    setIsBookingModalOpen
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}