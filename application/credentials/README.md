# Credentials Folder


## Overview

This folder **MUST** contain essential tutorials, credentials, and information for the CTO or other authorized members of the 
company to securely access various components of the application. Please follow the instructions carefully to ensure 
proper access and management of the infrastructure. The `GitHub Master` or the `Technical Writer` are responsible for keeping this section 
up to date with the latest information.

## Contents

- **SSH Access to Cloud Server**
  - Guide on how to securely connect to the cloud server via SSH.
  - Includes instructions on key management, login procedures, PEM files (if needed), and troubleshooting common issues.

- **SSH Access to Database**
  - Tutorial for accessing the database server securely using SSH.
  - Details on database credentials, security best practices, and maintaining access logs.

- **API Keys and Secret Management**
  - Store secrets securely:
        - Create .env file in credentials directory
        - Add API keys as key-value pair
        - Add credentials directory and .env to .gitignore
  - Using Key or other Secrets
        - Load .env  at runtime
        - At application entry point of app.js add:
           - require('dotenv').config();
           - const apiKey = precess.PEM_FILE_PATH;
           - console.log(apiKey);
        - Access environment variable using prcess.env
  - Rotate keys
        - Generate new API key from AWS
        - Update .env file by replacing old key with new key
        - Restart Application
        - Revoke old keys
  - Security Best Practices
        - Limit access using file permissions
           - chmod 600 .env


## Security Guidelines

- **Access Control**
  - Ensure that only authorized personnel have access to the credentials in this folder.
  - Regularly review and update access permissions to maintain security.

- **Key Rotation**
  - Follow the recommended practices for rotating SSH keys, API keys, and other sensitive credentials.
  - Update the documentation in this folder whenever changes are made.

- **Incident Reporting**
  - Report any suspicious activity or potential security breaches immediately.
  - Follow the company's incident response procedures as outlined in the security policy.

## Contact Information

If you encounter any issues or require additional access, please contact the CTO or the designated team member 
responsible for cloud instance management. Ensure all communications are secure and adhere to the team's security protocols.

--- 

**Credentials Folder:** 🎯 Target locked!. This folder is the vault that holds the keys to the 
kingdom—**do not** rename it, or you might open a portal to chaos! The CTO has a sixth sense for these things, 
and we’d hate to see what happens if this folder goes rogue. Stay tuned for more secrets when we hit Milestone 1! 🔐


---



