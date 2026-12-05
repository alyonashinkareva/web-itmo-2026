import React from 'react';

export default function User({users}) {
    return (
        <div className="datatable">
            <div className="caption">Users</div>
            <table>
                <thead><tr><th>Id</th><th>Login</th><th>Name</th></tr></thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.login}</td>
                            <td>{user.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
