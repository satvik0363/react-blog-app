import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
    const { user, isAuthenticated } = useAuth();

    return (
        <section className="hero">
            <div className="hero-content">
                <p className="hero-eyebrow">Stories · Ideas · Conversations</p>
                <h2 className="hero-title">
                    {isAuthenticated ? `Welcome back, ${user.username}!` : 'Welcome to My Blog'}
                </h2>
                <p className="hero-text">
                    A small blog posting website where you can 
                        get some quick reads, find a post you like, 
                        learn about it's authors, and share your own 
                        thoughts in the comments!
                </p>

                <div className="btn-group">
                    {isAuthenticated ? (
                        <>
                            <Link to="/posts" className="btn btn-primary">Explore Blog</Link>
                            <Link to="/contact" className="btn btn-ghost">Contact Me</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-primary">Login</Link>
                            <Link to="/posts" className="btn btn-ghost">Explore Blog</Link>
                        </>
                    )}
                </div>

                {!isAuthenticated && (
                    <p className="hero-note">Log in to browse every post and join the discussion</p>
                )}
            </div>
        </section>
    );
}
