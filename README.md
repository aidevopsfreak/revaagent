# DeloAI - Enterprise IT Assistant

<div align="center">
  <img src="https://img.shields.io/badge/DeloAI-Enterprise%20IT%20Assistant-blue?style=for-the-badge&logo=microsoft" alt="DeloAI">
  <img src="https://img.shields.io/badge/Microsoft-Fluent%20UI-0078d4?style=for-the-badge&logo=microsoft" alt="Fluent UI">
  <img src="https://img.shields.io/badge/Azure-OpenAI-00BCF2?style=for-the-badge&logo=microsoft-azure" alt="Azure OpenAI">
</div>

## 🎯 Purpose

DeloAI is an intelligent enterprise IT assistant powered by Azure OpenAI, designed to streamline IT support operations and enhance productivity within organizations. The chatbot serves as a first-line support agent, helping employees with common IT issues, company resource navigation, and productivity tool guidance while reducing the workload on IT helpdesk teams.

## 🎥 Demo Video

https://github.com/user-attachments/assets/DeloAI-Demo.mp4

> **Watch DeloAI in Action!** 🎬  
> See how DeloAI streamlines IT support with its intuitive interface and intelligent responses. The demo showcases real-world scenarios including troubleshooting, policy inquiries, and productivity assistance.

## 🚀 What DeloAI Can Do

### 💼 IT Support & Troubleshooting
- **Password Management** - Guide users through password reset procedures
- **Network Issues** - Diagnose and resolve connectivity problems
- **Software Installation** - Step-by-step installation guides for approved software
- **Hardware Troubleshooting** - Basic hardware diagnostic assistance
- **VPN Setup** - Configuration help for remote access

### 🏢 Company Resources
- **Knowledge Base Access** - Instant access to company documentation
- **Policy Information** - HR policies, IT guidelines, and procedures
- **Contact Directory** - Quick access to department contacts and escalation paths
- **System Status** - Real-time information about system availability

### ⚡ Productivity Tools
- **Microsoft Office Support** - Tips and troubleshooting for Office 365
- **Collaboration Tools** - Teams, SharePoint, and OneDrive assistance  
- **Process Automation** - Guidance on workflow optimization
- **Training Resources** - Links to relevant training materials and tutorials

### 🔒 Security & Compliance
- **Security Best Practices** - Guidance on cybersecurity protocols
- **Compliance Requirements** - Information about regulatory compliance
- **Incident Reporting** - How to report security incidents
- **Access Management** - Understanding user permissions and access levels

## 🏗️ Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        A[React Frontend<br/>Microsoft Fluent UI]
    end
    
    subgraph "API Gateway"
        B[Express.js Server<br/>Port 3001]
    end
    
    subgraph "AI Services"
        C[Azure OpenAI<br/>GPT-4 Mini]
    end
    
    subgraph "Database Layer (Future)"
        D[(SQL Server<br/>Chat History)]
        E[(SQL Server<br/>Knowledge Base)]
        F[(SQL Server<br/>User Analytics)]
    end
    
    subgraph "External Services (Future)"
        G[Active Directory<br/>Authentication]
        H[SharePoint<br/>Documents]
        I[Service Desk<br/>Ticket System]
    end
    
    A -->|HTTP/WebSocket| B
    B -->|REST API| C
    B -.->|Future Integration| D
    B -.->|Future Integration| E
    B -.->|Future Integration| F
    B -.->|Future SSO| G
    B -.->|Future Integration| H
    B -.->|Future Integration| I
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fff3e0
    style F fill:#fff3e0
    style G fill:#fce4ec
    style H fill:#fce4ec
    style I fill:#fce4ec
```

## 🛠️ Technical Stack

### Frontend
- **Framework**: React 18.2+ with TypeScript
- **UI Library**: Microsoft Fluent UI Design System
- **Styling**: Custom CSS with Fluent UI tokens
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Build Tool**: Create React App (Webpack)
- **Port**: 3000 (Development)

### Backend  
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **AI Integration**: Azure OpenAI SDK
- **Environment**: dotenv for configuration
- **CORS**: Cross-origin resource sharing enabled
- **Port**: 3001 (API Server)

### AI & Cloud Services
- **AI Model**: Azure OpenAI GPT-4 Mini (o4-mini)
- **API Version**: 2025-01-01-preview
- **Deployment**: Azure OpenAI Service
- **Authentication**: API Key based

### Database (Future Implementation)
```sql
-- Chat Sessions Table
CREATE TABLE ChatSessions (
    SessionId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId NVARCHAR(255) NOT NULL,
    StartTime DATETIME2 DEFAULT GETDATE(),
    EndTime DATETIME2,
    Status NVARCHAR(50) DEFAULT 'Active'
);

