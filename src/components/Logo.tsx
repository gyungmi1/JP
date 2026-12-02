import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link className="brand" to="/" aria-label="조앤박 블루베리 홈">
      <img src={`${import.meta.env.BASE_URL}assets/logo.png`} alt="조앤박 Blueberry Sun Seekers" />
    </Link>
  );
}
