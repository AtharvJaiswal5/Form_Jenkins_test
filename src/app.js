const requiredFields = ['fullName', 'studentId', 'email', 'course', 'gradeLevel'];

export function normalizeStudentData(input) {
  return {
    fullName: input.fullName.trim(),
    studentId: input.studentId.trim(),
    email: input.email.trim(),
    course: input.course.trim(),
    gradeLevel: input.gradeLevel.trim()
  };
}

export function validateStudentData(data) {
  const errors = {};

  if (!data.fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!data.studentId) {
    errors.studentId = 'Student ID is required.';
  }

  if (!data.email) {
    errors.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.course) {
    errors.course = 'Course is required.';
  }

  if (!data.gradeLevel) {
    errors.gradeLevel = 'Grade level is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

function getFormData(form) {
  return normalizeStudentData(
    Object.fromEntries(requiredFields.map((field) => [field, form.elements[field]?.value ?? '']))
  );
}

function setStatus(statusNode, message, tone) {
  if (!statusNode) {
    return;
  }

  statusNode.textContent = message;
  statusNode.dataset.tone = tone;
}

function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const statusNode = document.querySelector('[data-form-status]');
  const studentData = getFormData(form);
  const validation = validateStudentData(studentData);

  if (!validation.valid) {
    const firstError = Object.values(validation.errors)[0];
    setStatus(statusNode, firstError, 'error');
    return;
  }

  setStatus(statusNode, `Saved ${studentData.fullName} (${studentData.studentId}).`, 'success');
  form.reset();
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('[data-student-form]');

  if (form) {
    form.addEventListener('submit', handleSubmit);
  }
}
