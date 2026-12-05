import React from 'react';

const User = ({users}) => {
    return (
        <div className="users datatable">
            <div className="caption">Users</div>
            <table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Login</th>
                    <th>Name</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) =>
                    <tr key={user.id}>
                        <td className="id">{user.id}</td>
                        <td className="login">{user.login}</td>
                        <td className="name">{user.name}</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
};

export default User;