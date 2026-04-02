
// import ui1 from "../../page-photos/UI1.png";

import { NavLink } from "react-router-dom";

import Section from "../components/home/Sections";

import styles from "./Home.module.css";

const Home = () => {
	return (
		<div className={styles.parent}>
			<Section
				src="/page-photos/homepage-bot.png "
				alt='main-bot'
				animateImg={true}
				imgStyle={styles.ui1}
				reverse={false}>
				<h2>| BUILT FOR THE FUTURE</h2>
				<h1>
					YOUR OWN PERSONAL <span
					className={styles.highlight}>AI Bestie</span>
				</h1>
				<p>
					Talk, ask, explore, or just vibe — your chatbot is always ready.
					From solving doubts to having random conversations at 2AM,
					it's like having Google, a tutor, and a friend — all in one place.
				</p>
				<NavLink to='/login' className={styles.btn}>
					Get Started For Free
				</NavLink>
			</Section>
		</div>
	);
};

export default Home;