-- Messages Table
CREATE TABLE Messages (
    MessageId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    SessionId UNIQUEIDENTIFIER FOREIGN KEY REFERENCES ChatSessions(SessionId),
    MessageText NVARCHAR(MAX) NOT NULL,
    Sender NVARCHAR(10) CHECK (Sender IN ('user', 'ai')),
    Timestamp DATETIME2 DEFAULT GETDATE(),
    TokensUsed INT
);

-- Knowledge Base Table
CREATE TABLE KnowledgeBase (
    ArticleId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    Title NVARCHAR(255) NOT NULL,
    Content NVARCHAR(MAX) NOT NULL,
    Category NVARCHAR(100),
    Tags NVARCHAR(500),
    CreatedDate DATETIME2 DEFAULT GETDATE(),
    UpdatedDate DATETIME2 DEFAULT GETDATE(),
    IsActive BIT DEFAULT 1
);

-- User Analytics Table
CREATE TABLE UserAnalytics (
    AnalyticsId UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
    UserId NVARCHAR(255) NOT NULL,
    SessionCount INT DEFAULT 0,
    TotalMessages INT DEFAULT 0,
    LastActive DATETIME2,
    CommonQueries NVARCHAR(MAX)
);
```

## 📁 Project Structure

```
DeloAI/
├── 📁 frontend/                 # React Frontend Application
│   ├── 📁 public/              # Static assets
│   │   ├── index.html          # Main HTML template
│   │   ├── manifest.json       # PWA manifest
│   │   └── robots.txt          # SEO robots file
│   ├── 📁 src/                 # Source code
│   │   ├── App.tsx             # Main React component
│   │   ├── App.css             # Component styles
│   │   ├── index.tsx           # React entry point
│   │   ├── index.css           # Global Fluent UI styles
│   │   └── react-app-env.d.ts  # TypeScript definitions
│   ├── package.json            # Frontend dependencies
│   ├── tsconfig.json           # TypeScript configuration
│   └── README.md               # Frontend documentation
├── 📁 src/                     # Backend Source Code
│   ├── server.ts               # Express API server
│   └── index.ts                # Standalone Azure OpenAI client
├── 📁 dist/                    # Compiled JavaScript output
├── 📁 .github/                 # GitHub configuration
│   └── copilot-instructions.md # AI assistant instructions
├── 📁 .vscode/                 # VS Code configuration
│   └── tasks.json             # Build tasks
├── package.json                # Backend dependencies
├── tsconfig.json              # Backend TypeScript config
├── .env                       # Environment variables (local)
├── .env.example               # Environment template
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** 9.0 or higher  
- **Azure OpenAI** service with API key
- **Git** for version control

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd DeloAI
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit .env with your Azure OpenAI credentials
   AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
   AZURE_OPENAI_API_KEY=your-api-key-here
   ```

5. **Build the TypeScript backend**
   ```bash
   npm run build
   ```

### Running the Application

#### Development Mode (Recommended)

1. **Start the backend server** (Terminal 1)
   ```bash
   npm run dev:server
   ```
   🌐 Backend runs on: `http://localhost:3001`

2. **Start the frontend** (Terminal 2)  
   ```bash
   cd frontend
   npm start
   ```
   🌐 Frontend runs on: `http://localhost:3000`

#### Production Mode

1. **Build and start backend**
   ```bash
   npm run build
   npm run server
   ```

2. **Build and serve frontend**
   ```bash
   cd frontend
   npm run build
   # Serve the build folder with your preferred static server
   ```

### Available Scripts

#### Backend Scripts
```bash
npm run build        # Compile TypeScript to JavaScript
npm start           # Run compiled JavaScript (index.js)  
npm run server      # Run compiled server (server.js)
npm run dev         # Run index.ts with ts-node
npm run dev:server  # Run server.ts with ts-node (API mode)
npm run clean       # Clean dist directory
```

#### Frontend Scripts  
```bash
npm start           # Start development server
npm run build       # Build for production
npm test           # Run test suite
npm run eject      # Eject from Create React App (irreversible)
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `AZURE_OPENAI_ENDPOINT` | Your Azure OpenAI resource endpoint | `https://siaiva.openai.azure.com/` | ✅ |
| `AZURE_OPENAI_API_KEY` | Azure OpenAI API key | `<REPLACE_WITH_YOUR_KEY>` | ✅ |
| `PORT` | Backend server port | `3001` | ❌ |

