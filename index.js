/*========================================
   CAREERCOMPASS - COMPLETE JAVASCRIPT
   ========================================
   Enhanced for Student Career Guidance
   Features: Career Tests, Study Planning, Progress Tracking
======================================== */

/* ========================================
   GLOBAL CONFIGURATION & STATE
======================================== */

const CONFIG = {
    animationDuration: 300,
    toastDuration: 4000,
    apiSimulationDelay: 2000,
    scrollOffset: 100,
    whatsappNumber: '+919876543210',
    emailSupport: 'support@careercompass.com'
};

const APP_STATE = {
    currentUser: null,
    currentPage: getCurrentPage(),
    activeModal: null,
    isLoading: false,
    careerTestData: null,
    userProgress: {},
    studyPlan: null,
    selectedCareer: null
};

/* ========================================
   UTILITY FUNCTIONS
======================================== */

/**
 * Get current page name from URL
 * @returns {string} - Current page name
 */
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('services.html')) return 'services';
    return 'home';
}

/**
 * Scroll to element with smooth animation
 * @param {string} elementId - Target element ID
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Scroll to section by ID
 * @param {string} sectionId - Section ID to scroll to
 */
function scrollToSection(sectionId) {
    scrollToElement(sectionId);
}

/**
 * Scroll to mission section
 */
function scrollToMission() {
    scrollToElement('about-mission');
}

/* ========================================
   APPLICATION INITIALIZATION
======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the complete application
 */
function initializeApp() {
    console.log(`Initializing CareerCompass Platform - ${APP_STATE.currentPage} page...`);
    
    // Core initializations
    initializeNavigation();
    initializeModals();
    initializeScrollEffects();
    initializeFormValidation();
    
    // Load saved user data
    loadUserState();
    
    // Page-specific initializations
    if (APP_STATE.currentPage === 'home') {
        initializeHomePage();
    } else if (APP_STATE.currentPage === 'services') {
        initializeServicesPage();
    }
    
    // Initialize career guidance features
    initializeCareerGuidance();
    
    // Show welcome message
    setTimeout(() => {
        showToast('Welcome to CareerCompass - Your Free Career Guide! 🎯', 'info');
    }, 1000);
    
    console.log('CareerCompass Platform initialized successfully!');
}

/**
 * Initialize homepage-specific features
 */
function initializeHomePage() {
    console.log('Initializing homepage features...');
    
    // Initialize mission section animations
    initializeMissionSection();
    
    // Initialize career path previews
    initializeCareerPreviews();
    
    // Initialize guidance request form
    initializeGuidanceForm();
}

/**
 * Initialize services page-specific features
 */
function initializeServicesPage() {
    console.log('Initializing services page features...');
    
    // Initialize guidance sections
    initializeGuidanceSections();
    
    // Initialize career details
    initializeCareerDetails();
    
    // Initialize study tools
    initializeStudyTools();
    
    // Initialize success stories
    initializeSuccessStories();
}

/**
 * Initialize career guidance system
 */
function initializeCareerGuidance() {
    // Initialize career test system
    initializeCareerTest();
    
    // Initialize study planning
    initializeStudyPlanning();
    
    // Initialize progress tracking
    initializeProgressTracking();
    
    // Load user progress if available
    loadUserProgress();
}

/* ========================================
   CAREER ASSESSMENT SYSTEM
======================================== */

/**
 * Initialize career test functionality
 */
function initializeCareerTest() {
    // Career test questions database
    window.careerTestQuestions = [
        {
            id: 1,
            question: "What type of activities do you enjoy most?",
            options: [
                { text: "Solving complex problems and puzzles", field: "technology", score: 3 },
                { text: "Helping and caring for people", field: "medical", score: 3 },
                { text: "Creating and designing things", field: "creative", score: 3 },
                { text: "Leading teams and making decisions", field: "business", score: 3 }
            ]
        },
        {
            id: 2,
            question: "In school, which subjects do you find most interesting?",
            options: [
                { text: "Mathematics and Physics", field: "technology", score: 3 },
                { text: "Biology and Chemistry", field: "medical", score: 3 },
                { text: "Arts and Literature", field: "creative", score: 3 },
                { text: "Economics and Social Studies", field: "business", score: 3 }
            ]
        },
        {
            id: 3,
            question: "What kind of work environment appeals to you?",
            options: [
                { text: "Modern office with latest technology", field: "technology", score: 2 },
                { text: "Hospital or healthcare facility", field: "medical", score: 2 },
                { text: "Creative studio or workshop", field: "creative", score: 2 },
                { text: "Corporate office or business center", field: "business", score: 2 }
            ]
        },
        {
            id: 4,
            question: "What motivates you the most?",
            options: [
                { text: "Building innovative solutions", field: "technology", score: 3 },
                { text: "Making a difference in people's lives", field: "medical", score: 3 },
                { text: "Expressing creativity and imagination", field: "creative", score: 3 },
                { text: "Achieving success and recognition", field: "business", score: 3 }
            ]
        },
        {
            id: 5,
            question: "How do you prefer to spend your free time?",
            options: [
                { text: "Learning new tech skills or coding", field: "technology", score: 2 },
                { text: "Volunteering or helping others", field: "medical", score: 2 },
                { text: "Drawing, music, or creative hobbies", field: "creative", score: 2 },
                { text: "Reading business books or networking", field: "business", score: 2 }
            ]
        }
    ];
}

/**
 * Start career test process
 * @param {Event} event - Form submit event
 */
function startCareerTest(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const testData = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateCareerTestForm(form)) {
        return;
    }
    
    // Store test data
    APP_STATE.careerTestData = testData;
    
    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true);
    
    console.log('Starting career test for:', testData);
    
    // Close modal and start test
    closeModal('career-test');
    
    // Start test after delay
    setTimeout(() => {
        setButtonLoading(submitBtn, false);
        launchCareerTestQuestions();
    }, 1000);
}

/**
 * Launch career test questions interface
 */
function launchCareerTestQuestions() {
    // Create test modal
    const testModal = createCareerTestModal();
    document.body.appendChild(testModal);
    testModal.classList.add('active');
    
    // Start with first question
    showCareerTestQuestion(0);
}

/**
 * Create career test questions modal
 * @returns {HTMLElement} - Test modal element
 */
