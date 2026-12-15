import { useState } from 'react';
import Projects from '../components/section/Projects.jsx';
import { projects } from '../data/projects.js';
import '../components/section/style/AboutPage.css';
import '../components/section/style/Projects.css';

function ProjectsPage() {
	const [filter, setFilter] = useState('all');

	const filteredProjects = projects.filter((project) => {
		if (filter === 'live') return !project.inDevelopment;
		if (filter === 'dev') return project.inDevelopment;
		return true;
	});

	const liveCount = projects.filter((p) => !p.inDevelopment).length;
	const devCount = projects.filter((p) => p.inDevelopment).length;

	return (
		<div className="about-page-wrapper">
			<header className="about-page-header">
				<span className="eyebrow">My Work</span>
				<h1 className="page-title">Featured projects.</h1>
				<p className="page-lede">
					A selection of things I've designed and built, from responsive
					frontend interfaces to full-stack web applications.
				</p>
			</header>

			<section className="projects-page-section" aria-label="Project showcase">
				{/* Filter Bar */}
				<div
					className="projects-filter-bar"
					role="tablist"
					aria-label="Filter projects by status"
				>
					<button
						type="button"
						role="tab"
						aria-selected={filter === 'all'}
						className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
						onClick={() => setFilter('all')}
					>
						All Projects ({projects.length})
					</button>

					<button
						type="button"
						role="tab"
						aria-selected={filter === 'live'}
						className={`filter-pill ${filter === 'live' ? 'active' : ''}`}
						onClick={() => setFilter('live')}
					>
						<span className="dot-green"></span>
						Live Apps ({liveCount})
					</button>

					<button
						type="button"
						role="tab"
						aria-selected={filter === 'dev'}
						className={`filter-pill ${filter === 'dev' ? 'active' : ''}`}
						onClick={() => setFilter('dev')}
					>
						<span className="dot-amber"></span>
						In Progress ({devCount})
					</button>
				</div>

				<Projects projects={filteredProjects} />
			</section>
		</div>
	);
}

export default ProjectsPage;
