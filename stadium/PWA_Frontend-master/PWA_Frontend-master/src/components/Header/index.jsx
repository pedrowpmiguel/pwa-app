import { Navbar, NavbarBrand } from "reactstrap";
import styles from "./styles.module.scss";
import { UsersContext } from "../context/UsersProvide";
import logo from "../../logo.svg"
import React, { useContext } from "react";


const Header = () => {
  const { countUsers } = useContext(UsersContext);
  return (
    <div className={styles.header}>
      <div className={styles.logo}>
        <img className={styles.img} src="logo" alt="logo" />
        <h1>PWA</h1>
      </div>
      {countUsers !== 0 &&  (
        <div className={styles.counts}>Users: {countUsers}</div>
        )}
     
    <Navbar container={false} className={styles.navBar}>
      <NavbarBrand href="/">Login</NavbarBrand>
      <NavbarBrand href="/">Register</NavbarBrand>
    </Navbar>
     </div>
  );
};


export default Header;
