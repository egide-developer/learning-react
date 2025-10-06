import React from 'react'
import { Link } from 'react-router-dom';


const Lists = () => {
    const users = [
        { id: 1, name: 'User 1' },
        { id: 2, name: 'User 2' },
        { id: 3, name: 'User 3' },
        { id: 4, name: 'User 4' },
    ];

    const userItems = [];
    for (let i = 0; i < users.length; i++) {
        const user = users[i];
        userItems.push(
            <li key={user.id} style={{
                margin: '10px 0',
                padding: '10px',
                borderRadius: '4px',
                backgroundColor: '#f5f5f5',
                transition: 'background-color 0.2s'
            }}>
                <Link to={`/user/${user.id}`} 
                    state={{ user }}
                    style={{
                        textDecoration: 'none',
                        color: '#2196f3',
                        display: 'block'
                    }}>
                    {user.name}
                </Link>
            </li>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ color: '#333', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
                User List
            </h2>
            <ul style={{ 
                listStyle: 'none', 
                padding: 0,
                margin: '20px 0' 
            }}>
                {users.map(user => (
                    <li key={user.id} style={{
                        margin: '10px 0',
                        padding: '10px',
                        borderRadius: '4px',
                        backgroundColor: '#f5f5f5',
                        transition: 'background-color 0.2s'
                    }}>
                        <Link to={`/user/${user.id}`} 
                            state={{ user }}
                            style={{
                                textDecoration: 'none',
                                color: '#2196f3',
                                display: 'block'
                            }}>
                            {user.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Lists;