import { useState } from 'react'
import FormInput from './FormInput'
import Button from './Button'

function RegistrationForm() {
  const initialForm = {
    idNumber: '',
    name: '',
    email: '',
    course: '',
    password: '',
  }

  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })

    setSuccess('')
  }

  function validateForm() {
    const newErrors = {}

    if (!formData.idNumber.trim()) {
      newErrors.idNumber = 'ID number is required'
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email'
    }

    if (!formData.course) {
      newErrors.course = 'Course is required'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSuccess('Registration successful!')
      setFormData(initialForm)
    }
  }

  function handleReset() {
    setFormData(initialForm)
    setErrors({})
    setSuccess('')
  }

  return (
    <section className="page-section">
      <div className="card">
        <h1>CCS Student Details</h1>
        <p>Please fill out the form below.</p>

        <form onSubmit={handleSubmit}>
          <FormInput
            label="ID Number"
            name="idNumber"
            value={formData.idNumber}
            onChange={handleChange}
            placeholder="Example: C26-001"
            error={errors.idNumber}
          />

          <FormInput
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            error={errors.name}
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            error={errors.email}
          />

          <div className="form-group">
            <label htmlFor="course">Course</label>

            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select course</option>
              <option value="BSIT">BSIT</option>
              <option value="BSCS">BSCS</option>
              <option value="BSIS">BSIS</option>
            </select>

            {errors.course && <small>{errors.course}</small>}
          </div>

          <FormInput
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            error={errors.password}
          />

          <div className="button-group">
            <Button type="submit">Submit</Button>

            <Button variant="secondary" onClick={handleReset}>
              Reset
            </Button>
          </div>

          {success && <p className="success">{success}</p>}
        </form>
      </div>
    </section>
  )
}

export default RegistrationForm