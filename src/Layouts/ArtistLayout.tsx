import { Link, NavLink, Outlet } from "react-router";

export default function ArtistLayout() {
  return (
    <header className="flex flex-col">
      <nav className="mx-auto flex max-w-4x1 items-center gap-2 px-4 py-3">
        <Link
          to="/artist "
          className="mr-4 text-xl font-bold text-blue-600
        "
        >
          Вінсент ван Гог
        </Link>
        <NavLink to="/artist" className="nav-link-extra" end>
          Про художника
        </NavLink>
        <NavLink to="/artist/pictures" className="nav-link-extra" end>
          Найвідоміші картини
        </NavLink>
        <NavLink to="/artist/allpicture" className="nav-link-extra" end>
          Всі картини
        </NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </header>
  );
}
