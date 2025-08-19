export const mockClients = [
  {
    id: 20,
    name: 'John Doe',
    type: 'Individual',
    email: 'johndoe@email.com',
    status: 'Active',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-07-20'),
    updatedBy: 'hello world'
  },
  {
    id: 21,
    name: 'Test Test',
    type: 'Individual',
    email: 'test@test.com',
    status: 'Active',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-07-25'),
    updatedBy: 'hello world'
  },
  {
    id: 22,
    name: 'Alice Johnson',
    type: 'Company',
    email: 'alice@company.com',
    status: 'Inactive',
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-07-15'),
    updatedBy: 'admin'
  },
  {
    id: 23,
    name: 'Bob Smith',
    type: 'Individual',
    email: 'bob@example.com',
    status: 'Active',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-07-30'),
    updatedBy: 'system'
  },
  {
    id: 24,
    name: 'Corporate Inc',
    type: 'Company',
    email: 'contact@corporate.com',
    status: 'Active',
    createdAt: new Date('2024-04-12'),
    updatedAt: new Date('2024-07-18'),
    updatedBy: 'manager'
  }
];

export const sortableFields = [
  { key: 'name', label: 'Client Name', type: 'text' },
  { key: 'createdAt', label: 'Created At', type: 'date' },
  { key: 'updatedAt', label: 'Updated At', type: 'date' },
  { key: 'id', label: 'Client ID', type: 'number' },
  { key: 'type', label: 'Client Type', type: 'text' },
  { key: 'email', label: 'Email', type: 'text' }
];
