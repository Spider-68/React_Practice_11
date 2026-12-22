import { Link, NavLink, Outlet } from "react-router";

export default function WondersOfTheWorldLayout() {
  return (
    <header className="flex flex-col">
      <nav className="mx-auto flex max-w-4x1 items-center gap-2 px-4 py-3">
        <Link to="/wonder" className="mr-4 text-xl font-bold text-blue-600">
          Сім чудес світу
        </Link>
        <NavLink to="/wonder" className="nav-link-extra" end>
          Піраміда Хеопса
        </NavLink>
        <NavLink to="/wonder/GardensSemiramis" className="nav-link-extra" end>
          Висячі сади Семіраміди
        </NavLink>
        <NavLink to="/wonder/Zeus" className="nav-link-extra" end>
          Статуя Зевса в Олімпії
        </NavLink>
        <NavLink to="/wonder/TempleArtemis" className="nav-link-extra" end>
          Храм Артеміди в Ефесі
        </NavLink>
        <NavLink to="/wonder/Mausoleum" className="nav-link-extra" end>
          Мавзолей у Галікарнасі
        </NavLink>
        <NavLink to="/wonder/ColossusRhodes" className="nav-link-extra" end>
          Колос Родонський
        </NavLink>
        <NavLink
          to="/wonder/LighthouseAlexandria"
          className="nav-link-extra"
          end
        >
          Александрійський маяк
        </NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </header>
  );
}
