import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateAccountPage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes'
  });
  const navigate = useNavigate();

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('educaseUser', JSON.stringify(form));
    localStorage.setItem('educaseLoggedIn', 'true');
    navigate('/account-settings');
  };

  return (
    <section className="page">
      <h2 className="title">Create your PopX account</h2>

      <form className="form" onSubmit={onSubmit}>
        <label className="field">
          <span>Full Name*</span>
          <input name="fullName" value={form.fullName} onChange={onChange} required placeholder="Marry Doe" />
        </label>

        <label className="field">
          <span>Phone number*</span>
          <input name="phone" value={form.phone} onChange={onChange} required placeholder="Marry Doe" />
        </label>

        <label className="field">
          <span>Email address*</span>
          <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="Marry Doe" />
        </label>

        <label className="field">
          <span>Password*</span>
          <input type="password" name="password" value={form.password} onChange={onChange} required placeholder="Marry Doe" />
        </label>

        <label className="field">
          <span>Company name</span>
          <input name="company" value={form.company} onChange={onChange} placeholder="Marry Doe" />
        </label>

        <fieldset className="radio-group">
          <legend>Are you an Agency?*</legend>
          <label>
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={form.agency === 'yes'}
              onChange={onChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="agency"
              value="no"
              checked={form.agency === 'no'}
              onChange={onChange}
            />
            No
          </label>
        </fieldset>

        <button className="btn btn-primary btn-bottom" type="submit">
          Create Account
        </button>
      </form>
    </section>
  );
}
