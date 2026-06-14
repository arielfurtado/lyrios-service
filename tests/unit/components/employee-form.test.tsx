import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { EmployeeForm } from '@/app/admin/employees/EmployeeForm'
import type { Employee } from '@/lib/types'

const existingEmployee: Employee = {
  id: 'emp-1',
  name: 'Maria Cleaner',
  email: 'maria@lyrios.com',
  phone: '+1 (305) 555-0301',
  role: 'EMPLOYEE',
  document: 'DL-FL-11111',
  avatarUrl: 'data:image/png;base64,existingAvatar',
  bankAccount: {
    bankName: 'Wells Fargo',
    routingNumber: '121000248',
    accountNumber: '1111222233',
    accountType: 'checking',
  },
  active: true,
}

describe('EmployeeForm', () => {
  it('renders personal data fields: name, email, phone, profile, document', () => {
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone')).toBeInTheDocument()
    expect(screen.getByLabelText('Profile')).toBeInTheDocument()
    expect(screen.getByLabelText('Document')).toBeInTheDocument()
  })

  it('renders banking fields: bank name, routing number, account number, account type', () => {
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByLabelText('Bank Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Routing Number')).toBeInTheDocument()
    expect(screen.getByLabelText('Account Number')).toBeInTheDocument()
    expect(screen.getByLabelText('Account Type')).toBeInTheDocument()
  })

  it('account type renders as select with Checking and Savings options', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.click(screen.getByLabelText('Account Type'))
    expect(screen.getByRole('option', { name: 'Checking' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Savings' })).toBeInTheDocument()
  })

  it('shows validation error when name is missing', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Email'), 'test@test.com')
    await user.click(screen.getByLabelText('Profile'))
    await user.click(await screen.findByRole('option', { name: 'Employee' }))
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Name is required')).toBeInTheDocument()
  })

  it('shows validation error when email is invalid', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Name'), 'Test User')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.click(screen.getByLabelText('Profile'))
    await user.click(await screen.findByRole('option', { name: 'Employee' }))
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Invalid email')).toBeInTheDocument()
  })

  it('shows validation error when profile is not selected', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Name'), 'Test User')
    await user.type(screen.getByLabelText('Email'), 'test@test.com')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Profile is required')).toBeInTheDocument()
  })

  it('shows avatar preview after selecting image', async () => {
    const user = userEvent.setup()

    const mockReader = {
      result: 'data:image/png;base64,mockAvatar',
      onload: null as null | (() => void),
      readAsDataURL: vi.fn().mockImplementation(function (this: typeof mockReader) {
        if (this.onload) this.onload()
      }),
    }
    vi.stubGlobal('FileReader', function () { return mockReader })

    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    const fileInput = screen.getByLabelText('Upload avatar')
    const file = new File(['content'], 'photo.png', { type: 'image/png' })
    await user.upload(fileInput, file)

    expect(screen.getByRole('img', { name: 'Avatar preview' })).toBeInTheDocument()

    vi.unstubAllGlobals()
  })

  it('pre-fills fields when editing an existing employee', () => {
    render(<EmployeeForm employee={existingEmployee} onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByLabelText('Name')).toHaveValue('Maria Cleaner')
    expect(screen.getByLabelText('Email')).toHaveValue('maria@lyrios.com')
    expect(screen.getByLabelText('Phone')).toHaveValue('+1 (305) 555-0301')
    expect(screen.getByLabelText('Routing Number')).toHaveValue('121000248')
    expect(screen.getByLabelText('Account Number')).toHaveValue('1111222233')
    expect(screen.getByRole('img', { name: 'Avatar preview' })).toBeInTheDocument()
  })

  it('calls onSubmit with correct data on valid submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<EmployeeForm onSubmit={onSubmit} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Name'), 'New Employee')
    await user.type(screen.getByLabelText('Email'), 'new@test.com')
    await user.click(screen.getByLabelText('Profile'))
    await user.click(await screen.findByRole('option', { name: 'Employee' }))
    await user.type(screen.getByLabelText('Phone'), '+1 555 0000')
    await user.type(screen.getByLabelText('Bank Name'), 'Chase Bank')
    await user.type(screen.getByLabelText('Routing Number'), '021000021')
    await user.type(screen.getByLabelText('Account Number'), '1234567890')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'New Employee', email: 'new@test.com', role: 'EMPLOYEE' })
    )
  })

  it('calls onCancel when Cancel is clicked', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={onCancel} />)
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalled()
  })

  it('routing number only accepts digits', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    const input = screen.getByLabelText('Routing Number')
    await user.type(input, 'abc123def')
    expect(input).toHaveValue('123')
  })

  it('account number only accepts digits', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    const input = screen.getByLabelText('Account Number')
    await user.type(input, 'abc456def')
    expect(input).toHaveValue('456')
  })

  it('shows routing number length error when it is less than 9 digits', async () => {
    const user = userEvent.setup()
    render(<EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    await user.type(screen.getByLabelText('Name'), 'Test User')
    await user.type(screen.getByLabelText('Email'), 'test@test.com')
    await user.type(screen.getByLabelText('Routing Number'), '12345678')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByText('Routing number must have 9 digits')).toBeInTheDocument()
  })
})
