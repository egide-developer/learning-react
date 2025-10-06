import React from 'react'

import { useLocation, useNavigate } from 'react-router-dom';


const UserCard = () => {
    const { state } = useLocation();
    const user = state?.user;

    if (!user) {
        return <div>No user data available.</div>;
    }
const navigate = useNavigate();

return (
    <div style={{
        padding: '20px',
        maxWidth: '400px',
        margin: '20px auto',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        backgroundColor: '#faaaaf'
    }}>
        <h2 style={{
            color: '#333',
            borderBottom: '2px solid #eee',
            paddingBottom: '10px',
            marginBottom: '20px'
        }}>User Details</h2>   
        <p style={{ margin: '10px 0' }}><strong>ID:</strong> {user.id}</p>
        <p style={{ margin: '10px 0' }}><strong>Name:</strong> {user.name}</p>
        <button 
            onClick={() => navigate(-1)}
            style={{
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '15px'
            }}
        >
            Back
        </button>
    </div>
)
}

export default UserCard