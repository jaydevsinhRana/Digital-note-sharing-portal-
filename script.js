// Sample data for subjects based on branch and semester
const subjectsData = {
    it: {
        1: ["Mathematics I", "Physics", "Chemistry", "Programming Fundamentals"],
        2: ["Mathematics II", "Digital Logic", "Data Structures", "Discrete Mathematics"],
        3: ["Algorithms", "Computer Networks", "Database Systems", "Operating Systems"],
        4: ["Software Engineering", "Web Technologies", "Theory of Computation", "Microprocessors"],
        5: ["Artificial Intelligence", "Cyber Security", "Cloud Computing", "Mobile Computing"],
        6: ["Machine Learning", "Big Data Analytics", "Internet of Things", "Blockchain Technology"],
        7: ["Project Management", "Data Mining", "Computer Vision", "Natural Language Processing"],
        8: ["Advanced Algorithms", "Distributed Systems", "Information Retrieval", "Capstone Project"]
    },
    ce: {
        1: ["Mathematics I", "Physics", "Chemistry", "Engineering Drawing"],
        2: ["Mathematics II", "Programming in C", "Digital Electronics", "Data Structures"],
        3: ["Algorithms", "Computer Organization", "Discrete Mathematics", "Object Oriented Programming"],
        4: ["Microprocessors", "Database Systems", "Computer Networks", "Operating Systems"],
        5: ["Software Engineering", "Compiler Design", "Computer Graphics", "Web Technologies"],
        6: ["Artificial Intelligence", "Distributed Systems", "Cyber Security", "Mobile Computing"],
        7: ["Machine Learning", "Cloud Computing", "Big Data Analytics", "Internet of Things"],
        8: ["Project Management", "Advanced Computer Architecture", "Natural Language Processing", "Capstone Project"]
    },
    me: {
        1: ["Mathematics I", "Physics", "Chemistry", "Engineering Drawing"],
        2: ["Mathematics II", "Engineering Mechanics", "Thermodynamics", "Material Science"],
        3: ["Strength of Materials", "Fluid Mechanics", "Manufacturing Processes", "Kinematics of Machines"],
        4: ["Dynamics of Machines", "Heat Transfer", "Machine Design", "Industrial Engineering"],
        5: ["IC Engines", "Refrigeration & AC", "Production Technology", "Automobile Engineering"],
        6: ["Robotics", "Finite Element Analysis", "Mechatronics", "CAD/CAM"],
        7: ["Composite Materials", "Tribology", "Energy Systems", "Project Management"],
        8: ["Advanced Manufacturing", "Computational Fluid Dynamics", "MEMS", "Capstone Project"]
    },
    ee: {
        1: ["Mathematics I", "Physics", "Chemistry", "Engineering Drawing"],
        2: ["Mathematics II", "Electrical Circuits", "Electromagnetic Theory", "Digital Electronics"],
        3: ["Network Analysis", "Signals & Systems", "Power Systems", "Control Systems"],
        4: ["Electrical Machines", "Power Electronics", "Microcontrollers", "Measurements & Instrumentation"],
        5: ["Renewable Energy", "High Voltage Engineering", "Digital Signal Processing", "Industrial Automation"],
        6: ["Power System Protection", "Smart Grid", "Electric Drives", "Embedded Systems"],
        7: ["Advanced Power Electronics", "Energy Management", "Power Quality", "Project Management"],
        8: ["Electric Vehicle Technology", "Advanced Control Systems", "Power System Planning", "Capstone Project"]
    }
};

