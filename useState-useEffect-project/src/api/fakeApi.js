// Sample data
const sampleData = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Developer",
    department: "Engineering",
    status: "Active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Designer",
    department: "Design",
    status: "Active",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    role: "Manager",
    department: "Management",
    status: "Inactive",
    joinDate: "2022-11-10",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    role: "Developer",
    department: "Engineering",
    status: "Active",
    joinDate: "2023-03-05",
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@example.com",
    role: "Analyst",
    department: "Analytics",
    status: "Active",
    joinDate: "2023-04-12",
  },
  {
    id: 6,
    name: "Lisa Davis",
    email: "lisa.davis@example.com",
    role: "Designer",
    department: "Design",
    status: "Inactive",
    joinDate: "2022-12-01",
  },
  {
    id: 7,
    name: "Tom Anderson",
    email: "tom.anderson@example.com",
    role: "Developer",
    department: "Engineering",
    status: "Active",
    joinDate: "2023-05-18",
  },
  {
    id: 8,
    name: "Emma Taylor",
    email: "emma.taylor@example.com",
    role: "Manager",
    department: "Management",
    status: "Active",
    joinDate: "2023-01-30",
  },
];

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simplified API functions
export const fetchUsers = async () => {
  await delay(800); // Simulate network delay

  // Simulate random errors for testing (uncomment to test)
  // if (Math.random() < 0.3) {
  //   throw new Error("Failed to fetch users from server");
  // }

  return sampleData;
};

export const getDepartments = async () => {
  await delay(300);
  return [...new Set(sampleData.map((user) => user.department))];
};

export const getRoles = async () => {
  await delay(300);
  return [...new Set(sampleData.map((user) => user.role))];
};

export const getStatuses = async () => {
  await delay(300);
  return [...new Set(sampleData.map((user) => user.status))];
};
