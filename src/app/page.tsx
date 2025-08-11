import Image from "next/image";
import styles from "./page.module.css";
import NavBar from "@/components/NavBar";
import LoginCard from "@/components/LoginCard.tsx";

export default function Home() {
  return (
    <div className={styles.page}>
     <NavBar/>
     <LoginCard/>
    </div>
  );
}
