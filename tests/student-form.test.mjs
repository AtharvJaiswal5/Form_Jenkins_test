import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { normalizeStudentData, validateStudentData } from '../src/app.js';

const repoRoot = new URL('..', import.meta.url);
const indexHtml = readFileSync(new URL('src/index.html', repoRoot), 'utf8');

test('normalizes student data', () => {
  const data = normalizeStudentData({
    fullName: '  Maya Patel  ',
    studentId: '  STU-2001 ',
    email: ' maya@example.com ',
    course: '  Biology ',
    gradeLevel: ' 11 '
  });

  assert.deepEqual(data, {
    fullName: 'Maya Patel',
    studentId: 'STU-2001',
    email: 'maya@example.com',
    course: 'Biology',
    gradeLevel: '11'
  });
});

test('accepts valid student data', () => {
  const result = validateStudentData({
    fullName: 'Maya Patel',
    studentId: 'STU-2001',
    email: 'maya@example.com',
    course: 'Biology',
    gradeLevel: '11'
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('rejects incomplete student data', () => {
  const result = validateStudentData({
    fullName: '',
    studentId: '',
    email: 'bad-email',
    course: '',
    gradeLevel: ''
  });

  assert.equal(result.valid, false);
  assert.equal(result.errors.fullName, 'Full name is required.');
  assert.equal(result.errors.studentId, 'Student ID is required.');
  assert.equal(result.errors.email, 'Enter a valid email address.');
  assert.equal(result.errors.course, 'Course is required.');
  assert.equal(result.errors.gradeLevel, 'Grade level is required.');
});

test('exposes a student form in the HTML entry point', () => {
  assert.match(indexHtml, /data-student-form/);
  assert.match(indexHtml, /name="fullName"/);
  assert.match(indexHtml, /name="studentId"/);
  assert.match(indexHtml, /name="email"/);
  assert.match(indexHtml, /name="course"/);
  assert.match(indexHtml, /name="gradeLevel"/);
});