// Sample notes data
const sampleNotes = [
    {
        id: 1,
        title: "Data Structures & Algorithms",
        branch: "it",
        semester: 3,
        subject: "Data Structures",
        rating: 8.2,
        description: "Complete notes on DSA with examples and problem solutions. Covers arrays, linked lists, trees, and graphs.",
        uploader: "John Doe",
        downloads: 245,
        date: "2023-10-15"
    },
    {
        id: 2,
        title: "Thermodynamics",
        branch: "me",
        semester: 4,
        subject: "Thermodynamics",
        rating: 7.8,
        description: "Comprehensive notes on laws of thermodynamics with diagrams and solved problems.",
        uploader: "Sarah Wilson",
        downloads: 187,
        date: "2023-10-12"
    },
    {
        id: 3,
        title: "Digital Electronics",
        branch: "ee",
        semester: 3,
        subject: "Digital Electronics",
        rating: 8.5,
        description: "Notes on logic gates, flip-flops, and digital circuits with practical examples.",
        uploader: "Mike Johnson",
        downloads: 203,
        date: "2023-10-10"
    },
    {
        id: 4,
        title: "Object Oriented Programming",
        branch: "ce",
        semester: 3,
        subject: "Object Oriented Programming",
        rating: 8.7,
        description: "Complete OOP concepts with Java examples, inheritance, polymorphism, and design patterns.",
        uploader: "Alex Chen",
        downloads: 312,
        date: "2023-10-08"
    },
    {
        id: 5,
        title: "Fluid Mechanics",
        branch: "me",
        semester: 3,
        subject: "Fluid Mechanics",
        rating: 7.5,
        description: "Detailed notes on fluid properties, Bernoulli's equation, and flow measurements.",
        uploader: "Robert Brown",
        downloads: 156,
        date: "2023-10-05"
    },
    {
        id: 6,
        title: "Computer Networks",
        branch: "it",
        semester: 4,
        subject: "Computer Networks",
        rating: 8.0,
        description: "Comprehensive notes on OSI model, TCP/IP, routing protocols, and network security.",
        uploader: "Emily Davis",
        downloads: 278,
        date: "2023-10-03"
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Initialize the application
function initApp() {
    // Check if we're on the notes page
    if (document.getElementById('notesGrid')) {
        initializeNotesPage();
    }
    
    // Check if we're on the upload page
    if (document.getElementById('uploadForm')) {
        initializeUploadPage();
    }
    
    // Check if we're on the login page
    if (document.getElementById('loginForm')) {
        initializeLoginPage();
    }
    
    // Check if we're on the register page
    if (document.getElementById('registerForm')) {
        initializeRegisterPage();
    }
}

// Initialize notes page
function initializeNotesPage() {
    const notesGrid = document.getElementById('notesGrid');
    const branchFilter = document.getElementById('branchFilter');
    const semesterFilter = document.getElementById('semesterFilter');
    const subjectFilter = document.getElementById('subjectFilter');
    const sortFilter = document.getElementById('sortFilter');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    // Populate notes grid
    displayNotes(sampleNotes);
    
    // Set up event listeners for filters
    if (branchFilter) {
        branchFilter.addEventListener('change', filterNotes);
    }
    
    if (semesterFilter) {
        semesterFilter.addEventListener('change', filterNotes);
    }
    
    if (subjectFilter) {
        subjectFilter.addEventListener('change', filterNotes);
    }
    
    if (sortFilter) {
        sortFilter.addEventListener('change', sortNotes);
    }
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreNotes);
    }
    
    // Check URL parameters for branch filter
    const urlParams = new URLSearchParams(window.location.search);
    const branchParam = urlParams.get('branch');
    if (branchParam && branchFilter) {
        branchFilter.value = branchParam;
        filterNotes();
    }
}

// Initialize upload page
function initializeUploadPage() {
    const branchSelect = document.getElementById('branch');
    const semesterSelect = document.getElementById('semester');
    const subjectSelect = document.getElementById('subject');
    const uploadForm = document.getElementById('uploadForm');
    
    // Set up event listeners for branch and semester changes
    if (branchSelect) {
        branchSelect.addEventListener('change', updateSubjects);
    }
    
    if (semesterSelect) {
        semesterSelect.addEventListener('change', updateSubjects);
    }
    
    // Set up form submission
    if (uploadForm) {
        uploadForm.addEventListener('submit', handleUploadSubmit);
    }
}

// Initialize login page
function initializeLoginPage() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
}

// Initialize register page
function initializeRegisterPage() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }
}

// Display notes in the grid
function displayNotes(notes) {
    const notesGrid = document.getElementById('notesGrid');
    
    if (!notesGrid) return;
    
    // Clear the grid
    notesGrid.innerHTML = '';
    
    if (notes.length === 0) {
        notesGrid.innerHTML = '<p class="no-notes">No notes found matching your criteria.</p>';
        return;
    }
    
    // Create note cards
    notes.forEach(note => {
        const noteCard = createNoteCard(note);
        notesGrid.appendChild(noteCard);
    });
}

// Create a note card element
function createNoteCard(note) {
    const noteCard = document.createElement('div');
    noteCard.className = 'note-card';
    
    // Branch class for styling
    const branchClass = getBranchClass(note.branch);
    
    noteCard.innerHTML = `
        <div class="note-header">
            <h3>${note.title}</h3>
            <span class="note-branch ${branchClass}">${note.branch.toUpperCase()}</span>
        </div>
        <div class="note-body">
            <div class="note-meta">
                <span>Semester ${note.semester} • ${note.subject}</span>
                <span class="rating"><i class="fas fa-star"></i> ${note.rating}/10</span>
            </div>
            <p>${note.description}</p>
            <div class="note-footer">
                <div class="uploader">
                    <i class="fas fa-user"></i>
                    <span>${note.uploader}</span>
                </div>
                <div class="note-actions">
                    <button class="btn btn-primary btn-sm">Download</button>
                    <button class="btn btn-outline btn-sm">Reviews</button>
                </div>
            </div>
        </div>
    `;
    
    return noteCard;
}

