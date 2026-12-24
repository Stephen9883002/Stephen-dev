import fashionAppImg from '../assets/Ank-fashion.png';
import kwickCvApp from '../assets/Kwik-cv.png';
import carDealership from '../assets/car-dealers.png';

export const projects = [
	{
		id: 1,
		title: 'Ankara Fashion E-commerce Platform',
		description:
			'A full-stack fashion e-commerce platform engineered for fast browsing, cart persistence, and a responsive checkout flow.',
		tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
		link: 'https://kwik-fashiondev.vercel.app',
		image: fashionAppImg,
		inDevelopment: false,
	},
	{
		id: 2,
		title: 'KwikCV Resume Builder',
		description:
			'An ATS-friendly resume builder that generates clean, recruiter-ready CVs in 60 seconds with real-time preview, multiple templates, and one-click export.',
		tech: ['React', 'Node.js', 'JavaScript'],
		link: '#',
		image: kwickCvApp,
		inDevelopment: true,
	},
	{
		id: 3,
		title: 'Car Dealership Platform',
		description:
			'An interactive vehicle marketplace with multi-criteria inventory filtering, test-drive scheduling, and an administrative management dashboard.',
		tech: ['HTML', 'CSS', 'JavaScript'],
		link: '#',
		image: carDealership,
		inDevelopment: true,
	},
];
