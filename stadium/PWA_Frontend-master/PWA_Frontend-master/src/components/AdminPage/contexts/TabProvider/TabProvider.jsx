import React, { useMemo, useState } from 'react';
import { TabContext } from './TabContext';
import { use } from 'react';
import { set } from 'lodash';

export const TabProvider = ({ children }) => {
    const [tabs, setTabs] = useState([]);
    const [gamesCount, setGamesCount] = useState(0);

    const value = useMemo(
        () => ({ setTabs, countTabs: tabs.length, gamesCount, setGamesCount }),
        [tabs, gamesCount]
    );

    return (
        <TabContext.Provider value={value}>
            {children}
        </TabContext.Provider>
    );  
};