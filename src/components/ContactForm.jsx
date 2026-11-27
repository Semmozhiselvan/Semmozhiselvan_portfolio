import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(fieldName, value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return `Please enter your ${fieldName}.`;
  }
  if (fieldName === 'email' && !EMAIL_PATTERN.test(trimmed)) {
    return 'Please enter a valid email address (for example, name@example.com).';
  }
  if (fieldName === 'message' && trimmed.length < 10) {
    return 'Please include at least 10 characters in your message.';
  }
  return '';
}

export function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear existing error during active typing once resolved
    if (errors[name]) {
      const nextErr = validateField(name, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value && !touched[name]) return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => {
      if (!fieldError) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: fieldError };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    };

    const activeErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, err]) => Boolean(err))
    );

    if (Object.keys(activeErrors).length > 0) {
      setErrors(activeErrors);
      setTouched({ name: true, email: true, subject: true, message: true });

      const refs = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };
      const firstInvalidKey = ['name', 'email', 'subject', 'message'].find(
        (key) => activeErrors[key]
      );
      if (firstInvalidKey && refs[firstInvalidKey]?.current) {
        refs[firstInvalidKey].current.focus();
      }
      setStatusMessage('Please review the highlighted fields before continuing.');
      return;
    }

    const mailSubject = encodeURIComponent(values.subject.trim());
    const mailBody = encodeURIComponent(
      `Hi Semmozhiselvan,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    setStatusMessage(
      `Your email app should open with a pre-filled draft to ${PROFILE.email}. Because this portfolio runs purely on the frontend, you can also email me directly anytime.`
    );
  };

  return (
    <form
      className="contact-form-card"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
    >
      <h3 id="contact-form-heading" style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>
        Send a Message
      </h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
        Fill out the form below to compose a pre-filled email in your default mail client.
      </p>

      <div className="form-field">
        <label htmlFor="contact-name" className="form-label">
          Name <span className="form-label__req" aria-hidden="true">*</span>
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          className="form-control"
          autoComplete="name"
          enterKeyHint="next"
          required
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
        />
        {errors.name && (
          <span id="contact-name-error" className="form-error">
            {errors.name}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="contact-email" className="form-label">
          Email <span className="form-label__req" aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          className="form-control"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          required
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errors.email && (
          <span id="contact-email-error" className="form-error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="contact-subject" className="form-label">
          Subject <span className="form-label__req" aria-hidden="true">*</span>
        </label>
        <input
          ref={subjectRef}
          id="contact-subject"
          name="subject"
          type="text"
          className="form-control"
          enterKeyHint="next"
          required
          value={values.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.subject ? 'true' : undefined}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
        />
        {errors.subject && (
          <span id="contact-subject-error" className="form-error">
            {errors.subject}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="contact-message" className="form-label">
          Message <span className="form-label__req" aria-hidden="true">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          className="form-control"
          required
          minLength={10}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <span id="contact-message-error" className="form-error">
            {errors.message}
          </span>
        )}
      </div>

      <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
        <Send size={16} aria-hidden="true" />
        <span>Compose Email</span>
      </button>

      {statusMessage && (
        <div className="form-status" role="status" aria-live="polite">
          {statusMessage}
        </div>
      )}
    </form>
  );
}
