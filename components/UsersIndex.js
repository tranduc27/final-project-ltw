"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function UsersIndex() {
  const [users, setUsers] = useState([]);
  useEffect(() => { fetch("/user/list", { cache: "no-store" }).then((response) => response.ok ? response.json() : []).then(setUsers); }, []);
  return <section className="profile-view"><p className="eyebrow">USER LIST</p><h1>People in Photo App</h1><div className="users-index">{users.map((user) => <Link key={user._id} href={`/users/${user._id}`}><span>{user.first_name[0]}{user.last_name[0]}</span><b>{user.first_name} {user.last_name}</b><small>View details →</small></Link>)}</div></section>;
}
