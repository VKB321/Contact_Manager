import React, { useState, useEffect } from 'react';
import './editContact.css';

export default function EditContact({ contact, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    designation: '',
    company: '',
    industry: '',
    email: '',
    phoneNumber: '',
    country: ''
  });

  useEffect(() => {
    if (contact) setForm({
      name: contact.name || '',
      designation: contact.designation || '',
      company: contact.company || '',
      industry: contact.industry || '',
      email: contact.email || '',
      phoneNumber: contact.phoneNumber || '',
      country: contact.country || ''
    });
  }, [contact]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  if (!contact) return null;

  return (
    <div className="edit-backdrop">
      <div className="edit-modal">
        <h3>Edit Contact</h3>
        <form onSubmit={submit} className="edit-form">
          <label>Name<input name="name" value={form.name} onChange={onChange} required/></label>
          <label>Designation<input name="designation" value={form.designation} onChange={onChange} required/></label>
          <label>Company<input name="company" value={form.company} onChange={onChange} required/></label>
          <label>Industry<input name="industry" value={form.industry} onChange={onChange} required/></label>
          <label>Email<input name="email" value={form.email} onChange={onChange} type="email"/></label>
          <label>Phone Number<input name="phoneNumber" value={form.phoneNumber} onChange={onChange} required/></label>
          <label>Country<input name="country" value={form.country} onChange={onChange} required/></label>

          <div className="edit-actions">
            <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
