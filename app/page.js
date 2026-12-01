import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <ul>
        <li>Lucas</li>
        <li>Talita</li>
        <li><Link href="/bruno">Bruno</Link></li>
        <li>Yoshi</li>
        <li>Cookie</li>
      </ul>
    </main>
  );
}
