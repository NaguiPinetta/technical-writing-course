// A link to one of our courses that is not online yet becomes plain text (coursesOnline in course.config.js).
import config from '../../course.config.js';

export const offlineLinks = (html, online = config.coursesOnline) =>
	html.replace(/<a href="https:\/\/naguipinetta\.github\.io\/([a-z-]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (all, repo, text) => {
		if (repo === config.repoDir || online.includes(repo)) return all;
		return /^https?:/.test(text) ? '(not online yet)' : `<span title="This course is not online yet">${text}</span>`;
	});
