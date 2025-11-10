import React, { useState, useEffect, useRef } from "react";
import {
	Row,
	Container,
	Nav,
	NavItem,
	NavLink,
	TabContent,
	TabPane,
} from "reactstrap";
import { Tickets } from "./components/Tickets";
import { Perfil } from "./components/Perfil";
import styles from "./styles.module.scss";
import { useGetPerfil } from "../../hooks/useGetPerfil";
import { Member } from "./components/Member";

import {
	socketAddListener,
	socketRemoveListener,
	initSocket,
} from "../../socket/socket";
import { toast } from "react-toastify";

const UserPage = () => {
	const [activePage, setActivePage] = useState("1");
	const { isError, isLoading, user } = useGetPerfil("users");

	const listenerConfiguredRef = useRef(false);

	const newNotification = (data) => {
		if (data.key === "Game") {
			toast.warn(data.message, {
				position: "top-right",
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
				theme: "dark",
			});
		} else {
			toast.info(data.message, {
				position: "top-right",
				autoClose: 5000,
				hideProgressBar: false,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
				theme: "dark",
			});
		}
	};
	useEffect(() => {
    initSocket();

    const handleNotification = (data) => {
        console.log("Received admin_notifications:", data);
        newNotification(data);
    };

    if (!listenerConfiguredRef.current) {
        console.log("Configurando ouvinte pela primeira vez");
        socketAddListener("admin_notifications", handleNotification);
        listenerConfiguredRef.current = true;
    } else {
        console.log("Ouvinte já configurado. Ignorando...");
    }

    return () => {
        socketRemoveListener("admin_notifications", handleNotification);
    };
}, []);

	const navItems = [
		{
			id: "1",
			title: "Perfil",
		},
		{
			id: "2",
			title: "Tickets",
		},
		{
			id: "3",
			title: "Member",
		},
	];
	const items = [
		{
			id: "1",
			children: <Perfil user={user.data} />,
		},
		{
			id: "2",
			children: <Tickets />,
		},
		{
			id: "3",
			children: <Member user={user.data} />,
		},
	];
	return (
		<Container className={styles.container}>
			<h1>User {user.data.name}</h1>
			<Row className={styles.row}>
				<Nav tabs>
					{navItems.map((item) => {
						return (
							<NavItem>
								<NavLink
									className={item.id === activePage}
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
					{items.map((item) => {
						return <TabPane tabId={item.id}>{item.children}</TabPane>;
					})}
				</TabContent>
			</Row>
		</Container>
	);
};

export default UserPage;