function createCareerTestModal() {
    const modal = document.createElement('div');
    modal.id = 'careerTestQuestionsModal';
    modal.className = 'modal modal-large';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="test-header">
                <h2>Career Assessment Test</h2>
                <div class="test-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" id="testProgress"></div>
                    </div>
                    <span class="progress-text">Question <span id="currentQ">1</span> of ${window.careerTestQuestions.length}</span>
                </div>
            </div>
            
            <div class="test-question-container" id="testQuestionContainer">
                <!-- Questions will be inserted here -->
            </div>
            
            <div class="test-navigation">
                <button class="btn btn-outline" id="prevBtn" onclick="previousQuestion()" style="display: none;">Previous</button>
                <button class="btn btn-primary" id="nextBtn" onclick="nextQuestion()">Next Question</button>
            </div>
        </div>
    `;
    
    return modal;
}

/**
 * Show specific career test question
 * @param {number} questionIndex - Question index to show
 */
function showCareerTestQuestion(questionIndex) {
    const question = window.careerTestQuestions[questionIndex];
    const container = document.getElementById('testQuestionContainer');
    const progressFill = document.getElementById('testProgress');
    const currentQ = document.getElementById('currentQ');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Update progress
    const progress = ((questionIndex + 1) / window.careerTestQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    currentQ.textContent = questionIndex + 1;
    
    // Show/hide navigation buttons
    prevBtn.style.display = questionIndex > 0 ? 'inline-block' : 'none';
    nextBtn.textContent = questionIndex === window.careerTestQuestions.length - 1 ? 'Complete Test' : 'Next Question';
    
    // Create question HTML
    container.innerHTML = `
        <div class="test-question">
            <h3>Question ${questionIndex + 1}</h3>
            <p class="question-text">${question.question}</p>
            <div class="question-options">
                ${question.options.map((option, index) => `
                    <label class="option-label">
                        <input type="radio" name="q${question.id}" value="${index}" required>
                        <span class="option-text">${option.text}</span>
                        <span class="option-checkmark"></span>
                    </label>
                `).join('')}
            </div>
        </div>
    `;
    
    // Store current question index
    window.currentQuestionIndex = questionIndex;
}

/**
 * Go to next question
 */
function nextQuestion() {
    const currentAnswer = document.querySelector(`input[name="q${window.careerTestQuestions[window.currentQuestionIndex].id}"]:checked`);
    
    if (!currentAnswer) {
        showToast('Please select an answer before continuing', 'warning');
        return;
    }
    
    // Store answer
    if (!window.careerTestAnswers) {
        window.careerTestAnswers = {};
    }
    window.careerTestAnswers[window.currentQuestionIndex] = parseInt(currentAnswer.value);
    
    if (window.currentQuestionIndex < window.careerTestQuestions.length - 1) {
        showCareerTestQuestion(window.currentQuestionIndex + 1);
    } else {
        completeCareerTest();
    }
}

/**
 * Go to previous question
 */
function previousQuestion() {
    if (window.currentQuestionIndex > 0) {
        showCareerTestQuestion(window.currentQuestionIndex - 1);
    }
}

/**
 * Complete career test and show results
 */
function completeCareerTest() {
    // Calculate results
    const results = calculateCareerTestResults();
    
    // Close test modal
    const testModal = document.getElementById('careerTestQuestionsModal');
    if (testModal) {
        testModal.remove();
    }
    
    // Show results
    showCareerTestResults(results);
    
    // Save results
    saveCareerTestResults(results);
    
    // Send results via WhatsApp/Email
    sendCareerTestResults(results);
}

/**
 * Calculate career test results
 * @returns {Object} - Test results with recommendations
 */
function calculateCareerTestResults() {
    const scores = {
        technology: 0,
        medical: 0,
        creative: 0,
        business: 0
    };
    
    // Calculate scores based on answers
    Object.keys(window.careerTestAnswers).forEach(questionIndex => {
        const question = window.careerTestQuestions[questionIndex];
        const answerIndex = window.careerTestAnswers[questionIndex];
        const selectedOption = question.options[answerIndex];
        
        scores[selectedOption.field] += selectedOption.score;
    });
    
    // Sort fields by score
    const sortedFields = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    
    // Get career recommendations
    const recommendations = getCareerRecommendations(sortedFields[0], scores);
    
    return {
        scores: scores,
        topField: sortedFields[0],
        recommendations: recommendations,
        timestamp: new Date(),
        userData: APP_STATE.careerTestData
    };
}

/**
 * Get career recommendations based on test results
 * @param {string} topField - Top scoring field
 * @param {Object} scores - All field scores
 * @returns {Object} - Career recommendations
 */
function getCareerRecommendations(topField, scores) {
    const careerData = {
        technology: {
            careers: [
                { name: 'Software Engineer', salary: '₹5-25L', demand: 'Very High', description: 'Build applications and software systems' },
                { name: 'Data Scientist', salary: '₹6-40L', demand: 'Very High', description: 'Analyze data to extract insights' },
                { name: 'Web Developer', salary: '₹3-20L', demand: 'High', description: 'Create websites and web applications' }
            ],
            colleges: ['IIT Delhi', 'IIT Bombay', 'BITS Pilani', 'NIT Trichy'],
            skills: ['Programming', 'Problem Solving', 'Logic', 'Mathematics'],
            courses: ['B.Tech Computer Science', 'B.Tech IT', 'BCA', 'B.Sc Computer Science']
        },
        medical: {
            careers: [
                { name: 'Doctor (MBBS)', salary: '₹6-50L', demand: 'Always High', description: 'Diagnose and treat patients' },
                { name: 'Pharmacist', salary: '₹3-15L', demand: 'Stable', description: 'Dispense medications and advise patients' },
                { name: 'Physiotherapist', salary: '₹2-12L', demand: 'Growing', description: 'Help patients recover through therapy' }
            ],
            colleges: ['AIIMS Delhi', 'JIPMER', 'CMC Vellore', 'AFMC Pune'],
            skills: ['Empathy', 'Medical Knowledge', 'Decision Making', 'Communication'],
            courses: ['MBBS', 'BDS', 'BAMS', 'B.Pharm', 'B.Sc Nursing']
        },
        creative: {
            careers: [
                { name: 'Graphic Designer', salary: '₹2-15L', demand: 'High', description: 'Create visual designs and artwork' },
                { name: 'UI/UX Designer', salary: '₹4-25L', demand: 'Very High', description: 'Design user interfaces and experiences' },
                { name: 'Content Creator', salary: '₹2-20L', demand: 'Growing', description: 'Create content for digital platforms' }
            ],
            colleges: ['NID Ahmedabad', 'NIFT Delhi', 'Srishti Institute', 'Pearl Academy'],
            skills: ['Creativity', 'Design Thinking', 'Software Skills', 'Communication'],
            courses: ['B.Des', 'BFA', 'B.Sc Multimedia', 'Diploma in Design']
        },
        business: {
            careers: [
                { name: 'Business Analyst', salary: '₹4-30L', demand: 'High', description: 'Analyze business processes and strategies' },
                { name: 'Marketing Manager', salary: '₹3-25L', demand: 'High', description: 'Plan and execute marketing campaigns' },
                { name: 'Financial Analyst', salary: '₹4-20L', demand: 'Stable', description: 'Analyze financial data and trends' }
            ],
            colleges: ['IIM Ahmedabad', 'XLRI Jamshedpur', 'FMS Delhi', 'JBIMS Mumbai'],
            skills: ['Leadership', 'Communication', 'Analytics', 'Decision Making'],
            courses: ['BBA', 'B.Com', 'BMS', 'Economics Hons']
        }
    };
    
    return careerData[topField] || careerData.technology;
}

/**
 * Show career test results
 * @param {Object} results - Test results
 */
function showCareerTestResults(results) {
    // Create results modal
    const resultsModal = createResultsModal(results);
    document.body.appendChild(resultsModal);
    resultsModal.classList.add('active');
}

/**
 * Create career test results modal
 * @param {Object} results - Test results
 * @returns {HTMLElement} - Results modal
 */
function createResultsModal(results) {
    const modal = document.createElement('div');
    modal.id = 'careerResultsModal';
    modal.className = 'modal modal-large';
    
    const topCareers = results.recommendations.careers.slice(0, 3);
    const topColleges = results.recommendations.colleges.slice(0, 4);
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeResultsModal()">&times;</span>
            <div class="results-header">
                <h2>🎯 Your Career Test Results</h2>
                <p>Based on your interests and preferences, here are your personalized recommendations:</p>
            </div>
            
            <div class="results-content">
                <div class="result-section">
                    <h3>🚀 Top Career Recommendations for You</h3>
                    <div class="career-recommendations">
                        ${topCareers.map(career => `
                            <div class="career-result-card">
                                <h4>${career.name}</h4>
                                <p class="career-salary">${career.salary} per year</p>
                                <p class="career-demand">📈 Demand: ${career.demand}</p>
                                <p class="career-desc">${career.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="result-section">
                    <h3>🏫 Best Colleges for Your Career Path</h3>
                    <div class="college-list">
                        ${topColleges.map(college => `<span class="college-tag">${college}</span>`).join('')}
                    </div>
                </div>

                <div class="result-section">
                    <h3>🛠️ Skills You Should Develop</h3>
                    <div class="skills-list">
                        ${results.recommendations.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>

                <div class="result-section">
                    <h3>📚 Recommended Courses</h3>
                    <div class="courses-list">
                        ${results.recommendations.courses.map(course => `<span class="course-tag">${course}</span>`).join('')}
                    </div>
                </div>
            </div>

            <div class="results-actions">
                <h3>📱 Get Complete Guidance Report</h3>
                <p>Detailed career roadmap, study plans, and college guidance will be sent to your WhatsApp and Email</p>
                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="requestDetailedGuidance()">
                        Get Detailed Report
                    </button>
                    <button class="btn btn-outline" onclick="scheduleConsultation()">
                        Talk to Counselor
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

/**
 * Close results modal
 */
function closeResultsModal() {
    const modal = document.getElementById('careerResultsModal');
    if (modal) {
        modal.remove();
    }
}

/**
 * Request detailed career guidance report
 */
function requestDetailedGuidance() {
    showToast('📱 Detailed guidance report will be sent to your WhatsApp and Email within 24 hours!', 'success');
    
    // In real implementation, this would trigger backend process
    console.log('Requesting detailed guidance for user:', APP_STATE.careerTestData);
    
    closeResultsModal();
    
    // Show follow-up message
    setTimeout(() => {
        showToast('💬 You can also contact us directly on WhatsApp: +91-9876543210', 'info');
    }, 3000);
}

/**
 * Schedule consultation with counselor
 */
function scheduleConsultation() {
    const whatsappMessage = `Hi! I just completed the career test on CareerCompass and would like to schedule a consultation. My name is ${APP_STATE.careerTestData?.name || 'Student'}.`;
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    showToast('📱 Opening WhatsApp to schedule your consultation!', 'success');
    
    closeResultsModal();
}

/* ========================================
   CAREER EXPLORATION FUNCTIONS
======================================== */

/**
 * Show detailed career information
 * @param {string} careerType - Type of career to show
 */
function showCareerDetails(careerType) {
    const careerInfo = getDetailedCareerInfo(careerType);
    
    if (careerInfo) {
        showCareerInfoModal(careerInfo);
    } else {
        showToast('Career information coming soon!', 'info');
    }
}

/**
 * Get detailed career information
 * @param {string} careerType - Career type
 * @returns {Object} - Career information
 */
function getDetailedCareerInfo(careerType) {
    const careers = {
        'software-engineer': {
            title: 'Software Engineer',
            salary: '₹4-25L per year',
            demand: 'Very High',
            description: 'Software Engineers design, develop, and maintain software applications and systems.',
            skills: ['Programming Languages (Java, Python, JavaScript)', 'Problem Solving', 'Data Structures', 'System Design'],
            education: ['B.Tech Computer Science', 'B.Tech IT', 'BCA', 'MCA'],
            companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'TCS', 'Infosys'],
            projects: [
                'Build a Personal Portfolio Website',
                'Create a Mobile App using Flutter',
                'Develop a Web Application with React',
                'Build an E-commerce Platform'
            ],
            studyPlan: {
                duration: '6 months',
                hours: '3-4 hours daily',
                topics: ['Programming Fundamentals', 'Data Structures', 'Web Development', 'Database Management']
            }
        },
        'data-scientist': {
            title: 'Data Scientist',
            salary: '₹6-40L per year',
            demand: 'Very High',
            description: 'Data Scientists analyze large datasets to extract meaningful insights for business decisions.',
            skills: ['Python/R Programming', 'Statistics & Mathematics', 'Machine Learning', 'Data Visualization'],
            education: ['B.Tech Computer Science', 'B.Sc Statistics', 'B.Sc Mathematics', 'M.Sc Data Science'],
            companies: ['Google', 'Amazon', 'Netflix', 'Uber', 'LinkedIn', 'Microsoft'],
            projects: [
                'Customer Behavior Analysis Project',
                'Stock Price Prediction Model',
                'Social Media Sentiment Analysis',
                'Sales Forecasting Dashboard'
            ],
            studyPlan: {
                duration: '8 months',
                hours: '4-5 hours daily',
                topics: ['Python Programming', 'Statistics', 'Machine Learning', 'Data Analysis Tools']
            }
        }
    };
    
    return careers[careerType];
}

/**
 * Show career information modal
 * @param {Object} careerInfo - Career information
 */
function showCareerInfoModal(careerInfo) {
    const modal = document.createElement('div');
    modal.className = 'modal modal-large';
    modal.id = 'careerInfoModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeCareerInfoModal()">&times;</span>
            <div class="career-info-header">
                <h2>${careerInfo.title}</h2>
                <div class="career-stats">
                    <span class="stat-item">💰 ${careerInfo.salary}</span>
                    <span class="stat-item">📈 ${careerInfo.demand} Demand</span>
                </div>
            </div>
            
            <div class="career-info-content">
                <div class="info-section">
                    <h3>📋 What do they do?</h3>
                    <p>${careerInfo.description}</p>
                </div>

                <div class="info-section">
                    <h3>🛠️ Required Skills</h3>
                    <div class="skills-grid">
                        ${careerInfo.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>

                <div class="info-section">
                    <h3>🎓 Education Requirements</h3>
                    <div class="education-list">
                        ${careerInfo.education.map(course => `<span class="course-tag">${course}</span>`).join('')}
                    </div>
                </div>

                <div class="info-section">
                    <h3>🏢 Top Companies</h3>
                    <div class="companies-grid">
                        ${careerInfo.companies.map(company => `<span class="company-tag">${company}</span>`).join('')}
                    </div>
                </div>

                <div class="info-section">
                    <h3>💡 Project Ideas to Build</h3>
                    <ul class="projects-list">
                        ${careerInfo.projects.map(project => `<li>${project}</li>`).join('')}
                    </ul>
                </div>

                <div class="info-section">
                    <h3>📅 Study Plan Recommendation</h3>
                    <div class="study-plan">
                        <div class="plan-item">
                            <strong>Duration:</strong> ${careerInfo.studyPlan.duration}
                        </div>
                        <div class="plan-item">
                            <strong>Daily Study:</strong> ${careerInfo.studyPlan.hours}
                        </div>
                        <div class="plan-item">
                            <strong>Key Topics:</strong> ${careerInfo.studyPlan.topics.join(', ')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="career-info-actions">
                <button class="btn btn-primary" onclick="createPersonalizedPlan('${careerInfo.title}')">
                    Get Personalized Study Plan
                </button>
                <button class="btn btn-outline" onclick="findRelatedColleges('${careerInfo.title}')">
                    Find Best Colleges
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

/**
 * Close career info modal
 */
function closeCareerInfoModal() {
    const modal = document.getElementById('careerInfoModal');
    if (modal) {
        modal.remove();
    }
}

/* ========================================
   STUDY PLANNING SYSTEM
======================================== */

/**
 * Initialize study planning functionality
 */
function initializeStudyPlanning() {
    console.log('Study planning system initialized');
}

/**
 * Create personalized study plan
 * @param {string} careerTitle - Career title
 */
function createPersonalizedPlan(careerTitle) {
    // Close current modal
    closeCareerInfoModal();
    
    // Show study plan creation modal
    showStudyPlanModal(careerTitle);
}

/**
 * Show study plan creation modal
 * @param {string} careerTitle - Career title
 */
function showStudyPlanModal(careerTitle) {
    const modal = document.createElement('div');
    modal.className = 'modal modal-large';
    modal.id = 'studyPlanModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeStudyPlanModal()">&times;</span>
            <div class="plan-header">
                <h2>📅 Create Your Personalized Study Plan</h2>
                <p>For: <strong>${careerTitle}</strong></p>
            </div>
            
            <form class="study-plan-form" onsubmit="generateStudyPlan(event, '${careerTitle}')">
                <div class="form-row">
                    <div class="form-group">
                        <label>Current Education Level</label>
                        <select name="education_level" required>
                            <option value="">Select your level</option>
                            <option value="10th">10th Class</option>
                            <option value="12th">12th Class</option>
                            <option value="graduation">Graduation</option>
                            <option value="working">Working Professional</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Available Study Time (<label>Available Study Time (per day)</label>
                        <select name="study_hours" required>
                            <option value="">Select hours</option>
                            <option value="1-2">1-2 hours</option>
                            <option value="2-4">2-4 hours</option>
                            <option value="4-6">4-6 hours</option>
                            <option value="6+">6+ hours</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label>Target Timeline</label>
                        <select name="timeline" required>
                            <option value="">Select timeline</option>
                            <option value="3-months">3 Months</option>
                            <option value="6-months">6 Months</option>
                            <option value="1-year">1 Year</option>
                            <option value="2-years">2 Years</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Learning Style</label>
                        <select name="learning_style" required>
                            <option value="">Select style</option>
                            <option value="visual">Visual (Videos, Diagrams)</option>
                            <option value="reading">Reading (Books, Articles)</option>
                            <option value="practical">Hands-on (Projects, Practice)</option>
                            <option value="mixed">Mixed Approach</option>
                        </select>
                    </div>
                </div>

                <div class="form-group">
                    <label>Preferred Study Days</label>
                    <div class="days-selection">
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="monday">
                            <span class="checkmark"></span>
                            Monday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="tuesday">
                            <span class="checkmark"></span>
                            Tuesday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="wednesday">
                            <span class="checkmark"></span>
                            Wednesday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="thursday">
                            <span class="checkmark"></span>
                            Thursday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="friday">
                            <span class="checkmark"></span>
                            Friday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="saturday">
                            <span class="checkmark"></span>
                            Saturday
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" name="study_days" value="sunday">
                            <span class="checkmark"></span>
                            Sunday
                        </label>
                    </div>
                </div>

                <div class="form-group">
                    <label>WhatsApp Number (for reminders)</label>
                    <input type="tel" name="whatsapp" placeholder="+91 9876543210" required>
                </div>

                <button type="submit" class="btn btn-primary btn-full">
                    <span class="btn-text">Create My Study Plan</span>
                    <span class="btn-loading" style="display: none;">
                        <div class="loading"></div>
                    </span>
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

/**
 * Close study plan modal
 */
function closeStudyPlanModal() {
    const modal = document.getElementById('studyPlanModal');
    if (modal) {
        modal.remove();
    }
}

/**
 * Generate personalized study plan
 * @param {Event} event - Form submit event
 * @param {string} careerTitle - Career title
 */
function generateStudyPlan(event, careerTitle) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Get selected study days
    const studyDays = [];
    const dayCheckboxes = form.querySelectorAll('input[name="study_days"]:checked');
    dayCheckboxes.forEach(checkbox => {
        studyDays.push(checkbox.value);
    });
    
    const planData = {
        career: careerTitle,
        education_level: formData.get('education_level'),
        study_hours: formData.get('study_hours'),
        timeline: formData.get('timeline'),
        learning_style: formData.get('learning_style'),
        study_days: studyDays,
        whatsapp: formData.get('whatsapp')
    };
    
    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true);
    
    console.log('Generating study plan:', planData);
    
    // Simulate plan generation
    setTimeout(() => {
        setButtonLoading(submitBtn, false);
        closeStudyPlanModal();
        showGeneratedStudyPlan(planData);
    }, 2000);
}

/**
 * Show generated study plan
 * @param {Object} planData - Study plan data
 */
function showGeneratedStudyPlan(planData) {
    const plan = createStudyPlanContent(planData);
    
    const modal = document.createElement('div');
    modal.className = 'modal modal-large';
    modal.id = 'generatedPlanModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeGeneratedPlanModal()">&times;</span>
            <div class="plan-header">
                <h2>📅 Your Personalized Study Plan</h2>
                <p>For: <strong>${planData.career}</strong> | Timeline: <strong>${planData.timeline}</strong></p>
            </div>
            
            <div class="generated-plan-content">
                ${plan.html}
            </div>

            <div class="plan-actions">
                <h3>📱 Get Your Complete Study Plan</h3>
                <p>Detailed weekly schedule, resources, and daily reminders will be sent to your WhatsApp</p>
                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="sendStudyPlanToWhatsApp('${planData.whatsapp}')">
                        Send to WhatsApp
                    </button>
                    <button class="btn btn-outline" onclick="downloadStudyPlan()">
                        Download PDF
                    </button>
                    <button class="btn btn-outline" onclick="scheduleReminders('${planData.whatsapp}')">
                        Setup Reminders
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('active');
    
    // Save study plan
    APP_STATE.studyPlan = { ...planData, ...plan };
    saveStudyPlan(APP_STATE.studyPlan);
}

/**
 * Create study plan content
 * @param {Object} planData - Plan data
 * @returns {Object} - Generated plan content
 */
function createStudyPlanContent(planData) {
    const timelineWeeks = {
        '3-months': 12,
        '6-months': 24,
        '1-year': 48,
        '2-years': 96
    };
    
    const weeks = timelineWeeks[planData.timeline] || 24;
    const dailyHours = planData.study_hours.split('-')[0] || '2';
    
    const weeklyPlan = generateWeeklyPlan(planData.career, weeks, dailyHours);
    
    return {
        html: `
            <div class="plan-overview">
                <h3>📊 Study Plan Overview</h3>
                <div class="overview-stats">
                    <div class="stat-card">
                        <span class="stat-number">${weeks}</span>
                        <span class="stat-label">Weeks</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-number">${dailyHours}h</span>
                        <span class="stat-label">Daily</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-number">${planData.study_days.length}</span>
                        <span class="stat-label">Days/Week</span>
                    </div>
                </div>
            </div>

            <div class="weekly-breakdown">
                <h3>📋 Weekly Learning Path</h3>
                ${weeklyPlan.map((week, index) => `
                    <div class="week-item">
                        <h4>Week ${index + 1}: ${week.topic}</h4>
                        <div class="week-details">
                            <div class="week-goals">
                                <strong>Goals:</strong> ${week.goals.join(', ')}
                            </div>
                            <div class="week-resources">
                                <strong>Resources:</strong> ${week.resources.join(', ')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="daily-schedule">
                <h3>⏰ Sample Daily Schedule</h3>
                <div class="schedule-grid">
                    ${generateDailySchedule(dailyHours, planData.learning_style)}
                </div>
            </div>
        `,
        weeklyPlan: weeklyPlan,
        totalWeeks: weeks
    };
}

/**
 * Generate weekly study plan
 * @param {string} career - Career name
 * @param {number} weeks - Total weeks
 * @param {string} dailyHours - Daily hours
 * @returns {Array} - Weekly plan array
 */
function generateWeeklyPlan(career, weeks, dailyHours) {
    const careerTopics = {
        'Software Engineer': [
            { topic: 'Programming Fundamentals', goals: ['Learn basic syntax', 'Understand variables', 'Practice loops'], resources: ['Online tutorials', 'Practice problems', 'Code examples'] },
            { topic: 'Data Structures', goals: ['Arrays and Lists', 'Stacks and Queues', 'Trees and Graphs'], resources: ['DSA books', 'Online courses', 'Coding practice'] },
            { topic: 'Algorithms', goals: ['Sorting algorithms', 'Search algorithms', 'Dynamic programming'], resources: ['Algorithm books', 'LeetCode', 'GeeksforGeeks'] },
            { topic: 'Web Development', goals: ['HTML/CSS basics', 'JavaScript fundamentals', 'Framework basics'], resources: ['MDN docs', 'freeCodeCamp', 'Project tutorials'] },
            { topic: 'Database Management', goals: ['SQL basics', 'Database design', 'Query optimization'], resources: ['MySQL tutorials', 'Database books', 'Practice exercises'] },
            { topic: 'Project Development', goals: ['Plan project', 'Implement features', 'Deploy application'], resources: ['GitHub', 'Project ideas', 'Deployment guides'] }
        ]
    };
    
    const topics = careerTopics[career] || careerTopics['Software Engineer'];
    const plan = [];
    
    for (let i = 0; i < Math.min(weeks, topics.length * 4); i++) {
        const topicIndex = Math.floor(i / 4);
        const topic = topics[topicIndex] || topics[topics.length - 1];
        
        plan.push({
            topic: topic.topic,
            goals: topic.goals,
            resources: topic.resources
        });
    }
    
    return plan;
}

/**
 * Generate daily schedule
 * @param {string} hours - Daily hours
 * @param {string} style - Learning style
 * @returns {string} - Schedule HTML
 */
function generateDailySchedule(hours, style) {
    const schedules = {
        '1': ['30 min: Theory', '30 min: Practice'],
        '2': ['45 min: Theory', '45 min: Practice', '30 min: Review'],
        '4': ['1 hour: Theory', '1 hour: Practice', '1 hour: Projects', '1 hour: Review'],
        '6': ['1.5 hours: Theory', '2 hours: Practice', '1.5 hours: Projects', '1 hour: Review']
    };
    
    const schedule = schedules[hours] || schedules['2'];
    
    return schedule.map(item => `
        <div class="schedule-item">
            <span class="schedule-time">${item}</span>
        </div>
    `).join('');
}

/**
 * Close generated plan modal
 */
function closeGeneratedPlanModal() {
    const modal = document.getElementById('generatedPlanModal');
    if (modal) {
        modal.remove();
    }
}

/* ========================================
   STUDY TOOLS FUNCTIONALITY
======================================== */

/**
 * Initialize study tools
 */
function initializeStudyTools() {
    console.log('Study tools initialized');
}

/**
 * Open study tool
 * @param {string} toolName - Name of the tool to open
 */
function openTool(toolName) {
    const tools = {
        'study-planner': () => openStudyPlannerTool(),
        'career-calendar': () => openCareerCalendarTool(),
        'progress-tracker': () => openProgressTrackerTool(),
        'college-finder': () => openCollegeFinderTool(),
        'skills-test': () => openSkillsTestTool(),
        'project-ideas': () => openProjectIdeasTool()
    };
    
    const toolFunction = tools[toolName];
    if (toolFunction) {
        toolFunction();
    } else {
        showToast('This tool is coming soon! 🚀', 'info');
    }
}

/**
 * Open study planner tool
 */
function openStudyPlannerTool() {
    const modal = document.createElement('div');
    modal.className = 'modal modal-large';
    modal.id = 'studyPlannerToolModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeToolModal('studyPlannerToolModal')">&times;</span>
            <div class="tool-header">
                <h2>📅 Smart Study Planner</h2>
                <p>Create AI-powered study schedules based on your goals and available time</p>
            </div>
            
            <div class="tool-content">
                <form class="study-planner-form" onsubmit="createStudySchedule(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Subject/Topic</label>
                            <input type="text" name="subject" placeholder="e.g., Mathematics, Physics" required>
                        </div>
                        <div class="form-group">
                            <label>Target Exam Date</label>
                            <input type="date" name="exam_date" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>Current Level</label>
                            <select name="current_level" required>
                                <option value="">Select level</option>
                                <option value="beginner">Beginner (0-30%)</option>
                                <option value="intermediate">Intermediate (30-60%)</option>
                                <option value="advanced">Advanced (60%+)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Daily Study Time</label>
                            <select name="daily_time" required>
                                <option value="">Select time</option>
                                <option value="30">30 minutes</option>
                                <option value="60">1 hour</option>
                                <option value="120">2 hours</option>
                                <option value="180">3 hours</option>
                            </select>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-full">
                        <span class="btn-text">Generate Study Plan</span>
                        <span class="btn-loading" style="display: none;">
                            <div class="loading"></div>
                        </span>
                    </button>
                </form>
                
                <div id="generatedSchedule" class="generated-schedule" style="display: none;">
                    <!-- Generated schedule will appear here -->
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

/**
 * Open career calendar tool
 */
function openCareerCalendarTool() {
    const currentYear = new Date().getFullYear();
    const importantDates = getImportantDates(currentYear);
    
    const modal = document.createElement('div');
    modal.className = 'modal modal-large';
    modal.id = 'careerCalendarModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeToolModal('careerCalendarModal')">&times;</span>
            <div class="tool-header">
                <h2>📅 Career Timeline Calendar ${currentYear}</h2>
                <p>Important dates for exams, admissions, and scholarships</p>
            </div>
            
            <div class="calendar-content">
                <div class="calendar-filters">
                    <button class="filter-btn active" data-filter="all">All Events</button>
                    <button class="filter-btn" data-filter="exams">Exams</button>
                    <button class="filter-btn" data-filter="admissions">Admissions</button>
                    <button class="filter-btn" data-filter="scholarships">Scholarships</button>
                </div>
                
                <div class="events-list">
                    ${importantDates.map(event => `
                        <div class="event-item" data-category="${event.category}">
                            <div class="event-date">
                                <span class="event-month">${event.month}</span>
                                <span class="event-day">${event.day}</span>
                            </div>
                            <div class="event-details">
                                <h4>${event.title}</h4>
                                <p>${event.description}</p>
                                <div class="event-tags">
                                    <span class="event-tag ${event.category}">${event.category}</span>
                                    ${event.priority === 'high' ? '<span class="priority-tag">High Priority</span>' : ''}
                                </div>
                            </div>
                            <div class="event-actions">
                                <button class="btn btn-outline btn-small" onclick="setReminder('${event.id}')">
                                    📱 Set Reminder
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.classList.add('active');
    
    // Add filter functionality
    const filterBtns = modal.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const filter = e.target.dataset.filter;
            const events = modal.querySelectorAll('.event-item');
            
            events.forEach(event => {
                if (filter === 'all' || event.dataset.category === filter) {
                    event.style.display = 'flex';
                } else {
                    event.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Get important dates for career calendar
 * @param {number} year - Current year
 * @returns {Array} - Array of important dates
 */
function getImportantDates(year) {
    return [
        {
            id: 'jee-main-jan',
            month: 'JAN',
            day: '24-31',
            title: 'JEE Main January Session',
            description: 'Joint Entrance Examination for Engineering',
            category: 'exams',
            priority: 'high'
        },
        {
            id: 'neet-registration',
            month: 'FEB',
            day: '15-28',
            title: 'NEET Registration',
            description: 'National Eligibility cum Entrance Test registration',
            category: 'admissions',
            priority: 'high'
        },
        {
            id: 'board-exams',
            month: 'MAR',
            day: '1-30',
            title: '12th Board Exams',
            description: 'CBSE/State Board final examinations',
            category: 'exams',
            priority: 'high'
        },
        {
            id: 'jee-main-april',
            month: 'APR',
            day: '6-12',
            title: 'JEE Main April Session',
            description: 'Second session of JEE Main',
            category: 'exams',
            priority: 'high'
        },
        {
            id: 'neet-exam',
            month: 'MAY',
            day: '5',
            title: 'NEET Exam',
            description: 'Medical entrance examination',
            category: 'exams',
            priority: 'high'
        },
        {
            id: 'jee-advanced',
            month: 'MAY',
            day: '26',
            title: 'JEE Advanced',
            description: 'IIT entrance examination',
            category: 'exams',
            priority: 'high'
        },
        {
            id: 'scholarship-apply',
            month: 'JUN',
            day: '1-30',
            title: 'Merit Scholarships Application',
            description: 'Various government and private scholarships',
            category: 'scholarships',
            priority: 'medium'
        }
    ];
}

/**
 * Set reminder for important dates
 * @param {string} eventId - Event ID
 */
function setReminder(eventId) {
    showToast('📱 Reminder set! You will receive WhatsApp notification before the date.', 'success');
    console.log('Setting reminder for event:', eventId);
}

/**
 * Close tool modal
 * @param {string} modalId - Modal ID to close
 */
function closeToolModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.remove();
    }
}

/* ========================================
   FORM HANDLING & VALIDATION
======================================== */

/**
 * Initialize form validation
 */
function initializeFormValidation() {
    // Add real-time validation to all form inputs
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

/**
 * Handle guidance request form submission
 * @param {Event} event - Form submit event
 */
function submitGuidanceRequest(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Get contact preferences
    const contactPrefs = [];
    const whatsappPref = form.querySelector('input[name="contact_whatsapp"]');
    const emailPref = form.querySelector('input[name="contact_email"]');
    const callPref = form.querySelector('input[name="contact_call"]');
    
    if (whatsappPref && whatsappPref.checked) contactPrefs.push('whatsapp');
    if (emailPref && emailPref.checked) contactPrefs.push('email');
    if (callPref && callPref.checked) contactPrefs.push('call');
    
    data.contact_preferences = contactPrefs;
    
    // Validate form
    if (!validateGuidanceForm(form)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true);
    
    console.log('Guidance request submitted:', data);
    
    // Simulate API call
    setTimeout(() => {
        handleGuidanceRequestSuccess(form, data);
        setButtonLoading(submitBtn, false);
    }, CONFIG.apiSimulationDelay);
}

/**
 * Handle successful guidance request
 * @param {HTMLFormElement} form - Form element
 * @param {Object} data - Form data
 */
function handleGuidanceRequestSuccess(form, data) {
    showToast('🎯 Request submitted! Our counselors will contact you within 24 hours.', 'success');
    form.reset();
    clearFormErrors(form);
    
    // Show follow-up message
    setTimeout(() => {
        const message = `Hi! I submitted a career guidance request on CareerCompass. My name is ${data.name} and I need help with ${data.guidance_type}.`;
        const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
        
        showToast(`💬 For immediate help, contact us on WhatsApp!`, 'info');
        
        // Add WhatsApp button to toast
        const toast = document.getElementById('toast');
        if (toast) {
            const whatsappBtn = document.createElement('button');
            whatsappBtn.className = 'btn btn-primary btn-small';
            whatsappBtn.textContent = 'Open WhatsApp';
            whatsappBtn.onclick = () => window.open(whatsappUrl, '_blank');
            toast.querySelector('.toast-content').appendChild(whatsappBtn);
        }
    }, 3000);
    
    console.log('Guidance request processed successfully');
}

/**
 * Validate guidance form
 * @param {HTMLFormElement} form - Form to validate
 * @returns {boolean} - Validation result
 */
function validateGuidanceForm(form) {
    clearFormErrors(form);
    let isValid = true;
    
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Check if at least one contact preference is selected
    const contactPrefs = form.querySelectorAll('input[name^="contact_"]:checked');
    if (contactPrefs.length === 0) {
        const prefsContainer = form.querySelector('.contact-preferences');
        if (prefsContainer) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'field-error';
            errorMsg.textContent = 'Please select at least one contact method';
            errorMsg.style.cssText = 'color: var(--error); font-size: 0.8rem; margin-top: 0.5rem;';
            prefsContainer.appendChild(errorMsg);
        }
        isValid = false;
    }
    
    return isValid;
}

/**
 * Validate career test form
 * @param {HTMLFormElement} form - Form to validate
 * @returns {boolean} - Validation result
 */
function validateCareerTestForm(form) {
    clearFormErrors(form);
    let isValid = true;
    
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    return isValid;
}

/* ========================================
   NAVIGATION & PAGE FUNCTIONALITY
======================================== */

/**
 * Initialize navigation
 */
function initializeNavigation() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', handleAnchorClick);
    });
    
    // Header scroll effects
    window.addEventListener('scroll', throttle(handleHeaderScroll, 16));
}

/**
 * Handle anchor link clicks
 * @param {Event} e - Click event
 */
function handleAnchorClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    scrollToElement(targetId);
}

/**
 * Handle header styling on scroll
 */
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.backdropFilter = 'blur(25px)';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.8)';
        header.style.backdropFilter = 'blur(20px)';
    }
}

/* ========================================
   AUTHENTICATION SYSTEM
======================================== */

/**
 * Handle authentication form submission
 * @param {Event} event - Form submit event
 * @param {string} authType - 'signin' or 'signup'
 */
function handleAuth(event, authType) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Validate form
    if (!validateAuthForm(form, authType)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true);
    APP_STATE.isLoading = true;
    
    console.log(`${authType} attempt:`, data);
    
    // Simulate API call
    setTimeout(() => {
        handleAuthSuccess(authType, data);
        setButtonLoading(submitBtn, false);
        APP_STATE.isLoading = false;
    }, CONFIG.apiSimulationDelay);
}

/**
 * Handle successful authentication
 * @param {string} authType - Authentication type
 * @param {Object} userData - User data
 */
function handleAuthSuccess(authType, userData) {
    // Set user state
    APP_STATE.currentUser = {
        name: userData.fullname || userData.firstname + ' ' + userData.lastname || userData.email.split('@')[0],
        email: userData.email,
        phone: userData.phone,
        education_level: userData.education_level,
        city: userData.city,
        userType: 'student',
        loginTime: new Date()
    };
    
    // Show success message
    const message = authType === 'signin' 
        ? `Welcome back, ${APP_STATE.currentUser.name}! 🎯` 
        : `Welcome to CareerCompass, ${APP_STATE.currentUser.name}! 🚀`;
    
    showToast(message, 'success');
    
    // Close modal
    closeModal(authType);
    
    // Update UI for logged-in user
    updateUIForLoggedInUser();
    
    // Save user state
    saveUserState();
    
    // Show personalized welcome message
    setTimeout(() => {
        if (authType === 'signup') {
            showToast('🎯 Take our free career test to get personalized guidance!', 'info');
        } else {
            showToast('📚 Check out your personalized study plans and progress!', 'info');
        }
    }, 2000);
    
    console.log('Authentication successful:', APP_STATE.currentUser);
}

/**
 * Update UI elements for logged-in user
 */
function updateUIForLoggedInUser() {
    const authButtons = document.querySelector('.auth-buttons');
    if (authButtons && APP_STATE.currentUser) {
        authButtons.innerHTML = `
            <div class="user-menu">
                <span class="user-greeting">Hello, ${APP_STATE.currentUser.name.split(' ')[0]}!</span>
                <button class="btn btn-outline" onclick="showUserDashboard()">Dashboard</button>
                <button class="btn btn-outline" onclick="handleLogout()">Logout</button>
            </div>
        `;
    }
}

/**
 * Show user dashboard
 */
function showUserDashboard() {
    showToast('🚀 Dashboard feature coming soon! For now, explore our free tools.', 'info');
}

/**
 * Handle user logout
 */
function handleLogout() {
    APP_STATE.currentUser = null;
    
    // Reset auth buttons
    const authButtons = document.querySelector('.auth-buttons');
    if (authButtons) {
        authButtons.innerHTML = `
            <button class="btn btn-outline" onclick="openModal('signin')">Student Login</button>
            <button class="btn btn-primary" onclick="openModal('signup')">Join Free</button>
        `;
    }
    
    showToast('You have been logged out successfully! 👋', 'info');
    clearUserState();
    console.log('User logged out');
}

/* ========================================
   DATA PERSISTENCE FUNCTIONS
======================================== */

/**
 * Save user state to localStorage
 */
function saveUserState() {
    try {
        localStorage.setItem('careercompass_user', JSON.stringify(APP_STATE.currentUser));
    } catch (error) {
        console.warn('Failed to save user state:', error);
    }
}

/**
 * Load user state from localStorage
 */
function loadUserState() {
    try {
        const savedUser = localStorage.getItem('careercompass_user');
        if (savedUser) {
            APP_STATE.currentUser = JSON.parse(savedUser);
            updateUIForLoggedInUser();
            console.log('User state loaded:', APP_STATE.currentUser);
        }
    } catch (error) {
        console.warn('Failed to load user state:', error);
    }
}

/**
 * Clear user state from localStorage
 */
function clearUserState() {
    try {
        localStorage.removeItem('careercompass_user');
    } catch (error) {
        console.warn('Failed to clear user state:', error);
    }
}

/**
 * Save career test results
 * @param {Object} results - Test results
 */
function saveCareerTestResults(results) {
    try {
        localStorage.setItem('careercompass_test_results', JSON.stringify(results));
        console.log('Career test results saved');
    } catch (error) {
        console.warn('Failed to save test results:', error);
    }
}

/**
 * Save study plan
 * @param {Object} plan - Study plan
 */
function saveStudyPlan(plan) {
    try {
        localStorage.setItem('careercompass_study_plan', JSON.stringify(plan));
        console.log('Study plan saved');
    } catch (error) {
        console.warn('Failed to save study plan:', error);
    }
}

/* ========================================
   WHATSAPP & COMMUNICATION FUNCTIONS
======================================== */

/**
 * Send career test results to WhatsApp
 * @param {Object} results - Test results
 */
function sendCareerTestResults(results) {
    if (!APP_STATE.careerTestData || !APP_STATE.careerTestData.phone) {
        console.warn('No phone number available for sending results');
        return;
    }
    
    const message = createCareerTestMessage(results);
    console.log('Would send career test results via WhatsApp:', message);
    
    // In real implementation, this would integrate with WhatsApp Business API
    showToast('📱 Career test results will be sent to your WhatsApp within 30 minutes!', 'success');
}

/**
 * Create career test WhatsApp message
 * @param {Object} results - Test results
 * @returns {string} - Formatted message
 */
function createCareerTestMessage(results) {
    const topCareers = results.recommendations.careers.slice(0, 3);
    
    return `
🎯 CareerCompass - Your Career Test Results

Hello ${APP_STATE.careerTestData.name}!

Based on your assessment, here are your top career matches:

${topCareers.map((career, index) => 
    `${index + 1}. ${career.name}
    💰 Salary: ${career.salary}
    📈 Demand: ${career.demand}
    📝 ${career.description}
    `).join('\n')}

🏫 Recommended Colleges:
${results.recommendations.colleges.slice(0, 3).join(', ')}

🛠️ Skills to Develop:
${results.recommendations.skills.join(', ')}

📚 Suggested Courses:
${results.recommendations.courses.slice(0, 2).join(', ')}

📧 Detailed report with study plans and college guidance will be emailed to you.

Need personal guidance? Reply to this message! 💬
    `.trim();
}

/**
 * Send study plan to WhatsApp
 * @param {string} phoneNumber - Phone number
 */
function sendStudyPlanToWhatsApp(phoneNumber) {
    showToast('📱 Complete study plan with daily reminders will be sent to your WhatsApp!', 'success');
    
    // Close modal
    closeGeneratedPlanModal();
    
    // Show follow-up
    setTimeout(() => {
        const message = `Hi! I just created my study plan on CareerCompass and would like to receive it on WhatsApp. My number is ${phoneNumber}`;
        const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
        
        showToast('💬 You can also contact us directly for instant delivery!', 'info');
        
        // Add WhatsApp button
        setTimeout(() => {
            const confirmBtn = confirm('Open WhatsApp to get your study plan now?');
            if (confirmBtn) {
                window.open(whatsappUrl, '_blank');
            }
        }, 1000);
    }, 2000);
}

/**
 * Schedule study reminders
 * @param {string} phoneNumber - Phone number
 */
function scheduleReminders(phoneNumber) {
    showToast('🔔 Daily study reminders have been scheduled for your WhatsApp!', 'success');
    console.log('Scheduling reminders for:', phoneNumber);
}

/* ========================================
   MODAL SYSTEM
======================================== */

function initializeModals() {
    // Close modal when clicking outside
    window.addEventListener('click', handleModalOutsideClick);
    
    // Handle escape key
    document.addEventListener('keydown', handleEscapeKey);
}

/**
 * Open modal
 * @param {string} modalType - Modal type
 */
function openModal(modalType) {
    const modal = document.getElementById(modalType + 'Modal');
    
    if (modal) {
        // Prevent body scrolling
        document.body.style.overflow = 'hidden';
        
        // Show modal
        modal.classList.add('active');
        APP_STATE.activeModal = modalType;
        
        // Focus first input after animation
        setTimeout(() => {
            const firstInput = modal.querySelector('input[type="email"], input[type="text"]');
            if (firstInput) {
                firstInput.focus();
            }
        }, CONFIG.animationDuration);
        
        console.log(`${modalType} modal opened`);
    }
}

/**
 * Close modal
 * @param {string} modalType - Modal type
 */
function closeModal(modalType) {
    const modal = document.getElementById(modalType + 'Modal');
    
    if (modal) {
        modal.classList.remove('active');
        APP_STATE.activeModal = null;
        document.body.style.overflow = 'auto';
        
        // Reset form
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
            clearFormErrors(form);
        }
        
        console.log(`${modalType} modal closed`);
    }
}