### Azure OpenAI Configuration

- **API Version**: `2025-01-01-preview`
- **Model Deployment**: `o4-mini`
- **Max Completion Tokens**: `1000` (configurable)
- **System Prompt**: Professional IT assistant persona

## 📊 API Documentation

### Chat Endpoint

**POST** `/api/chat`

Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "How do I reset my password?"
}
```

**Response:**
```json
{
  "response": "To reset your password, follow these steps: 1. Go to the login page..."
}
```

**Error Response:**
```json
{
  "error": "Message is required"
}
```

### Health Check

**GET** `/api/health`

Check server status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-11-04T10:30:00.000Z"
}
```

## ❓ Frequently Asked Questions (FAQ)

### General Questions

**Q: What is DeloAI?**
A: DeloAI is an enterprise IT assistant chatbot powered by Azure OpenAI, designed to help employees with IT support, company resources, and productivity tools.

**Q: Is DeloAI secure for enterprise use?**
A: Yes, DeloAI uses Azure OpenAI which complies with enterprise security standards. All conversations can be logged and monitored as per company policies.

**Q: Can DeloAI replace our IT helpdesk?**  
A: DeloAI is designed to complement, not replace, your IT team. It handles common queries and escalates complex issues to human agents.

### Technical Questions

**Q: What browsers are supported?**
A: DeloAI supports all modern browsers including Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+.

**Q: Can I customize the AI responses?**
A: Yes, you can modify the system prompt in `src/server.ts` to customize the AI's behavior and knowledge domain.

**Q: How do I add more knowledge to the chatbot?**
A: Currently, knowledge comes from the AI model's training. Future versions will include a knowledge base integration for company-specific information.

**Q: Is there a mobile app?**
A: Currently, DeloAI is a web application optimized for mobile browsers. Native mobile apps may be considered for future releases.

### Deployment Questions

**Q: How do I deploy DeloAI to production?**
A: You can deploy to any Node.js hosting platform (Azure App Service, AWS, Heroku). See the deployment section for detailed instructions.

**Q: What are the system requirements?**
A: Minimum 2GB RAM, 10GB storage. For production: 4GB RAM, load balancer recommended for high traffic.

**Q: How do I monitor usage and costs?**
A: Monitor Azure OpenAI usage through the Azure portal. Consider implementing request logging and rate limiting for cost control.

## 🚀 Future Enhancements

### Phase 2 - Database Integration
- [ ] SQL Server integration for chat history
- [ ] User session management
- [ ] Analytics and reporting dashboard
- [ ] Knowledge base management system

### Phase 3 - Enterprise Features  
- [ ] Active Directory SSO integration
- [ ] SharePoint document integration
- [ ] Service desk ticket creation
- [ ] Multi-language support

### Phase 4 - Advanced AI Features
- [ ] Document analysis and Q&A
- [ ] Voice interaction capabilities  
- [ ] Proactive issue detection
- [ ] Automated workflow suggestions

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain Microsoft Fluent UI design consistency
- Write unit tests for new features
- Update documentation for API changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help
- 📧 **Email Support**: [support@company.com](mailto:support@company.com)
- 💬 **Live Chat**: Available during business hours
- 📞 **Phone**: +1-555-IT-HELP (1-555-484-3571)
- 🎫 **Ticket System**: [Submit a ticket](https://helpdesk.company.com)

### Troubleshooting

**Backend Server Won't Start**
```bash
# Check if port 3001 is available
netstat -an | grep 3001

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Frontend Won't Load**
```bash
# Clear React cache
cd frontend
rm -rf node_modules/.cache
npm start
```

**Azure OpenAI Connection Issues**
- Verify API key and endpoint in `.env`
- Check Azure OpenAI service status
- Ensure deployment name matches configuration

## 📈 Monitoring & Analytics

### Key Metrics to Track
- **Response Time**: Average AI response latency
- **User Satisfaction**: Feedback scores and ratings
- **Resolution Rate**: Issues resolved without escalation
- **Usage Patterns**: Peak hours and common queries
- **Cost Optimization**: Token usage and API costs

### Logging
```typescript
// Example logging configuration
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'deloai.log' }),
    new winston.transports.Console()
  ]
});
```

---

<div align="center">
  <p>Built with ❤️ for Enterprise IT Teams</p>
  <p>© 2025 DeloAI - Enterprise IT Assistant</p>
</div>