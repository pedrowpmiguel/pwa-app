import React, { useState } from "react";
import styles from "./styles.module.scss";
import {
  Row,
  Container,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from "reactstrap";
import Games from "./components/Games/index.jsx";
import Stadium from "./components/Stadium/index.jsx";
import Users from "./components/Users/index.jsx";
import Tickets from "./components/Tickets/index.jsx";
import TabContext from "./contexts/index.jsx";
import { useContext } from "react";

const AdminPage = () => {
  const [activePage, setActivePage] = useState("1");
  const { countGames } = useContext(TabContext);

const navItems = [
  {
    id: "1",
    title: "Users",
  },
  {
    id: "2",
    title: "Stadium",
  },
  {
    id: "3",
    title: "Games",
    count: countGames,
  },
  {
    id: "4",
    title: "Tickets",
  },
];

const items = [
  {
    id: "1",
    children: <Users />,
  },
  {
    id: "2",
    children: <Stadium/>,
  },
  {
    id: "3",
    children: <Games/>,
  },
  {
    id: "4",
    children: <Tickets/>,
  },
];



  return (
    <Container className={styles.container}>
      <h1>Admin</h1>
      <Row className={styles.row}>
        <Nav tabs>
            {navItems.map((item) => {
              return (
                <NavItem key={item.id}>
                  <NavLink
                    className={item.id === activePage ? "active" : ""}
                            onClick={() => setActivePage(item.id)}
                          >
                            {item.title}{" "}
                            {item.count && (
                              <span className={styles.count}>{item.count}</span>
                            )}
                  </NavLink>
                </NavItem>
              );
            })}
        </Nav>
            <TabContent activeTab={activePage}>
              {items.map((item) => (
                <TabPane tabId={item.id} key={item.id}>
                  {item.children}
                </TabPane>
              ))}
            </TabContent>
      </Row>
    </Container>
  );
};

export default AdminPage;