/**
 * Switch between modals
 * @param {string} targetType - Target modal type
 */
function switchModal(targetType) {
    closeModal('signin');
    closeModal('signup');
    
    setTimeout(() => {
        openModal(targetType);
    }, 100);
}

/**
 * Handle clicking outside modal
 * @param {Event} event - Click event
 */
function handleModalOutsideClick(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal && modal.classList.contains('active')) {
            const modalType = modal.id.replace('Modal', '');
            closeModal(modalType);
        }
    });
}

/**
 * Handle escape key to close modals
 * @param {Event} event - Keyboard event
 */
function handleEscapeKey(event) {
    if (event.key === 'Escape' && APP_STATE.activeModal) {
        closeModal(APP_STATE.activeModal);
    }
}

/* ========================================
   FORM VALIDATION HELPERS
======================================== */

/**
 * Validate individual form field
 * @param {Event} event - Blur event
 */
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Clear previous errors
    clearFieldError({ target: field });
    
    // Skip empty optional fields
    if (!field.required && value === '') {
        return;
    }
    
    // Field-specific validation
    switch (field.type) {
        case 'email':
            if (!isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
            }
            break;
            
        case 'tel':
            if (!isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
            }
            break;
            
        case 'password':
            if (field.name === 'password' && value.length < 6) {
                showFieldError(field, 'Password must be at least 6 characters');
            } else if (field.name === 'confirmPassword') {
                const passwordField = field.form.querySelector('input[name="password"]');
                if (passwordField && value !== passwordField.value) {
                    showFieldError(field, 'Passwords do not match');
                }
            }
            break;
            
        case 'text':
            if ((field.name.includes('name') || field.name.includes('Name')) && value.length < 2) {
                showFieldError(field, 'Please enter at least 2 characters');
            }
            break;
            
        case 'number':
            if (field.name === 'age') {
                const age = parseInt(value);
                if (age < 14 || age > 30) {
                    showFieldError(field, 'Age should be between 14 and 30');
                }
            }
            break;
    }
    
    // Textarea validation
    if (field.tagName === 'TEXTAREA' && field.name === 'message' && value.length < 10) {
        showFieldError(field, 'Please enter at least 10 characters');
    }
}

