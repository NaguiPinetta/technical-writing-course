// Everything course-specific that the app engine needs. The engine files read only this.
// To start a new course from this engine: copy app/, then edit this file.
export default {
	title: 'Technical writing for builders',
	// lines of the pixel title on the home page (letters A–Z, digits and spaces)
	pixel: ['TECHNICAL', 'WRITING'],
	tagline: 'Explain what you built so that people can use it',
	// number of lessons the outline must have (checked by the tests)
	lessons: 121,
	// the section heading that becomes a writing card
	noteHeading: 'Writing note',
	kitName: 'Writing kit',
	kitLede: 'Each module adds one tool to your kit: templates, checklists and plans for your own documents.',
	// folder the learner cloned the course into, for the "run it" box
	repoDir: 'technical-writing-course',
	// our courses that are online; links to the others show as plain text
	coursesOnline: ['system-design-course', 'docker-course', 'api-design-course', 'security-course', 'ai-agents-course', 'git-github-course', 'ai-engineering-course'],
	// localStorage key prefix (keeps two courses on one browser apart)
	storage: 'tw',
	cardTypes: [
		['Watch', 'A short video for the lesson.', 'w'],
		['Read', 'The key points, with the full lesson text one tap away.', 'r'],
		['Try', 'One change to a real document, step by step.', 't'],
		['Check it', 'Edit the text or answer in short lines. The check reads the result.', 'k'],
		['Check', 'The lesson questions, answer hidden until you ask.', 'c'],
		['Write', 'Your notes for the writing record, kept here.', 'n']
	]
};
