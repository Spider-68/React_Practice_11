import { Link, NavLink, Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-4x1 items-center gap-2 px-4 py-3">
          <Link
            to="/"
            className="mr-4 text-xl font-bold text-blue-600
        "
          >
            Hub
          </Link>
          <NavLink to="/" className="nav-link" end>
            HUB
          </NavLink>
          <NavLink to="/artist" className="nav-link" end>
            Художник🎨
          </NavLink>
          <NavLink to="/wonder" className="nav-link" end>
            Чудеса Світу
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="py-4 text-center text-sm text-slate-400">
        <p>Маршрутизація в React</p>
        <p>HelloWorld("print")</p>
      </footer>
    </div>
  );
}
