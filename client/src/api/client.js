const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/guruadnya4wellbeing@gmail.com';

async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  return payload;
}

async function submitFormSubmit(subject, fields) {
  const res = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      ...fields,
    }),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.success === false || payload.success === 'false') {
    throw new Error(
      payload.message || `Email dispatch failed (${res.status})`
    );
  }
  return payload;
}

/**
 * Dispatches every form to FormSubmit.co (guruadnya4wellbeing@gmail.com)
 * and also records to the MERN backend when available.
 */
async function submitFormWithEmail({ apiPath, subject, data, emailFields }) {
  const [emailOutcome, apiOutcome] = await Promise.allSettled([
    submitFormSubmit(subject, emailFields),
    request(apiPath, { method: 'POST', body: JSON.stringify(data) }),
  ]);

  if (emailOutcome.status === 'rejected' && apiOutcome.status === 'rejected') {
    throw new Error(
      emailOutcome.reason?.message ||
        apiOutcome.reason?.message ||
        'Unable to submit form right now. Please try WhatsApp or phone.'
    );
  }

  return {
    data:
      apiOutcome.status === 'fulfilled'
        ? apiOutcome.value?.data
        : { _id: `FS_${Date.now()}` },
    emailed: emailOutcome.status === 'fulfilled',
    emailMessage:
      emailOutcome.status === 'fulfilled'
        ? emailOutcome.value?.message
        : emailOutcome.reason?.message,
  };
}

export const api = {
  getTrust: () => request('/api/trust'),
  getStories: (category = 'All') =>
    request(
      `/api/stories${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`
    ),
  submitVolunteer: (data) =>
    submitFormWithEmail({
      apiPath: '/api/volunteers',
      subject: `Volunteer Application — ${data.name}`,
      data,
      emailFields: {
        Form: 'Volunteer Application',
        'Full Name': data.name,
        'Telephone / WhatsApp': data.phone,
        'Neighbourhood / Area': data.area,
        'Area of Service': data.helpType,
        'Availability & Notes': data.note || 'None',
      },
    }),
  submitReport: (data) =>
    submitFormWithEmail({
      apiPath: '/api/reports',
      subject: `URGENT Animal Rescue Report (${data.animal}) — ${data.location}`,
      data,
      emailFields: {
        Form: 'Animal Rescue Report',
        Animal: data.animal,
        'Exact Location & Landmark': data.location,
        'Nature of Injury / Distress': data.problem,
        'Reporter Name': data.reporterName,
        'Reporter Telephone': data.reporterPhone,
      },
    }),
  submitAdoption: (data) =>
    submitFormWithEmail({
      apiPath: '/api/adoptions',
      subject: `Adoption Enquiry — ${data.name}`,
      data,
      emailFields: {
        Form: 'Adoption Enquiry',
        'Applicant Name': data.name,
        Telephone: data.phone,
        'Residence Type': data.homeType,
        'Household & Existing Animals': data.about,
      },
    }),
  submitContact: (data) =>
    submitFormWithEmail({
      apiPath: '/api/contact',
      subject: `Website Contact / CSR Enquiry — ${data.name}`,
      data,
      emailFields: {
        Form: 'Contact / CSR Enquiry',
        Name: data.name,
        'Phone or Email': data.contact,
        Message: data.message,
      },
    }),
  submitDonationPledge: (data) =>
    submitFormWithEmail({
      apiPath: '/api/donations',
      subject: `Donation / Meal Sponsorship Notice — ${data.donorName}`,
      data,
      emailFields: {
        Form: 'Donation / Sponsorship Notice',
        'Donor / Organisation': data.donorName,
        Contact: data.contact,
        Designation: data.tier,
        'Amount (INR)': data.amount || 'Not specified',
        'Reference / Dedication': data.referenceNote || 'None',
      },
    }),
};
