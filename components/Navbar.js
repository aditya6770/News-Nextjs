import Link from "next/link";
const categories = [ "Business", "Sports", "Technology"];
export default function Navbar() {
  return (
    <nav className="bg-red-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <img src="/logo.jpeg" alt="Aditya News" className="h-8 w-8"/>
        <h1 className="text-xl font-bold">Aditya News</h1>
      </div>
      <div className="space-x-4">
        {categories.map((cat) => (
          <Link key={cat} href={`/?category=${cat.toLowerCase()}`} className="hover:text-gray-200">{cat}</Link>
        ))}
      </div>
    </nav>
  );
}