import Link from "next/link";
import { getSessionUser } from "@/lib/session";
import {logout} from "@/app/actions";

export const Header = async () => {
    const user = await getSessionUser();
    return (
        <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
            <Link href="/" className="font-bold">Job Fair Platform</Link>
            <nav className="flex items-center gap-4">
        {user ? (
          <>
            <span>{user.name}</span>
            <form action={logout}>
              <button className="underline">Log out</button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
            <Link href="/events">Events</Link>
          </>
        )}
      </nav>
    </header>
    )
}