// Mock data for the cricket tournament website

export const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
]

export const leadershipTeam = {
  president: {
    name: "Shri Gurvinder Singh",
    role: "President",
    image: "/indian-man-president-formal-portrait.jpg",
    phone: "+91 7388888089",
    email: "ndbgdhillon@gmail.com",
  },
  generalSecretary: {
    name: "Shri Abhishek Kumar Singh",
    role: "General Secretary",
    image: "/indian-man-secretary-formal-portrait.jpg",
    phone: "+91 9415701006",
    email: "t10tennisballcricket2023@gmail.com",
  },
  treasurer: {
    name: "Shri Nitesh Shinde",
    role: "Treasurer",
    image: "/indian-man-treasurer-formal-portrait.jpg",
    phone: "+91 7067687070",
    email: "niteshshinde7070@gmail.com",
  },
}

export const stateSecretaries = [
  { name: "Uttar Pradesh", state: "T10TBCAI OF Uttar Pradesh", image: "/1.jpg", phone: "+91 9415701006" },
  { name: "Telangana", state: "T10TBCAI OF Telangana", image: "2.jpg", phone: "+91 9415701006" },
  { name: "Jharkhand", state: "T10TBCAI OF Jharkhand", image: "3.jpg", phone: "+91 9415701006" },
  { name: "Chhattisgarh", state: "T10TBCAI OF Chhattisgarh", image: "4.jpg", phone: "+91 9415701006" },
  { name: "Goa", state: "T10TBCAI OF Goa", image: "/5.jpg", phone: "+91 9415701006" },
  { name: "West Bengal", state: "T10TBCAI OF West Bengal", image: "/6.jpg", phone: "++91 9415701006" },
  { name: "Bihar", state: "T10TBCAI OF Bihar", image: "/7.jpg", phone: "++91 9415701006" },
  { name: "Uttarakhand", state: "T10TBCAI OF Uttarakhand", image: "/8.jpg", phone: "+91 9415701006" },
  { name: "Himanchal Pradesh", state: "T10TBCAI OF Himanchal Pradesh", image: "/9.jpg", phone: "+91 9415701006" },
  { name: "Assam", state: "T10TBCAI OF Assam", image: "/10.jpg", phone: "+91 9415701006" },
    { name: "Haryana", state: "T10TBCAI OF Haryana", image: "/11.jpg", phone: "+91 9415701006" },

  {
    name: "Madhya Pradesh",
    state: "T10TBCAI OF Madhya Pradesh",
    image: "/12.jpg",
    phone: "+91 9415701006",
  },
]

export const tournamentPhotos = [
  "/53.jpeg",
  "/54.jpeg",
  "/55.jpeg",
  "/56.jpeg",
  "/57.jpeg",
  "/58.jpeg?height=400&width=600",
  "/59.jpeg?height=400&width=600",
  "/60.jpeg?height=400&width=600",
]

export const upcomingEvents = [
  {
    title: "3rd Senior T10 Tennis Ball Cricket Championship, Men's & Women's Trial 2026",
    date: "According to state Trial date notified by State General Secretary",
    venue: "State Wise Venue Place ",
    description: "Trial of 3rd Senior T10 Tennis Ball Cricket Championship, Men's & Women's 2026",
  },
  {
    title: "State Level Qualifiers",
    date: "1st - 10th February 2026",
    venue: "Multiple Venues Across India",
    description: "Qualifying rounds for the national championship",
  },
]

export interface Player {
  id: string
  name: string
  fatherName: string
  dob: string
  mobile: string
  email: string
  address: string
  state: string
  district: string
  aadhar: string
  playerType: string
  registrationDate: string
  receiptNumber: string
  paymentStatus: "paid" | "pending"
}

export interface StateSecretary {
  id: string
  username: string
  password: string
  name: string
  state: string
  email: string
  phone: string
  createdAt: string
}

// Demo users for login
export const demoUsers = {
  generalSecretary: {
    username: "gs_admin",
    password: "admin123",
    role: "general_secretary",
    name: "Shri Abhishek Kumar Singh",
  },
  stateSecretaries: [
    {
      username: "mh_secretary",
      password: "mh123",
      role: "state_secretary",
      name: "Shri Abhishek Verma",
      state: "Maharashtra",
    },
    {
      username: "ts_secretary",
      password: "ts123",
      role: "state_secretary",
      name: "Shri Suresh Reddy",
      state: "Telangana",
    },
    {
      username: "ka_secretary",
      password: "ka123",
      role: "state_secretary",
      name: "Shri Praveen Kumar",
      state: "Karnataka",
    },
  ],
}
