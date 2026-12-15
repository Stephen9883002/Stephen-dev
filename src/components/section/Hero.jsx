import './style/Hero.css';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/logo.jpeg';

function Hero() {
	return (
		<section className="hero-section">
			<div className="hero-container">
				{/* Left Side: Text Content */}
				<div className="hero-content">
					<div className="hero-badge-row">
						<span className="hero-eyebrow">Software Developer</span>
						<span className="hero-location-pill">
							<span className="status-dot"></span>
							Available for projects
						</span>
					</div>

					<h1 className="hero-title">
						Thoughtful Software, <br />
						<span className="text-accent">made for people.</span>
					</h1>

					<p className="hero-description">
						Specializing in responsive web development with an emphasis on clean
						UI, accessibility, scalability, and maintainable, dependable code.
					</p>

					<div className="hero-actions">
						<Link className="btn btn-primary btn-hero-main" to="/projects">
							<span className="material-icons-sharp">grid_view</span>
							<span>View My Work</span>
						</Link>

						<Link className="btn btn-outline" to="/contact">
							<span className="material-icons-sharp">mail_outline</span>
							<span>Get in touch</span>
						</Link>

						<Link className="btn btn-outline btn-mobile-only" to="/hire">
							<span className="material-icons-sharp">handshake</span>
							<span>Hire Me</span>
						</Link>
					</div>
				</div>

				{/* Right Side: Portrait & Graphics */}
				<div className="hero-visual">
					<div className="visual-backdrop" aria-hidden="true"></div>
					<div className="visual-frame">
						<img
							src={heroImage}
							alt="Stephen"
							className="portrait-img"
							fetchPriority="high"
							decoding="async"
						/>
					</div>
					<div className="floating-tag">
						<span className="status-dot"></span>
						<span>Hi, I'm Stephen.</span>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Hero;