// Get branch class for styling
function getBranchClass(branch) {
    switch(branch) {
        case 'it': return 'it';
        case 'ce': return 'ce';
        case 'me': return 'me';
        case 'ee': return 'ee';
        default: return '';
    }
}

// Filter notes based on selected criteria
function filterNotes() {
    const branchFilter = document.getElementById('branchFilter');
    const semesterFilter = document.getElementById('semesterFilter');
    const subjectFilter = document.getElementById('subjectFilter');
    
    const selectedBranch = branchFilter ? branchFilter.value : 'all';
    const selectedSemester = semesterFilter ? semesterFilter.value : 'all';
    const selectedSubject = subjectFilter ? subjectFilter.value : 'all';
    
    // Filter notes
    const filteredNotes = sampleNotes.filter(note => {
        const branchMatch = selectedBranch === 'all' || note.branch === selectedBranch;
        const semesterMatch = selectedSemester === 'all' || note.semester.toString() === selectedSemester;
        const subjectMatch = selectedSubject === 'all' || note.subject === selectedSubject;
        
        return branchMatch && semesterMatch && subjectMatch;
    });
    
    // Display filtered notes
    displayNotes(filteredNotes);
}

// Sort notes based on selected criteria
function sortNotes() {
    const sortFilter = document.getElementById('sortFilter');
    const sortBy = sortFilter ? sortFilter.value : 'recent';
    
    let sortedNotes = [...sampleNotes];
    
    switch(sortBy) {
        case 'rating':
            sortedNotes.sort((a, b) => b.rating - a.rating);
            break;
        case 'downloads':
            sortedNotes.sort((a, b) => b.downloads - a.downloads);
            break;
        case 'recent':
        default:
            // Already sorted by date in sample data
            break;
    }
    
    // Display sorted notes
    displayNotes(sortedNotes);
}

// Load more notes (simulated)
function loadMoreNotes() {
    // In a real application, this would fetch more notes from a server
    alert('Loading more notes... This would fetch additional notes in a real application.');
}

// Update subjects based on selected branch and semester
function updateSubjects() {
    const branchSelect = document.getElementById('branch');
    const semesterSelect = document.getElementById('semester');
    const subjectSelect = document.getElementById('subject');
    
    if (!branchSelect || !semesterSelect || !subjectSelect) return;
    
    const selectedBranch = branchSelect.value;
    const selectedSemester = semesterSelect.value;
    
    // Clear existing options
    subjectSelect.innerHTML = '<option value="">Select Subject</option>';
    
    // Add subjects based on branch and semester
    if (selectedBranch && selectedSemester && subjectsData[selectedBranch] && subjectsData[selectedBranch][selectedSemester]) {
        subjectsData[selectedBranch][selectedSemester].forEach(subject => {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = subject;
            subjectSelect.appendChild(option);
        });
    }
}

// Handle upload form submission
function handleUploadSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const branch = document.getElementById('branch').value;
    const semester = document.getElementById('semester').value;
    const subject = document.getElementById('subject').value;
    const title = document.getElementById('noteTitle').value;
    const description = document.getElementById('noteDescription').value;
    const file = document.getElementById('fileUpload').files[0];
    
    // Validate form
    if (!branch || !semester || !subject || !title || !file) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // In a real application, this would upload the file to a server
    alert('Notes uploaded successfully! This would save to a database in a real application.');
    
    // Reset form
    event.target.reset();
}

// Handle login form submission
function handleLoginSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const userType = document.getElementById('userType').value;
    
    // Validate form
    if (!email || !password) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // In a real application, this would authenticate with a server
    alert(`Logged in as ${userType}! This would authenticate with a server in a real application.`);
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Handle register form submission
function handleRegisterSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const branch = document.getElementById('registerBranch').value;
    const semester = document.getElementById('registerSemester').value;
    
    // Validate form
    if (!name || !email || !password || !confirmPassword || !branch || !semester) {
        alert('Please fill in all required fields.');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    
    // In a real application, this would register with a server
    alert('Registration successful! This would create an account in a real application.');
    
    // Redirect to login page
    window.location.href = 'login.html';
}