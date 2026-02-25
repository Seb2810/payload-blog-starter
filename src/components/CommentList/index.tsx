"use client";

import React, { useEffect, useState } from "react";

type Comment = {
  id: string;
  text: string;
  author?: {
    email?: string;
  };
};

export function CommentsList({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    async function fetchComments() {
      const res = await fetch(`/api/comments?where[postId][equals]=${postId}`);
      const data = await res.json();
      setComments(data.docs);
    }
    fetchComments();
  }, [postId]);

  return (
    <div className="mt-6">
      {comments.length === 0 ? (
        <p className="text-gray-500">Aucun commentaire pour l’instant.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
            >
              <p className="text-gray-800 dark:text-gray-200">{comment.text}</p>
              {comment.author?.email && (
                <span className="text-sm text-gray-500">
                  par {comment.author.email}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
