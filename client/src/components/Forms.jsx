import React, { useState } from 'react';
import { api } from '../api/client.js';
import { FormResult } from './FormResult.jsx';

export const VOLUNTEER_ROLES = [
  'Washing and grooming',
  'Physiotherapy for special-needs dogs',
  'Time with old and blind dogs',
  'Feeding drives',
  'Rescue and transport',
  'Events, photography or social media',
];

function validatePhone(val) {
  const digits = val.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function VolunteerForm({ idPrefix = 'vol' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: '',
    helpType: VOLUNTEER_ROLES[0],
    note: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function validate() {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!validatePhone(form.phone)) errs.phone = 'Please enter a valid telephone number.';
    if (form.area.trim().length < 2) errs.area = 'Please enter your neighbourhood or area.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitVolunteer(form);
      const summary = [
        'VOLUNTEER APPLICATION — GURU AADNYA CHARITABLE TRUST',
        `Name: ${form.name}`,
        `Telephone: ${form.phone}`,
        `Neighbourhood / Area: ${form.area}`,
        `Preferred Service: ${form.helpType}`,
        form.note ? `Additional Notes: ${form.note}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({
        name: '',
        phone: '',
        area: '',
        helpType: VOLUNTEER_ROLES[0],
        note: '',
      });
      setFieldErrors({});
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-panel">
      <form className="heritage-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={`${idPrefix}-name`}>Full Name *</label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              required
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {fieldErrors.name && <p className="field-error">{fieldErrors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-phone`}>Telephone / WhatsApp *</label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              required
              placeholder="e.g. +91 98XXXXXXXX"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {fieldErrors.phone && <p className="field-error">{fieldErrors.phone}</p>}
          </div>
        </div>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={`${idPrefix}-area`}>Neighbourhood / Area *</label>
            <input
              id={`${idPrefix}-area`}
              type="text"
              required
              placeholder="Your locality or area"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
            />
            {fieldErrors.area && <p className="field-error">{fieldErrors.area}</p>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-help`}>Area of Service *</label>
            <select
              id={`${idPrefix}-help`}
              value={form.helpType}
              onChange={(e) => setForm({ ...form, helpType: e.target.value })}
            >
              {VOLUNTEER_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-note`}>Availability &amp; Prior Experience</label>
          <textarea
            id={`${idPrefix}-note`}
            rows={3}
            placeholder="Share your preferred days, timings, or past experience with animals"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        </div>
        <div>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Submitting Application…' : 'Submit Volunteer Application'}
          </button>
        </div>
      </form>
      <FormResult result={result} error={error} />
    </div>
  );
}

export function RescueReportForm({ idPrefix = 'rep' }) {
  const [form, setForm] = useState({
    animal: 'Dog',
    problem: '',
    location: '',
    reporterName: '',
    reporterPhone: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function validate() {
    const errs = {};
    if (form.problem.trim().length < 5) errs.problem = 'Please describe the injury or distress.';
    if (form.location.trim().length < 4) errs.location = 'Please provide exact location and landmark.';
    if (form.reporterName.trim().length < 2) errs.reporterName = 'Please enter your name.';
    if (!validatePhone(form.reporterPhone)) errs.reporterPhone = 'Please enter a valid contact number.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitReport(form);
      const summary = [
        'URGENT ANIMAL RESCUE DISPATCH — GURU AADNYA CHARITABLE TRUST',
        `Animal: ${form.animal}`,
        `Condition / Incident: ${form.problem}`,
        `Exact Location & Landmark: ${form.location}`,
        `Reporter: ${form.reporterName}`,
        `Telephone: ${form.reporterPhone}`,
      ].join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({
        animal: 'Dog',
        problem: '',
        location: '',
        reporterName: '',
        reporterPhone: '',
      });
      setFieldErrors({});
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-panel">
      <form className="heritage-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={`${idPrefix}-animal`}>Animal *</label>
            <select
              id={`${idPrefix}-animal`}
              value={form.animal}
              onChange={(e) => setForm({ ...form, animal: e.target.value })}
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Cow">Cow</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-location`}>Exact Location &amp; Landmark *</label>
            <input
              id={`${idPrefix}-location`}
              type="text"
              required
              placeholder="Street, area, nearest landmark"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            {fieldErrors.location && <p className="field-error">{fieldErrors.location}</p>}
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-problem`}>Nature of Injury or Distress *</label>
          <textarea
            id={`${idPrefix}-problem`}
            rows={3}
            required
            placeholder="Describe visible injuries, bleeding, mobility, or urgency"
            value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
          />
          {fieldErrors.problem && <p className="field-error">{fieldErrors.problem}</p>}
        </div>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={`${idPrefix}-name`}>Your Name *</label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              required
              placeholder="Reporter name"
              value={form.reporterName}
              onChange={(e) => setForm({ ...form, reporterName: e.target.value })}
            />
            {fieldErrors.reporterName && <p className="field-error">{fieldErrors.reporterName}</p>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-phone`}>Your Telephone Number *</label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              required
              placeholder="e.g. +91 98XXXXXXXX"
              value={form.reporterPhone}
              onChange={(e) => setForm({ ...form, reporterPhone: e.target.value })}
            />
            {fieldErrors.reporterPhone && <p className="field-error">{fieldErrors.reporterPhone}</p>}
          </div>
        </div>
        <div>
          <button className="btn btn-accent" type="submit" disabled={submitting}>
            {submitting ? 'Logging Rescue Report…' : 'Log Rescue Report'}
          </button>
        </div>
      </form>
      <FormResult result={result} error={error} />
    </div>
  );
}

export function ContactForm({ idPrefix = 'con' }) {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function validate() {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (form.contact.trim().length < 5) errs.contact = 'Please enter your phone number or email.';
    if (form.message.trim().length < 5) errs.message = 'Please write a short message.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitContact(form);
      const summary = [
        'FORMAL ENQUIRY — GURU AADNYA CHARITABLE TRUST',
        `From: ${form.name}`,
        `Contact: ${form.contact}`,
        `Message: ${form.message}`,
      ].join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({ name: '', contact: '', message: '' });
      setFieldErrors({});
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="form-panel">
      <form className="heritage-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={`${idPrefix}-name`}>Your Name *</label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              required
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {fieldErrors.name && <p className="field-error">{fieldErrors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-contact`}>Telephone or Email *</label>
            <input
              id={`${idPrefix}-contact`}
              type="text"
              required
              placeholder="Phone number or email"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
            />
            {fieldErrors.contact && <p className="field-error">{fieldErrors.contact}</p>}
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${idPrefix}-msg`}>Message *</label>
          <textarea
            id={`${idPrefix}-msg`}
            rows={4}
            required
            placeholder="Share your enquiry, CSR interest, or message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          {fieldErrors.message && <p className="field-error">{fieldErrors.message}</p>}
        </div>
        <div>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Sending Enquiry…' : 'Send Correspondence'}
          </button>
        </div>
      </form>
      <FormResult result={result} error={error} />
    </div>
  );
}
