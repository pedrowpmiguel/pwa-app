import React, { useMemo, useState } from 'react';
import { UsersContext } from './UsersContext';
import { use } from 'react';
import { set } from 'lodash';

export const UsersProvider = ({ children }) => {
    const [users, setUsers] = useState([]);

    const value = useMemo(
        () => ({ setUsers, countUsers: users.length }),
        [users]
    );

    return (
        <UsersContext.Provider value={value}>
            {children}
        </UsersContext.Provider>
    );  
};