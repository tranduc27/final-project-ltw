"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function UserDetail({ user }) {
  const [photos, setPhotos] = useState([]); const [error, setError] = useState("");
  useEffect(() => { fetch(`/photosOfUser/${user._id}`, { cache: "no-store" }).then(async (r) => r.ok ? setPhotos(await r.json()) : setError("Could not load photos.")); }, [user._id]);
  return <section className="profile-view"><div className="profile-hero"><div className="profile-avatar">{user.first_name[0]}{user.last_name[0]}</div><div><p className="eyebrow">PHOTOGRAPHER</p><h1>{user.first_name} {user.last_name}</h1><p>{user.occupation || "Photo App member"}{user.location ? ` · ${user.location}` : ""}</p></div></div>{user.description && <p className="bio">“{user.description}”</p>}<div className="section-heading"><div><p className="eyebrow">GALLERY</p><h2>Photos by {user.first_name}</h2></div><Link className="back-link" href={`/photos/${user._id}`}>See all photos & comments →</Link></div>{error ? <p className="notice error">{error}</p> : photos.length ? <div className="photo-grid">{photos.map((photo) => <Link href={`/photo/${photo._id}`} className="photo-card" key={photo._id}><img src={photo.file_name} alt={photo.caption || "Photo"} /><div><b>{photo.caption || "Untitled moment"}</b><small>{new Date(photo.date_time).toLocaleDateString()}</small></div></Link>)}</div> : <div className="empty-state">No photos yet.</div>}</section>;
}
