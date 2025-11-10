import React from 'react';

const context = {
    setTabs: () => {},
    countTabs: () => {},
    setGamesCount: () => {},
    gamesCount: 0
};


export const TabContext = React.createContext(context);