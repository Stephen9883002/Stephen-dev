import { useEffect, useState } from 'react';
import './style/Projects.css';

function ProjectCard({ project }) {
	const [isLightboxOpen, setIsLightboxOpen] = useState(false);
	const [showDevNotice, setShowDevNotice] = useState(false);

	// Close lightbox on Escape key
	useEffect(() => {
		if (!isLightboxOpen) return;
		const onKeyDown = (e) => {
			if (e.key === 'Escape') setIsLightboxOpen(false);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [isLightboxOpen]);

	const handleLinkClick = (e) => {
		if (project.inDevelopment) {
			e.preventDefault();
			setShowDevNotice(true);
			setTimeout(() => setShowDevNotice(false), 3200);
		}
	};

	const openLightbox = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setIsLightboxOpen(true);
	};

	return (
		<>
			<article className="project-card">
				{/* Browser-Framed Thumbnail */}
				<div className="project-media">
					<div className="browser-chrome" aria-hidden="true">
						<div className="browser-dots">
							<span></span>
							<span></span>
							<span></span>
						</div>
						<span className="browser-status-pill">
							{project.inDevelopment ? (
								<>
									<span className="dot-amber"></span>
									In Progress
								</>
							) : (
								<>
									<span className="dot-green"></span>
									Live App
								</>
							)}
						</span>
					</div>

					<div className="project-image-wrapper">
						{project.image && (
							<button
								type="button"
								className="expand-image-btn"
								onClick={openLightbox}
								aria-label={`Preview ${project.title} screenshot`}
								title="Expand preview"
							>
								<span className="material-icons-sharp">open_in_full</span>
							</button>
						)}

						{project.image ? (
							<img
								src={project.image}
								alt={`${project.title} interface preview`}
								className="project-img"
								loading="lazy"
							/>
						) : (
							<div className="project-placeholder">
								<span className="material-icons-sharp">web</span>
								<span className="placeholder-text">Preview Coming Soon</span>
							</div>
						)}
					</div>
				</div>

				{/* Card Details */}
				<div className="project-content">
					<div className="project-header">
						<h3 className="project-title">{project.title}</h3>
					</div>

					<p className="project-description">{project.description}</p>

					{project.tech && project.tech.length > 0 && (
						<div className="project-tech-stack" aria-label="Technologies used">
							{project.tech.map((techItem, index) => (
								<span key={index} className="tech-pill">
									{techItem}
								</span>
							))}
						</div>
					)}

					<div className="project-card-footer">
						<a
							href={project.inDevelopment ? '#in-development' : project.link}
							className={`project-link ${project.inDevelopment ? 'is-dev' : ''}`}
							onClick={handleLinkClick}
							target={project.inDevelopment ? '_self' : '_blank'}
							rel="noreferrer"
						>
							<span>
								{project.inDevelopment ? 'Preview Status' : 'Live Project'}
							</span>
							<span className="material-icons-sharp">
								{project.inDevelopment ? 'schedule' : 'north_east'}
							</span>
						</a>

						{project.inDevelopment && (
							<span className="dev-badge-inline">
								<span className="status-dot-amber"></span>
								In Development
							</span>
						)}
					</div>

					{/* Non-intrusive inline feedback instead of browser alert() */}
					{showDevNotice && (
						<div className="dev-toast" role="status">
							Still in active build — live deployment coming soon.
						</div>
					)}
				</div>
			</article>

			{/* Lightbox Modal */}
			{isLightboxOpen && project.image && (
				<div
					className="lightbox-overlay"
					onClick={() => setIsLightboxOpen(false)}
					role="dialog"
					aria-modal="true"
					aria-label={`${project.title} full preview`}
				>
					<button
						type="button"
						className="lightbox-close"
						onClick={() => setIsLightboxOpen(false)}
						aria-label="Close preview"
					>
						<span className="material-icons-sharp">close</span>
					</button>
					<img
						src={project.image}
						alt={project.title}
						className="lightbox-img"
						onClick={(e) => e.stopPropagation()}
					/>
				</div>
			)}
		</>
	);
}

export default ProjectCard;