/**
 * Show error message for form field
 * @param {HTMLElement} field - Input field
 * @param {string} message - Error message
 */
function showFieldError(field, message) {
    clearFieldError({ target: field });
    
    // Add error styling
    field.classList.add('error');
    field.style.borderColor = 'var(--error)';
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: var(--error);
        font-size: 0.8rem;
        margin-top: 0.25rem;
        animation: fadeIn 0.3s ease;
    `;
    
    field.parentNode.appendChild(errorDiv);
}

/**
 * Clear error message from form field
 * @param {Event} event - Input event
 */
function clearFieldError(event) {
    const field = event.target;
    
    // Remove error styling
    field.classList.remove('error');
    field.style.borderColor = '';
    
    // Remove error message
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

/**
 * Clear all form errors
 * @param {HTMLFormElement} form - Form element
 */
function clearFormErrors(form) {
    const errorElements = form.querySelectorAll('.field-error');
    const errorFields = form.querySelectorAll('.error');
    
    errorElements.forEach(el => el.remove());
    errorFields.forEach(field => {
        field.classList.remove('error');
        field.style.borderColor = '';
    });
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Validation result
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - Validation result
 */
function isValidPhone(phone) {
    const phoneRegex = /^(\+91|91)?[6789]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
}

/**
 * Validate authentication form
 * @param {HTMLFormElement} form - Form to validate
 * @param {string} authType - Authentication type
 * @returns {boolean} - Validation result
 */
function validateAuthForm(form, authType) {
    clearFormErrors(form);
    let isValid = true;
    
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            // Run specific validations
            const event = { target: field };
            validateField(event);
            
            // Check if error was added
            if (field.classList.contains('error')) {
                isValid = false;
            }
        }
    });
    
    return isValid;
}

/* ========================================
   BUTTON LOADING STATES
======================================== */

/**
 * Set button loading state
 * @param {HTMLButtonElement} button - Button element
 * @param {boolean} isLoading - Loading state
 */
function setButtonLoading(button, isLoading) {
    if (!button) return;
    
    const textSpan = button.querySelector('.btn-text');
    const loadingSpan = button.querySelector('.btn-loading');
    
    if (isLoading) {
        button.disabled = true;
        button.style.opacity = '0.7';
        if (textSpan) textSpan.style.display = 'none';
        if (loadingSpan) {
            loadingSpan.style.display = 'flex';
        } else {
            // Create loading element if it doesn't exist
            button.innerHTML = '<div class="loading"></div>';
        }
    } else {
        button.disabled = false;
        button.style.opacity = '1';
        if (textSpan) textSpan.style.display = 'block';
        if (loadingSpan) loadingSpan.style.display = 'none';
    }
}

/* ========================================
   TOAST NOTIFICATION SYSTEM
======================================== */

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Toast type ('success', 'error', 'warning', 'info')
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    // Set content
    const icon = getToastIcon(type);
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    if (toastIcon) toastIcon.textContent = icon;
    if (toastMessage) toastMessage.textContent = message;
    
    // Set type
    toast.className = `toast ${type}`;
    
    // Show toast
    toast.classList.add('show');
    
    // Auto-hide after duration
    setTimeout(() => {
        hideToast();
    }, CONFIG.toastDuration);
    
    console.log(`Toast: ${type} - ${message}`);
}

/**
 * Hide toast notification
 */
function hideToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.remove('show');
    }
}

/**
 * Get icon for toast type
 * @param {string} type - Toast type
 * @returns {string} - Icon character
 */
function getToastIcon(type) {
    const icons = {
        success: '✓',
        error: '✗', 
        warning: '⚠',
        info: 'ℹ'
    };
    return icons[type] || icons.info;
}

/* ========================================
   SCROLL EFFECTS & ANIMATIONS
======================================== */

function initializeScrollEffects() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(handleScrollAnimation, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.mission-card, .process-step, .career-card, .guidance-content, .tool-card, .story-card, .reason-card'
    );
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
}

/**
 * Handle scroll-based animations
 * @param {IntersectionObserverEntry[]} entries - Observed elements
 */
function handleScrollAnimation(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}

/* ========================================
   UTILITY FUNCTIONS
======================================== */

/**
 * Throttle function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* ========================================
   INITIALIZATION ON LOAD
======================================== */

// Load user state on page load
window.addEventListener('load', function() {
    loadUserState();
    
    console.log(`CareerCompass ${APP_STATE.currentPage} page loaded successfully!`);
});

/* ========================================
   ERROR HANDLING
======================================== */

// Global error handler
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    showToast('Something went wrong. Please try again.', 'error');
});

// Promise rejection handler
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showToast('An error occurred. Please refresh the page.', 'error');
    event.preventDefault();
});

/* ========================================
   DEVELOPMENT HELPERS
======================================== */

// Development mode helpers
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // Expose globals for debugging
    window.APP_STATE = APP_STATE;
    window.showToast = showToast;
    window.CONFIG = CONFIG;
    
    console.log('🚀 CareerCompass Development Mode');
    console.log('Available globals: APP_STATE, showToast, CONFIG');
}

console.log('✅ CareerCompass Platform JavaScript loaded successfully!');
/* ==========================================
   ABOUT PAGE FUNCTIONS - Add to end of script.js
   ========================================== */

// About Page Initialization
function initializeAboutPage() {
    if (!document.body.classList.contains('about-page')) return;
    
    // Initialize all about page components
    initScrollAnimations();
    initCounterAnimations();
    initTeamInteractions();
    initContactForm();
    initFloatingElements();
    initTimelineAnimations();
    
    console.log('About page initialized successfully');
}

// Scroll Reveal Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Trigger counter animation if element has counter
                if (entry.target.classList.contains('stat-card')) {
                    animateCounter(entry.target);
                }
                
                // Add stagger animation delay
                const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.2}s`;
            }
        });
    }, observerOptions);

    // Add scroll reveal to elements
    const scrollElements = document.querySelectorAll('.story-point, .team-member, .value-card, .timeline-item, .stat-card');
    scrollElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// Counter Animation
