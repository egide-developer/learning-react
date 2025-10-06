import React, { useContext } from 'react'
import './App.css'
import { UserContext, UserProvider } from './StateManagement/ContextApi';
import DashboardIndex from './Dashboard/Index';
import Counter from './components/Counter';
import DisplayValue from './components/DisplayValue';
const App = () => {
    return (
        <UserProvider>
            <DashboardIndex />
            <Counter />
            <DisplayValue />
        </UserProvider>
    )
}

export default App