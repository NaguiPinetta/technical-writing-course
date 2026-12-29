import { test } from 'node:test';
import assert from 'node:assert/strict';
import { offlineLinks } from '../src/lib/offline-links.js';

const a = (repo, text) => `<a href="https://naguipinetta.github.io/${repo}/learn/x">${text}</a>`;

test('links to courses that are online stay, the others become text', () => {
	assert.equal(offlineLinks(a('docker-course', 'Docker 1.1'), ['docker-course']), a('docker-course', 'Docker 1.1'));
	assert.equal(offlineLinks(a('aws-course', '<strong>AWS</strong> 1.4'), []), '<span title="This course is not online yet"><strong>AWS</strong> 1.4</span>');
	assert.equal(offlineLinks(a('aws-course', 'https://naguipinetta.github.io/aws-course/learn/x'), []), '(not online yet)');
});

test('this course and other sites are left alone', () => {
	const other = '<a href="https://owasp.org/x">OWASP</a>';
	assert.equal(offlineLinks(other, []), other);
	assert.equal(offlineLinks(a('technical-writing-course', 'here'), []), a('technical-writing-course', 'here'));
});