function animateCounter(element) {
    const numberElement = element.querySelector('.stat-number');
    if (!numberElement || numberElement.dataset.animated) return;
    
    const finalNumber = numberElement.textContent;
    const numericValue = parseInt(finalNumber.replace(/[^\d]/g, ''));
    const duration = 2000; // 2 seconds
    const increment = numericValue / (duration / 16);
    let currentNumber = 0;
    
    numberElement.dataset.animated = 'true';
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= numericValue) {
            numberElement.textContent = finalNumber;
            clearInterval(timer);
        } else {
            const displayNumber = Math.floor(currentNumber);
            if (finalNumber.includes('%')) {
                numberElement.textContent = displayNumber + '%';
            } else if (finalNumber.includes('+')) {
                numberElement.textContent = displayNumber.toLocaleString() + '+';
            } else {
                numberElement.textContent = displayNumber.toLocaleString();
            }
        }
    }, 16);
}

// Team Member Interactions
function initTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Social links interaction
        const socialLinks = member.querySelectorAll('.social-links a');
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('Social link clicked! (Demo mode)', 'info');
            });
        });
    });
}

// Contact Form Handling
function initContactForm() {
    const contactMethods = document.querySelectorAll('.contact-method');
    
    contactMethods.forEach(method => {
        method.addEventListener('click', function() {
            const methodType = this.querySelector('h3').textContent;
            handleContactMethod(methodType, this);
        });
    });
}

