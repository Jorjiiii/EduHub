// ==============================
// Simulated User Data & State
// ==============================

// Sample registered users
const registeredUsers = [
  { email: "student@example.com", password: "password123", fullName: "John Doe", role: "student" },
  { email: "teacher@example.com", password: "password123", fullName: "Jane Smith", role: "teacher" },
]

// Current logged-in user
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null

// ==============================
// Registration Form Handler
// ==============================

const registerForm = document.getElementById("registerForm")
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const fullName = document.getElementById("fullName").value.trim()
    const email = document.getElementById("email").value.trim()
    const password = document.getElementById("password").value
    const confirmPassword = document.getElementById("confirmPassword").value
    const role = document.getElementById("role").value

    // Clear previous errors
    clearErrors()

    // Validate form
    let isValid = true

    if (!fullName) {
      showError("fullNameError", "Full name is required")
      isValid = false
    }

    if (!email) {
      showError("emailError", "Email is required")
      isValid = false
    } else if (!isValidEmail(email)) {
      showError("emailError", "Please enter a valid email")
      isValid = false
    }

    // Check if email already exists
    if (registeredUsers.some((user) => user.email === email)) {
      showError("emailError", "Email already registered")
      isValid = false
    }

    if (!password) {
      showError("passwordError", "Password is required")
      isValid = false
    } else if (password.length < 6) {
      showError("passwordError", "Password must be at least 6 characters")
      isValid = false
    }

    if (password !== confirmPassword) {
      showError("confirmPasswordError", "Passwords do not match")
      isValid = false
    }

    if (!role) {
      showError("roleError", "Please select a role")
      isValid = false
    }

    // If valid, register the user
    if (isValid) {
      const newUser = { email, password, fullName, role }
      registeredUsers.push(newUser)

      alert("Registration successful! Please log in.")
      window.location.href = "login.html"
    }
  })
}

// ==============================
// Login Form Handler
// ==============================

const loginForm = document.getElementById("loginForm")
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const email = document.getElementById("loginEmail").value.trim()
    const password = document.getElementById("loginPassword").value

    // Clear previous errors
    document.getElementById("loginEmailError").classList.remove("show")
    document.getElementById("loginPasswordError").classList.remove("show")
    document.getElementById("loginEmailError").textContent = ""
    document.getElementById("loginPasswordError").textContent = ""

    let isValid = true

    // Validate
    if (!email) {
      showError("loginEmailError", "Email is required")
      isValid = false
    }

    if (!password) {
      showError("loginPasswordError", "Password is required")
      isValid = false
    }

    if (isValid) {
      // Find user
      const user = registeredUsers.find((u) => u.email === email && u.password === password)

      if (user) {
        // Store current user in localStorage
        currentUser = user
        localStorage.setItem("currentUser", JSON.stringify(user))

        alert(`Welcome, ${user.fullName}!`)
        window.location.href = "dashboard.html"
      } else {
        showError("loginEmailError", "Invalid email or password")
      }
    }
  })
}

// ==============================
// Helper Functions
// ==============================

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId)
  if (errorElement) {
    errorElement.textContent = message
    errorElement.classList.add("show")
  }
}

function clearErrors() {
  const errorElements = document.querySelectorAll(".error-message")
  errorElements.forEach((el) => {
    el.textContent = ""
    el.classList.remove("show")
  })
}

// ==============================
// Dashboard Initialization
// ==============================

document.addEventListener("DOMContentLoaded", () => {
  const dashboardSection = document.querySelector(".dashboard-section")

  if (dashboardSection) {
    // Check if user is logged in
    if (!currentUser) {
      alert("Please log in first")
      window.location.href = "login.html"
    } else {
      const studentDashboard = document.getElementById("studentDashboard")
      const teacherDashboard = document.getElementById("teacherDashboard")

      // Hide both dashboards first
      if (studentDashboard) studentDashboard.classList.remove("active")
      if (teacherDashboard) teacherDashboard.classList.remove("active")

      // Show only the dashboard matching the user's role
      if (currentUser.role === "student") {
        if (studentDashboard) studentDashboard.classList.add("active")
      } else if (currentUser.role === "teacher") {
        if (teacherDashboard) teacherDashboard.classList.add("active")
      }
    }
  }
})

// ==============================
// Logout Functionality
// ==============================

document.addEventListener("DOMContentLoaded", () => {
  const logoutLinks = document.querySelectorAll('a[href="index.html"]')
  logoutLinks.forEach((link) => {
    if (link.textContent.includes("Logout")) {
      link.addEventListener("click", (e) => {
        localStorage.removeItem("currentUser")
        currentUser = null
      })
    }
  })
})
