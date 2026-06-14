# Project 1: Awesome Static Website Hosting on AWS

## Intern Details
-Intern ID:CITS821
-Name:Thalatam Ramya Prasanna
-Internship duration:6 Weeks
-Domain:Cloud Computing

## CodTech Cloud Computing Internship

| Field | Details |
|-------|---------|
| **Project Name** | Static Website Hosting on AWS S3 + CloudFront |
| **Project Scope** | Host a responsive static website using AWS S3 for storage and CloudFront for global CDN delivery |
| **Tech Stack** | AWS S3, AWS CloudFront, HTML5, CSS3, JavaScript |

---

## 📌 Project Overview

This project demonstrates how to host a fully static website on Amazon Web Services (AWS) using:
- **Amazon S3** – Object storage to hold HTML, CSS, JS, and image files
- **Amazon CloudFront** – CDN (Content Delivery Network) to serve content globally with low latency
- **AWS Certificate Manager** – Free SSL/TLS certificate for HTTPS

---

## 🗂️ Folder Structure

```
project1-static-website/
├── index.html       # Main HTML page
├── style.css        # All styles with CSS variables
├── script.js        # JavaScript for interactivity
└── README.md        # This file
```

---

## 🚀 Deployment Steps

### Step 1: Create S3 Bucket
```
1. Go to AWS Console → S3 → Create Bucket
2. Name: my-static-website-bucket (must be globally unique)
3. Region: us-east-1 (or nearest region)
4. Uncheck "Block all public access"
5. Enable "Static website hosting" under Properties
6. Set Index document: index.html
```

### Step 2: Upload Files
```bash
# Using AWS CLI
aws s3 sync . s3://my-static-website-bucket --exclude ".git/*" --exclude "README.md"
```

### Step 3: Set Bucket Policy (Public Read)
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-static-website-bucket/*"
  }]
}
```

### Step 4: Create CloudFront Distribution
```
1. Go to CloudFront → Create Distribution
2. Origin domain: select your S3 bucket endpoint
3. Viewer Protocol Policy: Redirect HTTP to HTTPS
4. Default root object: index.html
5. Create Distribution (takes ~10 minutes to deploy)
```

### Step 5: Access Your Site
- S3 URL: `http://my-static-website-bucket.s3-website-us-east-1.amazonaws.com`
- CloudFront URL: `https://d1234abcd.cloudfront.net`

---

## 📸 Screenshots
> Add screenshots of your deployed website and AWS console here.

---

## 💡 Key Concepts Learned
- AWS S3 static website hosting
- CloudFront CDN and edge locations
- Bucket policies and IAM
- HTTPS with ACM certificates
- Cost-effective cloud hosting