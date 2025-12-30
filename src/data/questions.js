



const questions = [
  {
    id: 1,
    category: "AI Agents",
    question:
      "Universal Containers (UC) would like to implement the Sales Development Representative (SDR) Agent. Which channel consideration should UC be aware of while implementing it?",
    options: {
      A: "SDR Agent must be deployed in the Messaging channel.",
      B: "SDR Agent only works in the Email channel.",
      C: "SDR Agent must also be deployed on the company website.",
    },
    correctAnswer: "A",
    explanation:
      "The SDR Agent is designed for real-time engagement and must be deployed in the Messaging channel.",
  },

  {
    id: 2,
    category: "AI Agents",
    question:
      "A customer service representative needs to cancel and rebook flights and review Knowledge articles. Which Agentforce capability helps accomplish this?",
    options: {
      A: "Invoke a flow to create a Knowledge article",
      B: "Execute tasks using available actions while answering questions using Knowledge articles",
      C: "Generate Knowledge articles using agent prompts",
    },
    correctAnswer: "B",
    explanation:
      "Agentforce allows execution of actions while grounding responses in existing Knowledge articles.",
  },

  {
    id: 3,
    category: "AI Agents",
    question:
      "After an agent-customer conversation, which additional information does Einstein Work Summaries generate apart from the summary?",
    options: {
      A: "Sentiment analysis and emotion detection",
      B: "Draft survey request email",
      C: "Issue and resolution",
    },
    correctAnswer: "C",
    explanation:
      "Einstein Work Summaries populate Issue and Resolution fields.",
  },

  {
    id: 4,
    category: "AI Agents",
    question:
      "Universal Containers needs to restrict refund actions so only customers with Active account status can initiate refunds. How should this be enforced deterministically?",
    options: {
      A: "Use prompt instructions",
      B: "Use context variables with conditional filters",
      C: "Explain rules at topic level",
    },
    correctAnswer: "B",
    explanation:
      "Context variables with filters provide deterministic enforcement.",
  },

  {
    id: 5,
    category: "AI Agents",
    question:
      "Which hyperparameter adjusts the balance between consistency and randomness in Einstein Studio?",
    options: {
      A: "Presence Penalty",
      B: "Variability",
      C: "Temperature",
    },
    correctAnswer: "C",
    explanation: "Temperature controls randomness in model output.",
  },

  {
    id: 6,
    category: "AI Agents",
    question:
      "Which search type should be used to retrieve exact clause numbers from structured legal documents?",
    options: {
      A: "Keyword search",
      B: "Hybrid search",
      C: "Semantic search",
    },
    correctAnswer: "A",
    explanation: "Keyword search ensures exact deterministic matches.",
  },

  {
    id: 7,
    category: "AI Agents",
    question:
      "What is the purpose of action instructions when creating a custom Agentforce action?",
    options: {
      A: "Guide the reasoning engine on when to use an action",
      B: "Set the LLM temperature",
      C: "Explain the action to users",
    },
    correctAnswer: "A",
    explanation:
      "Action instructions guide the reasoning engine’s action selection.",
  },

  {
    id: 8,
    category: "AI Agents",
    question:
      "What best describes the data preparation process in Data Cloud for retrievers?",
    options: {
      A: "Real-time ingestion without preprocessing",
      B: "Aggregating structured datasets for governance",
      C: "Loading, chunking, vectorizing, and storing content",
    },
    correctAnswer: "C",
    explanation: "Data is chunked, vectorized, and stored for AI retrieval.",
  },

  {
    id: 9,
    category: "AI Agents",
    question:
      "Which Salesforce feature provides generative AI replies based on Knowledge articles during chats?",
    options: {
      A: "Einstein Reply Recommendations",
      B: "Einstein Service Replies",
      C: "Einstein Grounding",
    },
    correctAnswer: "B",
    explanation: "Einstein Service Replies generate grounded responses.",
  },

  {
    id: 10,
    category: "AI Agents",
    question:
      "Which feature analyzes voice and video calls for competitor mentions and coaching insights?",
    options: {
      A: "Call Summaries",
      B: "Einstein Sales Insights",
      C: "Call Explorer",
    },
    correctAnswer: "C",
    explanation: "Call Explorer provides deep call analytics.",
  },

  {
    id: 11,
    category: "AI Agents",
    question:
      "Which prompt template best follows Salesforce prompt design best practices?",
    options: {
      A: "Template with role, task, context, constraints, and format",
      B: "Template without strict constraints",
      C: "Narrative-style template",
    },
    correctAnswer: "A",
    explanation: "RTCCF structure is Salesforce best practice.",
  },

  {
    id: 12,
    category: "AI Agents",
    question:
      "Which object stores the conversation transcript between customer and agent?",
    options: {
      A: "Messaging End User",
      B: "Messaging Session",
      C: "Case",
    },
    correctAnswer: "B",
    explanation: "Messaging Session stores full conversation history.",
  },

  {
    id: 13,
    category: "AI Agents",
    question: "How does an Agent respond when it cannot understand a request?",
    options: {
      A: "Preconfigured action message",
      B: "Ask the user to rephrase",
      C: "Generated error message",
    },
    correctAnswer: "B",
    explanation: "Agents default to a friendly retry prompt.",
  },

  {
    id: 14,
    category: "AI Agents",
    question:
      "Which retrieval strategy best balances precision and contextual disambiguation?",
    options: {
      A: "Hybrid search",
      B: "Semantic search",
      C: "Keyword search",
    },
    correctAnswer: "A",
    explanation: "Hybrid search combines precision and context.",
  },

  {
    id: 15,
    category: "AI Agents",
    question: "How does Agent handle user requests in Salesforce?",
    options: {
      A: "Triggers a flow only",
      B: "Performs HTTP callouts",
      C: "Uses LLMs to generate responses",
    },
    correctAnswer: "C",
    explanation: "Agent analyzes input and uses LLMs internally.",
  },

  {
    id: 16,
    category: "Prompt Engineering",
    question: "How can Data Cloud web activity be used in a prompt template?",
    options: {
      A: "Call prompt directly from Data Cloud",
      B: "Use related list grounding on Contact",
      C: "Pass all activity records manually",
    },
    correctAnswer: "B",
    explanation: "Related list grounding is the supported method.",
  },

  {
    id: 17,
    category: "AI Agents",
    question:
      "Which Model Builder use case aligns with reducing customer contract cancellations?",
    options: {
      A: "Product recommendation prediction",
      B: "Customer churn prediction",
      C: "Contract renewal date prediction",
    },
    correctAnswer: "B",
    explanation: "Churn prediction enables proactive retention.",
  },

  {
    id: 18,
    category: "AI Agents",
    question:
      "What is the purpose of applying filters in a custom retriever configuration?",
    options: {
      A: "Narrow search results using conditions",
      B: "Encrypt sensitive data",
      C: "Summarize documents",
    },
    correctAnswer: "A",
    explanation: "Filters refine retrieval relevance.",
  },

  {
    id: 19,
    category: "AI Agents",
    question:
      "What expected output should be specified in Agentforce Testing Center?",
    options: {
      A: "Expected Topic API Name",
      B: "Expected Flow API Name",
      C: "Expected Prompt Template Name",
    },
    correctAnswer: "A",
    explanation: "Topic API Name validates intent classification.",
  },

  {
    id: 20,
    category: "Prompt Engineering",
    question:
      "Which Einstein Trust Layer feature merges Salesforce data securely into prompts?",
    options: {
      A: "Data masking",
      B: "Dynamic grounding with secure data retrieval",
      C: "Zero-data retention policy",
    },
    correctAnswer: "B",
    explanation: "Dynamic grounding securely merges real-time data.",
  },
  {
    id: 21,
    category: "AI Agents",
    question:
      "Universal Containers (UC) wants to reduce time spent typing prompts and ensure prompt consistency across sales and service teams. Which Salesforce feature should UC use?",
    options: {
      A: "Agent Builder and Action: Query Records",
      B: "Einstein Prompt Builder and Prompt Templates",
      C: "Einstein Recommendation Builder",
    },
    correctAnswer: "B",
    explanation:
      "Einstein Prompt Builder allows reusable prompt templates, reducing repetitive typing and ensuring consistency.",
  },

  {
    id: 22,
    category: "AI Agents",
    question:
      "Coral Cloud Resorts wants to handle frequent customer misspellings of package names in queries. Which approach should be implemented?",
    options: {
      A: "Hybrid search",
      B: "Vector search",
      C: "Keyword search",
    },
    correctAnswer: "B",
    explanation:
      "Vector search handles misspellings and semantic similarity using embeddings.",
  },

  {
    id: 23,
    category: "AI Agents",
    question:
      "A business stakeholder wants to generate summaries using Data Cloud data in Prompt Builder. Which method should be used?",
    options: {
      A: "Access Data Model Objects directly in Flex templates",
      B: "Use Data Cloud related lists and prompt-initiated flows",
      C: "Import data using external APIs",
    },
    correctAnswer: "B",
    explanation:
      "Prompt Builder supports Data Cloud related lists and prompt-initiated flows for grounding.",
  },

  {
    id: 24,
    category: "AI Agents",
    question:
      "What is the main benefit of using Knowledge articles in an Agentforce Data Library?",
    options: {
      A: "Only Knowledge retrievers work across platforms",
      B: "Provides a structured and searchable repository of approved content",
      C: "Knowledge retrievers are faster than default retrievers",
    },
    correctAnswer: "B",
    explanation:
      "Knowledge articles ensure accurate, approved, and searchable information for AI grounding.",
  },

  {
    id: 25,
    category: "AI Agents",
    question:
      "A custom Agent action calls a flow to retrieve real-time order status. What should be considered about the running user's data access?",
    options: {
      A: "Flows must use 'with sharing'",
      B: "Flow data access depends on its runtime configuration",
      C: "Flows always run in system mode",
    },
    correctAnswer: "B",
    explanation:
      "Flow access depends on whether it runs in user or system context, not always system mode.",
  },

  {
    id: 26,
    category: "AI Agents",
    question:
      "Why should Universal Containers consider using Agentforce Sales Agent?",
    options: {
      A: "To track customer interactions only",
      B: "To fully automate the sales process",
      C: "To streamline sales processes and increase conversion rates",
    },
    correctAnswer: "C",
    explanation:
      "Agentforce Sales Agent provides real-time insights and recommendations to boost conversions.",
  },

  {
    id: 27,
    category: "AI Agents",
    question:
      "After creating a Field Generation prompt template, how can it be exposed to users?",
    options: {
      A: "Using a screen flow",
      B: "Associating it with a field on the Lightning page",
      C: "Calling it via an autolaunched flow",
    },
    correctAnswer: "B",
    explanation:
      "Field Generation templates are exposed by associating them with a field on a Lightning Record Page.",
  },

  {
    id: 28,
    category: "AI Agents",
    question: "What is an appropriate use case for Agentforce Sales Agent?",
    options: {
      A: "Using natural language to perform sales tasks with policy enforcement",
      B: "Providing step-by-step data entry guidance",
      C: "Auto-logging emails and messages",
    },
    correctAnswer: "A",
    explanation:
      "Agentforce Sales Agent enables conversational task execution grounded in Salesforce data.",
  },

  {
    id: 29,
    category: "Prompt Engineering",
    question:
      "What preparation is required to use Record Snapshots grounding in a prompt template?",
    options: {
      A: "Configure the page layout of the record",
      B: "Create a field set",
      C: "Enable dynamic forms",
    },
    correctAnswer: "A",
    explanation:
      "Record Snapshots use fields visible on the page layout for grounding.",
  },

  {
    id: 30,
    category: "AI Agents",
    question:
      "How can booking actions be restricted to Premium or Elite members deterministically?",
    options: {
      A: "Validation rules on booking objects",
      B: "Topic instructions with examples",
      C: "Context variables with conditional filters",
    },
    correctAnswer: "C",
    explanation:
      "Context variables with filters enforce deterministic business rules.",
  },

  {
    id: 31,
    category: "AI Agents",
    question: "What is a key reason for implementing Agentforce?",
    options: {
      A: "Improving data cleansing",
      B: "Allowing AI to work without users",
      C: "Streamlining workflows and automating repetitive tasks",
    },
    correctAnswer: "C",
    explanation:
      "Agentforce improves efficiency by automating repetitive processes.",
  },

  {
    id: 32,
    category: "Prompt Engineering",
    question:
      "What does a safety category score of 1 indicate in Einstein Generative Toxicity Scoring?",
    options: {
      A: "Not safe",
      B: "Safe",
      C: "Moderately safe",
    },
    correctAnswer: "B",
    explanation: "A score of 1 indicates the content is safe.",
  },

  {
    id: 33,
    category: "AI Agents",
    question: "How should actions be assigned to an Agent in Agentforce?",
    options: {
      A: "Assign actions to a Topic in Agent Builder",
      B: "Assign actions on the Agent Actions page",
      C: "Assign actions directly in Action Builder",
    },
    correctAnswer: "A",
    explanation: "Actions must be assigned to Topics first in Agent Builder.",
  },

  {
    id: 34,
    category: "AI Agents",
    question:
      "What criteria are used to match similar opportunities in AgentForce for Sales?",
    options: {
      A: "Opportunities created in the last 12 months",
      B: "Closed Won opportunities within the last 12 months",
      C: "Opportunities from the same account",
    },
    correctAnswer: "B",
    explanation:
      "Only Closed Won opportunities within the last 12 months are matched.",
  },

  {
    id: 35,
    category: "AI Agents",
    question:
      "Which Einstein feature provides quick, grounded responses during high-volume chats?",
    options: {
      A: "Einstein Service Replies",
      B: "Einstein Reply Recommendations",
      C: "Einstein Knowledge Recommendations",
    },
    correctAnswer: "A",
    explanation:
      "Einstein Service Replies generate grounded AI responses in chats.",
  },

  {
    id: 36,
    category: "AI Agents",
    question:
      "Which metadata component contains all topics and actions for an Agentforce agent?",
    options: {
      A: "genAiPlannerBundle",
      B: "EinsteinAiPlannerBundle",
      C: "BotBundle",
    },
    correctAnswer: "A",
    explanation:
      "GenAiPlannerBundle is the container for Agentforce agent configuration.",
  },

  {
    id: 37,
    category: "AI Agents",
    question: "Which use case specifically requires Prompt Builder?",
    options: {
      A: "Drafting a support bulletin for product patches",
      B: "Generating agent performance scores",
      C: "Predicting support ticket volume",
    },
    correctAnswer: "A",
    explanation: "Prompt Builder is used for generative content creation.",
  },

  {
    id: 38,
    category: "AI Agents",
    question:
      "Which AI capability should be used to generate personalized, Knowledge-grounded email responses?",
    options: {
      A: "Einstein Email Replies",
      B: "Einstein Service Replies for Email",
      C: "Einstein Generative Service Replies",
    },
    correctAnswer: "B",
    explanation:
      "Einstein Service Replies for Email generates Knowledge-grounded responses.",
  },

  {
    id: 39,
    category: "AI Agents",
    question:
      "In Einstein Trust Layer Toxicity Scoring, what does a score of 1 indicate?",
    options: {
      A: "Least toxic",
      B: "Not toxic",
      C: "Most toxic",
    },
    correctAnswer: "C",
    explanation: "A score of 1 indicates the highest toxicity level.",
  },

  {
    id: 40,
    category: "Prompt Engineering",
    question: "Which requirement necessitates the use of Prompt Builder?",
    options: {
      A: "Creating a draft newsletter for a tradeshow",
      B: "Predicting customer churn",
      C: "Calculating customer lifetime value",
    },
    correctAnswer: "A",
    explanation:
      "Prompt Builder is designed for generative text tasks like newsletters.",
  },
  {
    id: 41,
    category: "Prompt Engineering",
    question:
      "What does it mean when a prompt template version is described as immutable?",
    options: {
      A: "Only the latest version can be activated",
      B: "Every change creates a new version automatically",
      C: "Once activated, the version cannot be modified"
    },
    correctAnswer: "C",
    explanation:
      "An immutable prompt template version cannot be edited once activated, ensuring consistency in production."
  },

  {
    id: 42,
    category: "AI Agents",
    question:
      "Which Agentforce feature enables agents to summarize customer interactions automatically?",
    options: {
      A: "Einstein Conversation Insights",
      B: "Einstein Work Summaries",
      C: "Einstein Service Replies"
    },
    correctAnswer: "B",
    explanation:
      "Einstein Work Summaries automatically generate summaries, issues, and resolutions from conversations."
  },

  {
    id: 43,
    category: "AI Agents",
    question:
      "Which capability allows Agentforce to answer questions using approved Knowledge content?",
    options: {
      A: "Einstein Grounding",
      B: "Knowledge Replies",
      C: "Prompt Templates"
    },
    correctAnswer: "B",
    explanation:
      "Knowledge Replies allow Agentforce to generate responses grounded in approved Knowledge articles."
  },

  {
    id: 44,
    category: "AI Agents",
    question:
      "Which Salesforce object links a Messaging Session to a Case when escalation occurs?",
    options: {
      A: "Messaging End User",
      B: "Messaging Session",
      C: "Case Comment"
    },
    correctAnswer: "B",
    explanation:
      "Messaging Session stores the conversation transcript and links to Cases when escalated."
  },

  {
    id: 45,
    category: "AI Agents",
    question:
      "What is the main advantage of hybrid search in Agentforce retrieval?",
    options: {
      A: "Exact matching only",
      B: "Combines keyword precision with semantic understanding",
      C: "Faster indexing speed"
    },
    correctAnswer: "B",
    explanation:
      "Hybrid search balances precision and contextual relevance using both keyword and semantic techniques."
  },

  {
    id: 46,
    category: "Prompt Engineering",
    question:
      "Which component of a well-designed prompt specifies output structure?",
    options: {
      A: "Role",
      B: "Context",
      C: "Format"
    },
    correctAnswer: "C",
    explanation:
      "Format defines how the output should be structured, such as bullet points or numbered steps."
  },

  {
    id: 47,
    category: "AI Agents",
    question:
      "Which Salesforce feature helps detect competitor mentions in recorded calls?",
    options: {
      A: "Einstein Sales Forecasting",
      B: "Call Explorer",
      C: "Call Summaries"
    },
    correctAnswer: "B",
    explanation:
      "Call Explorer analyzes call transcripts to identify competitor mentions and coaching opportunities."
  },

  {
    id: 48,
    category: "AI Agents",
    question:
      "Which search method is best for handling synonyms and typos in user queries?",
    options: {
      A: "Keyword search",
      B: "Vector search",
      C: "Filtered search"
    },
    correctAnswer: "B",
    explanation:
      "Vector search uses embeddings to understand semantic similarity and handle typos."
  },

  {
    id: 49,
    category: "AI Agents",
    question:
      "Which action ensures deterministic enforcement of business rules in Agentforce?",
    options: {
      A: "Prompt instructions",
      B: "Context variables with conditional filters",
      C: "Topic-level descriptions"
    },
    correctAnswer: "B",
    explanation:
      "Context variables with filters enforce rules programmatically and deterministically."
  },

  {
    id: 50,
    category: "AI Agents",
    question:
      "What is the primary function of Agentforce Sales Agent?",
    options: {
      A: "Logging customer interactions",
      B: "Automating CRM data entry",
      C: "Providing real-time sales insights and recommendations"
    },
    correctAnswer: "C",
    explanation:
      "Agentforce Sales Agent delivers real-time AI-driven insights to improve sales performance."
  },

  {
    id: 51,
    category: "Prompt Engineering",
    question:
      "Which Prompt Builder element defines the assistant’s identity?",
    options: {
      A: "Task",
      B: "Role",
      C: "Constraints"
    },
    correctAnswer: "B",
    explanation:
      "Role defines who the AI assistant is and how it should behave."
  },

  {
    id: 52,
    category: "AI Agents",
    question:
      "Which Salesforce feature allows agents to perform actions using natural language?",
    options: {
      A: "Agentforce Reasoning Engine",
      B: "Einstein Recommendation Builder",
      C: "Einstein Analytics"
    },
    correctAnswer: "A",
    explanation:
      "The Agentforce Reasoning Engine maps natural language to actions."
  },

  {
    id: 53,
    category: "AI Agents",
    question:
      "Which data storage format enables semantic retrieval in Data Cloud?",
    options: {
      A: "Relational tables",
      B: "Vector embeddings",
      C: "CSV files"
    },
    correctAnswer: "B",
    explanation:
      "Vector embeddings allow semantic similarity search."
  },

  {
    id: 54,
    category: "AI Agents",
    question:
      "Which capability ensures AI responses are grounded in real-time Salesforce data?",
    options: {
      A: "Static prompts",
      B: "Dynamic grounding",
      C: "Data masking"
    },
    correctAnswer: "B",
    explanation:
      "Dynamic grounding merges live Salesforce data into AI responses."
  },

  {
    id: 55,
    category: "AI Agents",
    question:
      "Which Salesforce tool is best for predicting customer churn?",
    options: {
      A: "Prompt Builder",
      B: "Model Builder",
      C: "Einstein Service Replies"
    },
    correctAnswer: "B",
    explanation:
      "Model Builder is used for predictive use cases such as churn prediction."
  },

  {
    id: 56,
    category: "Prompt Engineering",
    question:
      "Which prompt constraint limits the length of the generated output?",
    options: {
      A: "Context",
      B: "Format",
      C: "Constraints"
    },
    correctAnswer: "C",
    explanation:
      "Constraints define rules such as length, tone, or wording."
  },

  {
    id: 57,
    category: "AI Agents",
    question:
      "Which feature improves agent productivity by reducing manual typing?",
    options: {
      A: "Prompt Templates",
      B: "Validation Rules",
      C: "Approval Processes"
    },
    correctAnswer: "A",
    explanation:
      "Prompt Templates standardize prompts and save time."
  },

  {
    id: 58,
    category: "AI Agents",
    question:
      "Which Salesforce object stores customer identity details in messaging?",
    options: {
      A: "Messaging Session",
      B: "Messaging End User",
      C: "Case"
    },
    correctAnswer: "B",
    explanation:
      "Messaging End User stores customer identity information."
  },

  {
    id: 59,
    category: "AI Agents",
    question:
      "Which Agentforce capability supports conversational fallback responses?",
    options: {
      A: "Error Logging",
      B: "Fallback Responses",
      C: "Flow Exceptions"
    },
    correctAnswer: "B",
    explanation:
      "Fallback responses prompt users to rephrase when intent is unclear."
  },

  {
    id: 60,
    category: "AI Agents",
    question:
      "Which Salesforce feature ensures AI-generated content is safe and inclusive?",
    options: {
      A: "Data Masking",
      B: "Einstein Trust Layer",
      C: "Field-Level Security"
    },
    correctAnswer: "B",
    explanation:
      "Einstein Trust Layer provides safety, governance, and toxicity controls."
  },

  {
    id: 61,
    category: "AI Agents",
    question:
      "Which Salesforce feature allows AI agents to execute predefined actions securely?",
    options: {
      A: "Prompt Builder",
      B: "Agentforce Actions",
      C: "Einstein Analytics"
    },
    correctAnswer: "B",
    explanation:
      "Agentforce Actions allow agents to execute predefined actions securely and in a governed manner."
  },

  {
    id: 62,
    category: "Prompt Engineering",
    question:
      "Which part of the RTCCF prompt model explains what the AI should do?",
    options: {
      A: "Role",
      B: "Task",
      C: "Context"
    },
    correctAnswer: "B",
    explanation:
      "Task clearly defines what the AI assistant is expected to do."
  },

  {
    id: 63,
    category: "AI Agents",
    question:
      "Which Salesforce capability supports AI-generated summaries of customer conversations?",
    options: {
      A: "Einstein Work Summaries",
      B: "Einstein Knowledge Recommendations",
      C: "Einstein Reply Recommendations"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Work Summaries automatically summarize conversations and key details."
  },

  {
    id: 64,
    category: "AI Agents",
    question:
      "Which search strategy should be used when exact matching is critical?",
    options: {
      A: "Semantic search",
      B: "Hybrid search",
      C: "Keyword search"
    },
    correctAnswer: "C",
    explanation:
      "Keyword search ensures deterministic and exact term matching."
  },

  {
    id: 65,
    category: "AI Agents",
    question:
      "Which feature allows AI responses to be grounded in Salesforce records dynamically?",
    options: {
      A: "Static prompts",
      B: "Dynamic grounding",
      C: "Prompt constraints"
    },
    correctAnswer: "B",
    explanation:
      "Dynamic grounding merges real-time Salesforce data into AI responses."
  },

  {
    id: 66,
    category: "AI Agents",
    question:
      "Which Salesforce tool is used to create predictive AI models?",
    options: {
      A: "Prompt Builder",
      B: "Model Builder",
      C: "Agent Builder"
    },
    correctAnswer: "B",
    explanation:
      "Model Builder is designed for predictive AI use cases."
  },

  {
    id: 67,
    category: "Prompt Engineering",
    question:
      "Which prompt component limits tone, length, or language style?",
    options: {
      A: "Context",
      B: "Constraints",
      C: "Format"
    },
    correctAnswer: "B",
    explanation:
      "Constraints control tone, length, and wording rules."
  },

  {
    id: 68,
    category: "AI Agents",
    question:
      "Which Agentforce feature enables conversational task execution?",
    options: {
      A: "Reasoning Engine",
      B: "Trust Layer",
      C: "Data Cloud"
    },
    correctAnswer: "A",
    explanation:
      "The Reasoning Engine maps natural language to actions."
  },

  {
    id: 69,
    category: "AI Agents",
    question:
      "Which object stores customer identity information for messaging?",
    options: {
      A: "Messaging Session",
      B: "Messaging End User",
      C: "Case"
    },
    correctAnswer: "B",
    explanation:
      "Messaging End User stores customer identity data."
  },

  {
    id: 70,
    category: "AI Agents",
    question:
      "Which feature helps identify coaching opportunities in sales calls?",
    options: {
      A: "Call Explorer",
      B: "Einstein Forecasting",
      C: "Call Logging"
    },
    correctAnswer: "A",
    explanation:
      "Call Explorer analyzes call transcripts for insights and coaching opportunities."
  },

  {
    id: 71,
    category: "Prompt Engineering",
    question:
      "Which RTCCF component provides background information to the AI?",
    options: {
      A: "Context",
      B: "Task",
      C: "Role"
    },
    correctAnswer: "A",
    explanation:
      "Context gives the AI background and supporting information."
  },

  {
    id: 72,
    category: "AI Agents",
    question:
      "Which search approach best handles synonyms and spelling mistakes?",
    options: {
      A: "Keyword search",
      B: "Vector search",
      C: "Filtered search"
    },
    correctAnswer: "B",
    explanation:
      "Vector search uses embeddings to understand semantic similarity."
  },

  {
    id: 73,
    category: "AI Agents",
    question:
      "Which Salesforce feature standardizes AI prompt usage across teams?",
    options: {
      A: "Prompt Templates",
      B: "Validation Rules",
      C: "Approval Processes"
    },
    correctAnswer: "A",
    explanation:
      "Prompt Templates ensure consistent and reusable prompts."
  },

  {
    id: 74,
    category: "AI Agents",
    question:
      "Which capability ensures AI-generated outputs follow governance and safety rules?",
    options: {
      A: "Einstein Trust Layer",
      B: "Prompt Builder",
      C: "Model Builder"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Trust Layer provides governance, security, and safety controls."
  },

  {
    id: 75,
    category: "AI Agents",
    question:
      "Which Salesforce feature helps reduce agent handling time using AI-generated replies?",
    options: {
      A: "Einstein Service Replies",
      B: "Einstein Analytics",
      C: "Einstein Forecasting"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Service Replies generate AI responses grounded in Knowledge."
  },

  {
    id: 76,
    category: "Prompt Engineering",
    question:
      "Which prompt element defines how the output should be structured?",
    options: {
      A: "Format",
      B: "Constraints",
      C: "Context"
    },
    correctAnswer: "A",
    explanation:
      "Format specifies the structure of the output."
  },

  {
    id: 77,
    category: "AI Agents",
    question:
      "Which Agentforce feature ensures actions execute only when conditions are met?",
    options: {
      A: "Prompt examples",
      B: "Conditional filters",
      C: "Topic descriptions"
    },
    correctAnswer: "B",
    explanation:
      "Conditional filters enforce deterministic execution rules."
  },

  {
    id: 78,
    category: "AI Agents",
    question:
      "Which Salesforce tool helps generate summaries of support interactions?",
    options: {
      A: "Einstein Work Summaries",
      B: "Einstein Reply Recommendations",
      C: "Einstein Knowledge Search"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Work Summaries generate concise summaries automatically."
  },

  {
    id: 79,
    category: "AI Agents",
    question:
      "Which search method combines keyword precision and semantic context?",
    options: {
      A: "Keyword search",
      B: "Semantic search",
      C: "Hybrid search"
    },
    correctAnswer: "C",
    explanation:
      "Hybrid search blends keyword and semantic techniques."
  },

  {
    id: 80,
    category: "AI Agents",
    question:
      "Which Salesforce feature allows AI models to be customized for business needs?",
    options: {
      A: "Prompt Builder",
      B: "Einstein Studio",
      C: "Agent Builder"
    },
    correctAnswer: "B",
    explanation:
      "Einstein Studio allows configuration and tuning of AI models."
  },
  {
    id: 81,
    category: "AI Agents",
    question:
      "Which Salesforce capability enables agents to qualify leads and schedule meetings through real-time conversations?",
    options: {
      A: "Agentforce SDR Agent",
      B: "Einstein Recommendation Builder",
      C: "Einstein Analytics"
    },
    correctAnswer: "A",
    explanation:
      "The Agentforce Sales Development Representative (SDR) Agent is designed to qualify leads and schedule meetings in real time."
  },

  {
    id: 82,
    category: "AI Agents",
    question:
      "Which Agentforce component determines user intent and selects the appropriate topic?",
    options: {
      A: "Prompt Builder",
      B: "Reasoning Engine",
      C: "Trust Layer"
    },
    correctAnswer: "B",
    explanation:
      "The Reasoning Engine analyzes user input to determine intent and route the conversation to the correct topic."
  },

  {
    id: 83,
    category: "Prompt Engineering",
    question:
      "Which RTCCF element specifies the background data or records used by the AI?",
    options: {
      A: "Role",
      B: "Context",
      C: "Format"
    },
    correctAnswer: "B",
    explanation:
      "Context provides background information and relevant data for the AI to use."
  },

  {
    id: 84,
    category: "AI Agents",
    question:
      "Which Salesforce feature supports fuzzy matching for misspelled or similar search terms?",
    options: {
      A: "Keyword search",
      B: "Vector search",
      C: "Filtered search"
    },
    correctAnswer: "B",
    explanation:
      "Vector search uses embeddings to handle synonyms, typos, and semantic similarity."
  },

  {
    id: 85,
    category: "AI Agents",
    question:
      "Which capability ensures that AI-generated answers are sourced from approved enterprise data?",
    options: {
      A: "Einstein Grounding",
      B: "Prompt Constraints",
      C: "Static Prompts"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Grounding ensures AI responses are based on trusted, approved enterprise data."
  },

  {
    id: 86,
    category: "AI Agents",
    question:
      "Which Salesforce feature allows agents to trigger flows or actions using natural language?",
    options: {
      A: "Einstein Recommendation Builder",
      B: "Agentforce Reasoning Engine",
      C: "Einstein Trust Layer"
    },
    correctAnswer: "B",
    explanation:
      "The Reasoning Engine maps natural language input to actions and flows."
  },

  {
    id: 87,
    category: "Prompt Engineering",
    question:
      "Which prompt constraint is best used to enforce plain language and avoid jargon?",
    options: {
      A: "Context",
      B: "Role",
      C: "Constraints"
    },
    correctAnswer: "C",
    explanation:
      "Constraints define rules such as tone, simplicity, and language style."
  },

  {
    id: 88,
    category: "AI Agents",
    question:
      "Which Salesforce object is primarily used to store chat transcripts for AI processing?",
    options: {
      A: "Case",
      B: "Messaging Session",
      C: "Messaging End User"
    },
    correctAnswer: "B",
    explanation:
      "Messaging Session stores the full conversation transcript used by AI features."
  },

  {
    id: 89,
    category: "AI Agents",
    question:
      "Which search strategy is most appropriate when both precision and contextual understanding are required?",
    options: {
      A: "Keyword search",
      B: "Semantic search",
      C: "Hybrid search"
    },
    correctAnswer: "C",
    explanation:
      "Hybrid search combines keyword precision with semantic context."
  },

  {
    id: 90,
    category: "AI Agents",
    question:
      "Which Salesforce feature helps ensure AI-generated content complies with governance and safety standards?",
    options: {
      A: "Einstein Trust Layer",
      B: "Prompt Builder",
      C: "Agent Builder"
    },
    correctAnswer: "A",
    explanation:
      "Einstein Trust Layer enforces governance, security, and safety controls."
  },

  {
    id: 91,
    category: "AI Agents",
    question:
      "Which Agentforce feature enables agents to reuse standardized prompts across workflows?",
    options: {
      A: "Prompt Templates",
      B: "Dynamic Forms",
      C: "Approval Processes"
    },
    correctAnswer: "A",
    explanation:
      "Prompt Templates standardize prompt usage and improve efficiency."
  },

  {
    id: 92,
    category: "Prompt Engineering",
    question:
      "Which part of a prompt defines the expected output layout, such as lists or steps?",
    options: {
      A: "Format",
      B: "Task",
      C: "Context"
    },
    correctAnswer: "A",
    explanation:
      "Format specifies how the AI output should be structured."
  },

  {
    id: 93,
    category: "AI Agents",
    question:
      "Which Salesforce capability supports proactive outreach to customers likely to cancel contracts?",
    options: {
      A: "Product Recommendation Prediction",
      B: "Customer Churn Prediction",
      C: "Opportunity Scoring"
    },
    correctAnswer: "B",
    explanation:
      "Customer churn prediction identifies customers at risk of canceling."
  },

  {
    id: 94,
    category: "AI Agents",
    question:
      "Which feature extracts key issues and resolutions from customer interactions?",
    options: {
      A: "Einstein Service Replies",
      B: "Einstein Work Summaries",
      C: "Einstein Knowledge Recommendations"
    },
    correctAnswer: "B",
    explanation:
      "Einstein Work Summaries extract issue and resolution details automatically."
  },

  {
    id: 95,
    category: "AI Agents",
    question:
      "Which Salesforce tool allows tuning model behavior such as creativity and consistency?",
    options: {
      A: "Agent Builder",
      B: "Einstein Studio",
      C: "Prompt Builder"
    },
    correctAnswer: "B",
    explanation:
      "Einstein Studio allows configuration of model parameters like temperature."
  },

  {
    id: 96,
    category: "Prompt Engineering",
    question:
      "Which prompt element defines what information should always be included in the response?",
    options: {
      A: "Task",
      B: "Constraints",
      C: "Context"
    },
    correctAnswer: "B",
    explanation:
      "Constraints enforce rules about required content, length, or wording."
  },

  {
    id: 97,
    category: "AI Agents",
    question:
      "Which Agentforce capability allows agents to respond gracefully when intent is unclear?",
    options: {
      A: "Fallback Responses",
      B: "Error Logs",
      C: "Flow Exceptions"
    },
    correctAnswer: "A",
    explanation:
      "Fallback responses prompt the user to rephrase when the request is unclear."
  },

  {
    id: 98,
    category: "AI Agents",
    question:
      "Which Salesforce feature improves retrieval accuracy by narrowing results with conditions?",
    options: {
      A: "Vector embeddings",
      B: "Filters",
      C: "Prompt examples"
    },
    correctAnswer: "B",
    explanation:
      "Filters apply conditions to narrow search results and improve relevance."
  },

  {
    id: 99,
    category: "AI Agents",
    question:
      "Which metadata type represents the complete Agentforce agent configuration for deployment?",
    options: {
      A: "BotBundle",
      B: "GenAiPlannerBundle",
      C: "EinsteinAiPlannerBundle"
    },
    correctAnswer: "B",
    explanation:
      "GenAiPlannerBundle contains the full Agentforce agent configuration."
  },

  {
    id: 100,
    category: "AI Agents",
    question:
      "Which Salesforce feature allows multiple data sources to be unified for AI-powered insights?",
    options: {
      A: "Data Cloud",
      B: "Einstein Analytics",
      C: "Service Cloud"
    },
    correctAnswer: "A",
    explanation:
      "Data Cloud unifies data from multiple sources to support AI-driven insights."
  },




];

export default questions;
