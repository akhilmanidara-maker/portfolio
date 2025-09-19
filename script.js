// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Chat functionality
class ChatBot {
    constructor() {
        this.responses = {
            // Professional responses about Dara Akhil's experience
            'experience': "I have 11 years of experience in product management, regulatory compliance, and technology solutions. I've worked extensively on EU Tax compliance, Anti Money Laundering, and KYC frameworks. Currently, I'm a Principal Product Manager at Amazon EU SARL leading EU & UK Tax compliance platforms with a team of 2 PMs and 30 Engineers.",
            
            'skills': "My core expertise includes Product Strategy, Regulatory Compliance, EU Tax Regulations, Anti Money Laundering, KYC, Product Lifecycle Management, and Agentic AI. I'm particularly strong in managing large-scale platform enhancements and leading multicultural teams across global stakeholders.",
            
            'projects': "Some of my notable projects include leading the VOEC Program that de-risked Amazon under VOEC legislation (mitigating $100sMM financial risk), developing the Compliance Reporting Engine (RGE) that scales to 110K filings monthly, and implementing Agentic AI initiatives saving >$100sMM annually. I also led the launch of Spain's first Amazon Non-Sort site MAD6 with best accuracy among SEU FCs.",
            
            'education': "I have a Post-Graduation Diploma in Management from IIM Calcutta (2016) with a CGPA of 7.22/9, ranking in the top 9% of my class. I also have a B.Tech in Electronics and Communication from NIT Warangal (2012) with a CGPA of 8.96/10. I was nominated as an international exchange student to LSM, Belgium during my MBA.",
            
            'contact': "You can reach me at akhilmanidara@gmail.com or call me at +352 691 303 899. I'm also available on LinkedIn. I'm always open to discussing new opportunities, especially in product management, regulatory compliance, or AI initiatives!",
            
            'background': "I'm passionate about solving complex business and compliance challenges through scalable technology solutions. My journey started in engineering at Qualcomm and Cypress Semiconductor, then moved to product management at Amazon. I'm also an active member of the LGBTQIA+ community and support Amazon's Glamazon affinity group, mentoring other Product Managers.",
            
            'amazon': "I've been at Amazon for over 8 years across different roles - from Vendor Manager in India to Principal Product Manager in Luxembourg. I've worked on supply chain optimization, seller compliance, and now lead EU Tax compliance platforms. I've delivered projects worth >$100MM in cost savings and managed platforms handling >10BB USD business.",
            
            'compliance': "I specialize in regulatory compliance, particularly EU Tax regulations, VOEC, DAC7, Anti Money Laundering, and KYC frameworks. I work closely with EU authorities to simplify technological requirements and ensure Amazon and our sellers remain compliant with evolving regulations.",
            
            'ai': "I'm currently developing and implementing Agentic AI initiatives to optimize manual compliance processes. These AI solutions are saving Amazon >$100sMM annually by automating complex regulatory workflows and reducing manual operations.",
            
            'leadership': "I lead a team of 2 Product Managers and 30 Engineers, and regularly collaborate with senior leadership across multiple SVP organizations. I also mentor several Product Managers to improve their technical and functional skills. As an active member of Glamazon, I support LGBTQIA+ representation at Amazon.",
            
            'goals': "I'm focused on continuing to drive innovation in regulatory compliance and AI automation. I'm particularly interested in expanding Agentic AI applications and building scalable solutions for complex regulatory challenges across global markets.",
            
            'default': "That's an interesting question! I'd love to tell you more about my experience in product management, regulatory compliance, or my journey at Amazon. You can ask me about my skills, projects, education, AI initiatives, or how to get in touch. What would you like to know?"
        };
        
        this.initializeChat();
    }
    
    initializeChat() {
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendButton');
        const chatMessages = document.getElementById('chatMessages');
        
        // Send message on button click
        sendButton.addEventListener('click', () => {
            this.sendMessage();
        });
        
        // Send message on Enter key
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }
    
    sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (message === '') return;
        
        // Add user message
        this.addMessage(message, 'user');
        
        // Clear input
        chatInput.value = '';
        
