# Credentials Folder


## Overview

This folder **MUST** contain essential tutorials, credentials, and information for the CTO or other authorized members of the 
company to securely access various components of the application. Please follow the instructions carefully to ensure 
proper access and management of the infrastructure. The `GitHub Master` or the `Technical Writer` are responsible for keeping this section 
up to date with the latest information.

## Contents

- **SSH Access to Cloud Server**
  - Download your_lastName.pem (CEO uses CSC648T06KeyPair.pem) and securely store it. Use terminal/powershell to enter the directory with your_lastName.pem in it.
  - Edit your_KeyPair.pem permission through below commands
- Window:
  - icacls.exe your_lastName.pem /reset
  - icacls.exe your_lastName.pem /grant:r “$($env:username):(r)”
  - icacls.exe your_lastName.pem /inheritance:r
- Linux:
  - chmod 400 your_lastName.pem
  - In the command line, type:
- (Only for CEO) ”ssh -i CSC648T06KeyPair.pem ec2-user@(Current Public IPv4 DNS)”
- (Other member)”ssh -i your_lastName.pem your_username@(Current Public IPv4 DNS)”
  - If failed to login by bad permissions, go back to edit permission or contact the IT department.
  - “yes” to continue
  - Now you are in the cloud server if you see the picture of bird


- **SSH Access to Database**
  - Open  mysql-workbench and configure connections to local host
    - SSH host name: ec2-3-146-213-229.us-east-2.compute.amazonaws.com
    - SSH username: ec2-user
    - SSH password: csc648T06
    - SSH key file: .pem
    - Hostname: database-1.cbikui6qqjq6.us-east-2.rds.amazonaws.com
    - Port: 3306
    - Username: team06
    - Password: team06*csc648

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



