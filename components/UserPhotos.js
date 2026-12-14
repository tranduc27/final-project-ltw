"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function UserPhotos({ userId }) {
  const [user, setUser] = useState(); const [photos, setPhotos] = useState([]); const [error, setError] = useState("");
  useEffect(() => { Promise.all([fetch(`/user/${userId}`, { cache: "no-store" }), fetch(`/photosOfUser/${userId}`, { cache: "no-store" })]).then(async ([userResponse, photosResponse]) => { if (!userResponse.ok || !photosResponse.ok) return setError("This user could not be found."); setUser(await userResponse.json()); setPhotos(await photosResponse.json()); }); }, [userId]);
  if (error) return <section className="loading-view">{error}</section>;
  if (!user) return <section className="loading-view">Loading photos…</section>;
  return <section className="profile-view"><p className="eyebrow">PHOTO COLLECTION</p><div className="section-heading"><div><h1>Photos of {user.first_name} {user.last_name}</h1></div><Link className="back-link" href={`/users/${user._id}`}>View user details →</Link></div>{photos.length ? <div className="photos-list">{photos.map((photo) => <article className="full-photo" key={photo._id}><Link href={`/photo/${photo._id}`}><img src={photo.file_name} alt={photo.caption || "Photo"} /></Link><div className="full-photo-body"><h2>{photo.caption || "Untitled moment"}</h2><small>{new Date(photo.date_time).toLocaleString()}</small><div className="inline-comments">{photo.comments.length ? photo.comments.map((comment) => <p key={comment._id}><Link href={`/users/${comment.user._id}`}>{comment.user.first_name} {comment.user.last_name}</Link><span>{new Date(comment.date_time).toLocaleString()}</span>{comment.comment}</p>) : <p className="muted">No comments yet.</p>}</div></div></article>)}</div> : <div className="empty-state">No photos yet.</div>}</section>;
}