        // Generate and add bot response
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 500);
    }
    
    addMessage(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = message;
        
        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Create keyword scoring system for better matching
        const keywordScores = {
            'experience': 0,
            'skills': 0,
            'projects': 0,
            'education': 0,
            'contact': 0,
            'background': 0,
            'amazon': 0,
            'compliance': 0,
            'ai': 0,
            'leadership': 0,
            'goals': 0,
            'greeting': 0
        };
        
        // Score each category based on keywords
        // Experience keywords
        if (lowerMessage.includes('experience') || lowerMessage.includes('career') || lowerMessage.includes('years')) {
            keywordScores.experience += 3;
        }
        if (lowerMessage.includes('work') || lowerMessage.includes('job') || lowerMessage.includes('role')) {
            keywordScores.experience += 2;
        }
        
        // Skills keywords
        if (lowerMessage.includes('skill') || lowerMessage.includes('expertise') || lowerMessage.includes('good at')) {
            keywordScores.skills += 3;
        }
        if (lowerMessage.includes('technology') || lowerMessage.includes('tech') || lowerMessage.includes('know')) {
            keywordScores.skills += 2;
        }
        
        // Projects keywords
        if (lowerMessage.includes('project') || lowerMessage.includes('portfolio') || lowerMessage.includes('built')) {
            keywordScores.projects += 3;
        }
        if (lowerMessage.includes('achievement') || lowerMessage.includes('accomplished') || lowerMessage.includes('created')) {
            keywordScores.projects += 2;
        }
        
        // Education keywords
        if (lowerMessage.includes('education') || lowerMessage.includes('iim') || lowerMessage.includes('nit') || lowerMessage.includes('degree')) {
            keywordScores.education += 3;
        }
        if (lowerMessage.includes('study') || lowerMessage.includes('school') || lowerMessage.includes('college') || lowerMessage.includes('university')) {
            keywordScores.education += 2;
        }
        
        // Contact keywords
        if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone') || lowerMessage.includes('reach')) {
            keywordScores.contact += 3;
        }
        if (lowerMessage.includes('hire') || lowerMessage.includes('opportunity') || lowerMessage.includes('connect')) {
            keywordScores.contact += 2;
        }
        
        // Background keywords
        if (lowerMessage.includes('background') || lowerMessage.includes('story') || lowerMessage.includes('journey')) {
            keywordScores.background += 3;
        }
        if (lowerMessage.includes('about') || lowerMessage.includes('personal') || lowerMessage.includes('tell me')) {
            keywordScores.background += 2;
        }
        
        // Amazon keywords
        if (lowerMessage.includes('amazon') || lowerMessage.includes('aws') || lowerMessage.includes('seller')) {
            keywordScores.amazon += 3;
        }
        if (lowerMessage.includes('luxembourg') || lowerMessage.includes('ecommerce') || lowerMessage.includes('fulfillment')) {
            keywordScores.amazon += 2;
        }
        
        // Compliance keywords
        if (lowerMessage.includes('compliance') || lowerMessage.includes('regulation') || lowerMessage.includes('voec')) {
            keywordScores.compliance += 3;
        }
        if (lowerMessage.includes('tax') || lowerMessage.includes('kyc') || lowerMessage.includes('aml') || lowerMessage.includes('legal')) {
            keywordScores.compliance += 2;
        }
        
        // AI keywords
        if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence') || lowerMessage.includes('agentic')) {
            keywordScores.ai += 3;
        }
        if (lowerMessage.includes('automation') || lowerMessage.includes('machine learning') || lowerMessage.includes('ml')) {
            keywordScores.ai += 2;
        }
        
        // Leadership keywords
        if (lowerMessage.includes('leadership') || lowerMessage.includes('team') || lowerMessage.includes('manage')) {
            keywordScores.leadership += 3;
        }
        if (lowerMessage.includes('mentor') || lowerMessage.includes('lead') || lowerMessage.includes('people')) {
            keywordScores.leadership += 2;
        }
        
        // Goals keywords
        if (lowerMessage.includes('goal') || lowerMessage.includes('future') || lowerMessage.includes('next')) {
            keywordScores.goals += 3;
        }
        if (lowerMessage.includes('looking') || lowerMessage.includes('plan') || lowerMessage.includes('want')) {
            keywordScores.goals += 2;
        }
        
        // Greeting keywords
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            keywordScores.greeting += 3;
        }
        
        // Find the highest scoring category
        const maxScore = Math.max(...Object.values(keywordScores));
        
        // If no keywords matched well, return default
        if (maxScore === 0) {
            return this.responses.default;
        }
        
        // Return response for highest scoring category
        const topCategory = Object.keys(keywordScores).find(key => keywordScores[key] === maxScore);
        
        switch (topCategory) {
            case 'experience':
                return this.responses.experience;
            case 'skills':
                return this.responses.skills;
            case 'projects':
                return this.responses.projects;
            case 'education':
                return this.responses.education;
            case 'contact':
                return this.responses.contact;
            case 'background':
                return this.responses.background;
            case 'amazon':
                return this.responses.amazon;
            case 'compliance':
                return this.responses.compliance;
            case 'ai':
                return this.responses.ai;
            case 'leadership':
                return this.responses.leadership;
            case 'goals':
                return this.responses.goals;
            case 'greeting':
                return "Hello! Great to meet you. I'm an AI representation of Dara Akhil Manikanta. Feel free to ask me about my experience at Amazon, regulatory compliance expertise, AI initiatives, or anything else you'd like to know!";
            default:
                return this.responses.default;
        }
    }
}

// Initialize chat when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ChatBot();
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Add animation on scroll for timeline items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe timeline items and project cards
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const projectCards = document.querySelectorAll('.project-card');
    
    [...timelineItems, ...projectCards].forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});