function handleContactMethod(type, element) {
    // Add click animation
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = 'translateY(-5px)';
    }, 100);
    
    switch(type) {
        case 'WhatsApp Support':
            window.open('https://wa.me/919876543210?text=Hi, I need career guidance', '_blank');
            showToast('Opening WhatsApp...', 'success');
            break;
        case 'Email Guidance':
            window.location.href = 'mailto:support@careercompass.com?subject=Career Guidance Request';
            showToast('Opening email client...', 'success');
            break;
        case 'Phone Consultation':
            showToast('Call us at +91-9876543210', 'info');
            break;
        case 'Live Chat':
            openChatModal();
            break;
        default:
            showToast('Contact method selected!', 'info');
    }
}

// Floating Elements Animation
function initFloatingElements() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add random delay to create natural floating effect
        card.style.animationDelay = `${index * 2}s`;
        
        // Add hover interaction
        card.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'translateY(-10px) scale(1.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
        });
    });
}

// Timeline Animations
function initTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('timeline-reveal');
                
                // Animate the dot
                const dot = entry.target.querySelector('.timeline-dot');
                if (dot) {
                    setTimeout(() => {
                        dot.style.transform = 'scale(1.5)';
                        dot.style.background = '#ffd700';
                        setTimeout(() => {
                            dot.style.transform = 'scale(1)';
                            dot.style.background = '#667eea';
                        }, 300);
                    }, 200);
                }
            }
        });
    }, { threshold: 0.3 });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// Toast Notification System
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(toast)) {
            toast.remove();
        }
    }, 5000);
}

function getToastIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    return icons[type] || 'fa-info-circle';
}

// Chat Modal
function openChatModal() {
    const modalHTML = `
        <div class="chat-modal-overlay" id="chatModal">
            <div class="chat-modal">
                <div class="chat-header">
                    <h3>Live Chat Support</h3>
                    <button class="chat-close" onclick="closeChatModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="chat-content">
                    <div class="chat-messages" id="chatMessages">
                        <div class="chat-message bot-message">
                            <div class="message-avatar">
                                <i class="fas fa-robot"></i>
                            </div>
                            <div class="message-content">
                                <p>Hello! I'm here to help you with your career questions. How can I assist you today?</p>
                                <span class="message-time">Just now</span>
                            </div>
                        </div>
                    </div>
                    <div class="chat-input-area">
                        <input type="text" id="chatInput" placeholder="Type your message..." onkeypress="handleChatKeypress(event)">
                        <button onclick="sendChatMessage()" class="send-btn">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="chat-quick-options">
                    <button onclick="sendQuickMessage('career guidance')" class="quick-btn">Career Guidance</button>
                    <button onclick="sendQuickMessage('college selection')" class="quick-btn">College Selection</button>
                    <button onclick="sendQuickMessage('study plan')" class="quick-btn">Study Plan</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.getElementById('chatInput').focus();
}

function closeChatModal() {
    const modal = document.getElementById('chatModal');
    if (modal) {
        modal.remove();
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const responses = [
            "That's a great question! Let me help you with that.",
            "I understand your concern. Here's what I suggest...",
            "Based on your query, I recommend exploring these options:",
            "Thanks for reaching out! I'll connect you with our career counselor."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'bot');
    }, 1000);
}

function sendQuickMessage(message) {
    addChatMessage(`I need help with ${message}`, 'user');
    
    setTimeout(() => {
        let response = '';
        switch(message) {
            case 'career guidance':
                response = 'Great! I can help you explore different career paths. What\'s your educational background?';
                break;
            case 'college selection':
                response = 'I\'ll help you find the best colleges for your field. Which stream are you interested in?';
                break;
            case 'study plan':
                response = 'Let\'s create a personalized study plan for you. What are your goals?';
                break;
            default:
                response = 'I\'m here to help! Please tell me more about what you need.';
        }
        addChatMessage(response, 'bot');
    }, 800);
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender}-message`;
    
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageElement.innerHTML = `
        <div class="message-avatar">
            <i class="fas ${sender === 'user' ? 'fa-user' : 'fa-robot'}"></i>
        </div>
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Add Dynamic Styles for About Page
function addAboutPageStyles() {
    const styles = `
        <style>
        /* Toast Notifications */
        .toast {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 10px;
            padding: 1rem 1.5rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 1rem;
            z-index: 10000;
            min-width: 300px;
            animation: slideInRight 0.3s ease;
        }
        
        .toast-success { border-left: 4px solid #2ecc71; }
        .toast-error { border-left: 4px solid #e74c3c; }
        .toast-warning { border-left: 4px solid #f39c12; }
        .toast-info { border-left: 4px solid #3498db; }
        
        .toast-content {
            display: flex;
            align-items: center;
            gap: 1rem;
            flex: 1;
        }
        
        .toast-close {
            background: none;
            border: none;
            cursor: pointer;
            color: #636e72;
            font-size: 1.2rem;
        }
        
        /* Chat Modal */
        .chat-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .chat-modal {
            background: white;
            border-radius: 20px;
            width: 90%;
            max-width: 500px;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            animation: slideUp 0.3s ease;
        }
        
        .chat-header {
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border-radius: 20px 20px 0 0;
        }
        
        .chat-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 1.5rem;
        }
        
        .chat-messages {
            flex: 1;
            padding: 1rem;
            overflow-y: auto;
            max-height: 300px;
        }
        
        .chat-message {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        
        .message-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #667eea;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            flex-shrink: 0;
        }
        
        .user-message .message-avatar {
            background: #2ecc71;
        }
        
        .message-content {
            flex: 1;
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 15px;
        }
        
        .user-message .message-content {
            background: #667eea;
            color: white;
        }
        
        .message-time {
            font-size: 0.8rem;
            opacity: 0.7;
            margin-top: 0.5rem;
            display: block;
        }
        
        .chat-input-area {
            padding: 1rem;
            border-top: 1px solid #eee;
            display: flex;
            gap: 1rem;
        }
        
        .chat-input-area input {
            flex: 1;
            border: 2px solid #e0e6ed;
            border-radius: 25px;
            padding: 0.8rem 1.5rem;
            outline: none;
            transition: border-color 0.3s ease;
        }
        
        .chat-input-area input:focus {
            border-color: #667eea;
        }
        
        .send-btn {
            background: #667eea;
            border: none;
            border-radius: 50%;
            width: 45px;
            height: 45px;
            color: white;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .send-btn:hover {
            background: #5a67d8;
            transform: scale(1.1);
        }
        
        .chat-quick-options {
            padding: 1rem;
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            border-top: 1px solid #eee;
        }
        
        .quick-btn {
            padding: 0.5rem 1rem;
            background: #f8f9fa;
            border: 1px solid #ddd;
            border-radius: 20px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
        }
        
        .quick-btn:hover {
            background: #667eea;
            color: white;
            border-color: #667eea;
        }
        
        /* Scroll Animations */
        .scroll-reveal {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.8s ease;
        }
        
        .scroll-reveal.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        
        .timeline-reveal {
            animation: slideInLeft 0.8s ease forwards;
        }
        
        /* Animation Keyframes */
        @keyframes slideInRight {
            from { transform: translateX(300px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideInLeft {
            from { transform: translateX(-50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        /* Mobile Responsiveness */
        @media (max-width: 768px) {
            .chat-modal {
                width: 95%;
                max-height: 90vh;
            }
            
            .toast {
                min-width: 250px;
                right: 10px;
                top: 10px;
            }
        }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', styles);
}

// Initialize About Page Styles
addAboutPageStyles();

// Update main initialization to include about page
document.addEventListener('DOMContentLoaded', function() {
    // Check if it's about page and initialize
    if (document.body.classList.contains('about-page')) {
        initializeAboutPage();
    }
    
    // Initialize common functions for all pages
    initializeCommonFunctions();
});

// Export functions for external use
window.AboutPageUtils = {
    showToast,
    openChatModal,
    closeChatModal,
    sendChatMessage,
    animateCounter,
    initializeAboutPage
};

console.log('About page JavaScript loaded successfully!');
// Blog Page JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeBlogPage();
});

// Blog data structure
const blogData = {
    articles: [
        {
            id: 'featured',
            title: 'Complete Guide: How to Choose Right Career After 12th',
            excerpt: 'Discover the step-by-step process to identify your strengths, explore career options, and make informed decisions about your future.',
            category: 'career-planning',
            readTime: '8 min read',
            views: '2.5K',
            author: 'Rahul Sharma',
            date: 'December 15, 2024',
            featured: true,
            popularity: 95
        },
        {
            id: 'study-techniques',
            title: '10 Proven Study Techniques for Better Results',
            excerpt: 'Discover scientifically-backed study methods that can improve your retention and understanding...',
            category: 'study-tips',
            readTime: '5 min read',
            views: '1.8K',
            author: 'Priya Singh',
            date: 'December 12, 2024',
            popularity: 88
        },
        {
            id: 'engineering-vs-medical',
            title: 'Engineering vs Medical: Which Path is Right for You?',
            excerpt: 'Compare these popular career paths based on interests, skills, job prospects, and salary potential...',
            category: 'career-planning',
            readTime: '7 min read',
            views: '3.2K',
            author: 'Dr. Amit Kumar',
            date: 'December 10, 2024',
            popularity: 92
        },
        {
            id: 'top-engineering-colleges',
            title: 'Top 10 Engineering Colleges in India 2024',
            excerpt: 'Complete ranking of best engineering colleges with admission criteria, fees, and placement records...',
            category: 'college-admission',
            readTime: '6 min read',
            views: '4.1K',
            author: 'Sanjay Gupta',
            date: 'December 8, 2024',
            popularity: 96
        },
        // Additional articles data would continue here...
    ],
    
    categories: {
        'all': { name: 'All Articles', count: 45 },
        'study-tips': { name: 'Study Tips', count: 12 },
        'career-planning': { name: 'Career Planning', count: 15 },
        'college-admission': { name: 'College Admission', count: 10 },
        'exam-preparation': { name: 'Exam Preparation', count: 8 }
    }
};

function initializeBlogPage() {
    // Initialize all blog functionality
    initSearchFunctionality();
    initCategoryFilters();
    initSortFunctionality();
    initLoadMore();
    initNewsletterSubscription();
    initScrollAnimations();
    initMobileMenu();
    
    // Load initial articles
    displayArticles();
    updateCategoryCounts();
    
    console.log('Blog page initialized successfully');
}

// Search Functionality
function initSearchFunctionality() {
    const searchInput = document.getElementById('blogSearch');
    if (searchInput) {
        // Real-time search with debouncing
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performSearch(this.value.trim());
            }, 300);
        });
        
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(this.value.trim());
            }
        });
    }
}

function performSearch(query) {
    const articlesGrid = document.getElementById('articlesGrid');
    if (!query) {
        displayArticles();
        return;
    }
    
    // Show loading state
    articlesGrid.classList.add('loading');
    
    // Simulate search delay
    setTimeout(() => {
        const searchResults = blogData.articles.filter(article => {
            return article.title.toLowerCase().includes(query.toLowerCase()) ||
                   article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
                   article.category.toLowerCase().includes(query.toLowerCase());
        });
        
        displayFilteredArticles(searchResults);
        articlesGrid.classList.remove('loading');
        
        // Show search results message
        showSearchResults(query, searchResults.length);
    }, 500);
}

function searchBlogs() {
    const searchInput = document.getElementById('blogSearch');
    const query = searchInput.value.trim();
    if (query) {
        performSearch(query);
    }
}

function showSearchResults(query, count) {
    // Remove existing search message
    const existingMessage = document.querySelector('.search-results-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create search results message
    const message = document.createElement('div');
    message.className = 'search-results-message';
    message.innerHTML = `
        <div class="search-message">
            <h3>Search Results for "${query}"</h3>
            <p>Found ${count} article${count !== 1 ? 's' : ''}</p>
            <button onclick="clearSearch()" class="clear-search-btn">
                <i class="fas fa-times"></i> Clear Search
            </button>
        </div>
    `;
    
    const articlesSection = document.querySelector('.articles-section .container');
    articlesSection.insertBefore(message, document.getElementById('articlesGrid'));
}

function clearSearch() {
    const searchInput = document.getElementById('blogSearch');
    searchInput.value = '';
    displayArticles();
    
    const searchMessage = document.querySelector('.search-results-message');
    if (searchMessage) {
        searchMessage.remove();
    }
}

// Category Filtering
function initCategoryFilters() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterArticles(category);
        });
    });
}

