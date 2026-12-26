// Add new AWS or Cloud topics anytime by pasting a new object into this array.
// accent options: "orange" | "green" | "blue" | "purple" | "pink"

window.AWS_TOPICS = [
  {
    id: "bedrock",
    name: "Amazon Bedrock",
    category: "GenAI",
    level: "Beginner",
    accent: "purple",
    short: "Foundation models & AI agents via API",
    summary:
      "Amazon Bedrock is AWS's fully managed generative AI service. Instead of buying GPUs or training models from scratch, you call top foundation models through a single API with built-in guardrails and Knowledge Bases.",
    buildIdea:
      "Build a GNDU campus syllabus & notes Q&A assistant using Bedrock Knowledge Bases + S3 so students can ask exam prep questions with cited answers.",
    tags: ["Generative AI", "RAG", "AI Agents", "Foundation Models"],
    docsUrl: "https://aws.amazon.com/bedrock/"
  },
  {
    id: "lambda",
    name: "AWS Lambda",
    category: "Serverless",
    level: "Beginner",
    accent: "orange",
    short: "Run code without managing servers",
    summary:
      "AWS Lambda executes your Python, Node.js, or Go code automatically in response to events (HTTP requests, file uploads, scheduled timers). You pay nothing when idle and never patch an OS.",
    buildIdea:
      "Create an automated certificate or event-reminder backend that triggers whenever a student submits a registration form.",
    tags: ["Serverless", "Event-Driven", "Free Tier", "Functions"],
    docsUrl: "https://aws.amazon.com/lambda/"
  },
  {
    id: "s3",
    name: "Amazon S3",
    category: "Storage",
    level: "Beginner",
    accent: "green",
    short: "Virtually unlimited object storage",
    summary:
      "Simple Storage Service (S3) stores files of any size—from static websites and event photos to massive ML datasets—with high durability and fine-grained access rules.",
    buildIdea:
      "Host an event photo gallery or static club microsite straight from an S3 bucket paired with CloudFront HTTPS.",
    tags: ["Object Storage", "Static Hosting", "Buckets", "Data Lakes"],
    docsUrl: "https://aws.amazon.com/s3/"
  },
  {
    id: "ec2",
    name: "Amazon EC2",
    category: "Compute",
    level: "Beginner",
    accent: "orange",
    short: "Resizable virtual servers in the cloud",
    summary:
      "Elastic Compute Cloud (EC2) gives you full Linux or Windows virtual machines on demand. Pick your CPU, RAM, or GPU type, SSH in within seconds, and scale up or shut down whenever you're done.",
    buildIdea:
      "Spin up a free-tier Linux instance to deploy your own Node/Django app, configure Nginx reverse proxy, and practice real SSH server admin.",
    tags: ["Virtual Machines", "Linux", "SSH", "Auto Scaling"],
    docsUrl: "https://aws.amazon.com/ec2/"
  },
  {
    id: "iam",
    name: "AWS IAM",
    category: "Security",
    level: "Essential",
    accent: "blue",
    short: "Users, roles & least-privilege access",
    summary:
      "Identity and Access Management (IAM) controls who can access which AWS resources and under what conditions. Mastering IAM roles, MFA, and least-privilege policies is essential for safe cloud building.",
    buildIdea:
      "Lock down your AWS root account with MFA, create a separate student builder role, and write a strict read-only S3 policy for a hackathon teammate.",
    tags: ["Zero Trust", "MFA", "Roles & Policies", "Cloud Security"],
    docsUrl: "https://aws.amazon.com/iam/"
  },
  {
    id: "dynamodb",
    name: "Amazon DynamoDB",
    category: "Database",
    level: "Beginner",
    accent: "blue",
    short: "Single-digit millisecond NoSQL DB",
    summary:
      "DynamoDB is a serverless key-value and document database that scales effortlessly from small demos to millions of requests without database servers to tune or maintain.",
    buildIdea:
      "Power a real-time cloud quiz buzzer leaderboard for campus competitions with instant score updates and zero server setup.",
    tags: ["NoSQL", "Serverless DB", "Key-Value", "Low Latency"],
    docsUrl: "https://aws.amazon.com/dynamodb/"
  },
  {
    id: "api-gateway",
    name: "API Gateway",
    category: "Networking",
    level: "Beginner",
    accent: "pink",
    short: "Managed REST & WebSocket APIs",
    summary:
      "Amazon API Gateway acts as the front door for your backend—routing HTTPS requests to Lambda or containers while handling rate limiting, CORS, authentication, and live WebSockets.",
    buildIdea:
      "Wire up a public REST API for your mobile or web project with throttling enabled so traffic spikes never blow your budget.",
    tags: ["REST API", "WebSockets", "Throttling", "Serverless"],
    docsUrl: "https://aws.amazon.com/api-gateway/"
  },
  {
    id: "cloudfront",
    name: "Amazon CloudFront",
    category: "Edge / CDN",
    level: "Intermediate",
    accent: "purple",
    short: "Global CDN for ultra-fast delivery",
    summary:
      "CloudFront caches your site, images, and API responses across global edge locations so visitors load pages from nearby servers with TLS certificates and DDoS protection.",
    buildIdea:
      "Put CloudFront in front of an S3 bucket to serve a portfolio or campus event portal over custom HTTPS.",
    tags: ["CDN", "Edge Caching", "HTTPS / SSL", "Performance"],
    docsUrl: "https://aws.amazon.com/cloudfront/"
  },
  {
    id: "vpc",
    name: "Amazon VPC",
    category: "Networking",
    level: "Intermediate",
    accent: "blue",
    short: "Isolated private cloud networks",
    summary:
      "Virtual Private Cloud (VPC) lets you design your own private network inside AWS—defining IP ranges, public vs. private subnets, route tables, NAT gateways, and security groups.",
    buildIdea:
      "Architect a 2-tier campus web app where the frontend sits in a public subnet and the database stays locked inside a private subnet.",
    tags: ["Subnets", "CIDR", "Security Groups", "Architecture"],
    docsUrl: "https://aws.amazon.com/vpc/"
  },
  {
    id: "amplify",
    name: "AWS Amplify",
    category: "Full-Stack",
    level: "Beginner",
    accent: "orange",
    short: "Ship web & mobile apps fast on AWS",
    summary:
      "AWS Amplify connects straight to your GitHub repo to auto-build and deploy React, Next.js, or static sites—while offering quick drop-in auth, storage, and backend APIs.",
    buildIdea:
      "Connect a GitHub project repo to Amplify Hosting so every git push automatically builds a live preview URL for your team.",
    tags: ["CI/CD", "Next.js", "GitHub Deploy", "Frontend"],
    docsUrl: "https://aws.amazon.com/amplify/"
  },
  {
    id: "sagemaker",
    name: "Amazon SageMaker",
    category: "AI & ML",
    level: "Intermediate",
    accent: "green",
    short: "Build, train & deploy ML models",
    summary:
      "SageMaker provides managed notebooks, distributed training, and endpoints so ML students can take models from experimentation to real APIs.",
    buildIdea:
      "Train a lightweight image or air-quality prediction model in a notebook and expose it as an endpoint your web app can query.",
    tags: ["Machine Learning", "Notebooks", "Model Training", "MLOps"],
    docsUrl: "https://aws.amazon.com/sagemaker/"
  },
  {
    id: "ecs-eks",
    name: "ECS & EKS",
    category: "Containers",
    level: "Intermediate",
    accent: "orange",
    short: "Run Docker & Kubernetes at scale",
    summary:
      "Elastic Container Service (ECS) and Elastic Kubernetes Service (EKS) orchestrate Docker containers across AWS. Pair ECS with Fargate to run containers serverless.",
    buildIdea:
      "Dockerize a full-stack hackathon project and deploy it on ECS Fargate so it auto-restarts if a container crashes.",
    tags: ["Docker", "Kubernetes", "Fargate", "Microservices"],
    docsUrl: "https://aws.amazon.com/ecs/"
  },
  {
    id: "cloudformation",
    name: "CloudFormation & CDK",
    category: "DevOps / IaC",
    level: "Intermediate",
    accent: "pink",
    short: "Infrastructure as Code templates",
    summary:
      "CloudFormation and AWS CDK let you define your entire architecture in templates or code—making setups repeatable and tear-down clean.",
    buildIdea:
      "Write a single CDK script that spins up an S3 + Lambda + DynamoDB stack for a workshop and cleans up every resource afterward.",
    tags: ["IaC", "AWS CDK", "Automation", "DevOps"],
    docsUrl: "https://aws.amazon.com/cloudformation/"
  },
  {
    id: "cloudwatch",
    name: "Amazon CloudWatch",
    category: "Observability",
    level: "Beginner",
    accent: "green",
    short: "Logs, metrics & billing alarms",
    summary:
      "CloudWatch collects real-time logs and performance metrics from AWS services, and lets you set billing alarms on student accounts.",
    buildIdea:
      "Set up a billing alarm on day one, plus a live log dashboard to debug Lambda errors during hackathons.",
    tags: ["Logging", "Metrics", "Billing Alarms", "Monitoring"],
    docsUrl: "https://aws.amazon.com/cloudwatch/"
  },
  {
    id: "rds",
    name: "Amazon RDS",
    category: "Database",
    level: "Beginner",
    accent: "blue",
    short: "Managed PostgreSQL & MySQL",
    summary:
      "Relational Database Service (RDS) automates backups, patching, and scaling for SQL databases like PostgreSQL and MySQL.",
    buildIdea:
      "Migrate a local PostgreSQL university project database to RDS with automated snapshots.",
    tags: ["PostgreSQL", "MySQL", "Managed SQL", "Backups"],
    docsUrl: "https://aws.amazon.com/rds/"
  },
  {
    id: "route53",
    name: "Amazon Route 53",
    category: "Networking",
    level: "Beginner",
    accent: "purple",
    short: "Cloud DNS & global traffic routing",
    summary:
      "Route 53 is AWS's DNS service that maps domain names to cloud apps with health checks and routing policies.",
    buildIdea:
      "Configure DNS records to connect a custom club domain to both web hosting and email routing.",
    tags: ["DNS", "Domains", "Health Checks", "Routing"],
    docsUrl: "https://aws.amazon.com/route53/"
  }
];