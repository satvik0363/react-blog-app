import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function CommentForm({ postId, onAdd }) {
    const { user } = useAuth();
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        if (!comment.trim()) {
            setError('Please write a comment.');
            return;
        }

        setError('');
        setSubmitting(true);

        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ postId, name: user.username, body: comment.trim() }),
        })
            .then((response) => {
                if (!response.ok) throw new Error('Request failed');
                return response.json();
            })
            .then((data) => {
                onAdd({ ...data, id: Date.now() });
                setComment('');
            })
            .catch((err) => {
                console.error('Error:', err);
                setError('Error posting the comment.');
            })
            .finally(() => setSubmitting(false));
    }

    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <h3>Leave a Comment</h3>
            <p className="post-meta commenting-as">
                Commenting as <strong>{user.username}</strong>
            </p>
            {error && <p className="error-msg">{error}</p>}
            <label htmlFor="comment-text">Comment</label>
            <textarea
                id="comment-text"
                className="comment-textarea"
                rows="4"
                placeholder="Write your comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />
            <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? 'Posting' : 'Submit'}
            </button>
        </form>
    );
}