function filterArticles(category) {
    // Update active category
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.classList.remove('active');
        if (card.dataset.category === category) {
            card.classList.add('active');
        }
    });
    
    // Filter and display articles
    const articlesGrid = document.getElementById('articlesGrid');
    articlesGrid.classList.add('loading');
    
    setTimeout(() => {
        let filteredArticles;
        if (category === 'all') {
            filteredArticles = blogData.articles;
        } else {
            filteredArticles = blogData.articles.filter(article => 
                article.category === category
            );
        }
        
        displayFilteredArticles(filteredArticles);
        articlesGrid.classList.remove('loading');
    }, 300);
}

// Sort Functionality
function initSortFunctionality() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortArticles(this.value);
        });
    }
}

function sortArticles(sortBy = 'latest') {
    const articlesGrid = document.getElementById('articlesGrid');
    articlesGrid.classList.add('loading');
    
    setTimeout(() => {
        let sortedArticles = [...blogData.articles];
        
        switch(sortBy) {
            case 'popular':
                sortedArticles.sort((a, b) => b.popularity - a.popularity);
                break;
            case 'trending':
                sortedArticles.sort((a, b) => {
                    const aViews = parseInt(a.views.replace(/[K]/g, '')) * 1000;
                    const bViews = parseInt(b.views.replace(/[K]/g, '')) * 1000;
                    return bViews - aViews;
                });
                break;
            case 'latest':
            default:
                sortedArticles.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
        }
        
        displayFilteredArticles(sortedArticles);
        articlesGrid.classList.remove('loading');
    }, 300);
}

// Display Articles
function displayArticles() {
    displayFilteredArticles(blogData.articles);
}

function displayFilteredArticles(articles) {
    const articlesGrid = document.getElementById('articlesGrid');
    if (!articlesGrid) return;
    
    // Clear existing articles
    articlesGrid.innerHTML = '';
    
    if (articles.length === 0) {
        articlesGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No Articles Found</h3>
                <p>Try adjusting your search terms or browse different categories.</p>
                <button onclick="clearSearch()" class="clear-search-btn">
                    View All Articles
                </button>
            </div>
        `;
        return;
    }
    
    //  Display articles with animation delay
    // articles.forEach((article, index) => {
    //     const articleElement = createArticleElement(article);
    //     articleElement.style.animationDelay = `${index * 0.1}s`;
    //     articleElement.classList.);
}