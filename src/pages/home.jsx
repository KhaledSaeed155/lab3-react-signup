import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  return (
    <div className="flex h-screen">
     
      <aside className="w-64 bg-gray-800 text-white p-4 flex flex-col gap-4">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/home/profile" className="hover:text-blue-400">Profile</Link>
  
        </nav>
        <button onClick={handleLogout} className="mt-auto bg-red-500 p-2 rounded">
          Logout
        </button>
      </aside>

      {/* الجزء المتغير - Content */}
      <main className="flex-1 bg-gray-100 p-8">
        <h1 className="text-2xl mb-4">Welcome to Home Page</h1>
        
        {/* هنا هيظهر الـ Profile أو الـ Settings */}
        <div className="bg-white p-6 rounded shadow">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}