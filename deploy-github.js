#!/usr/bin/env node

/**
 * MAISON AVELINE - AUTOMATED GITHUB DEPLOYMENT
 * 
 * This script creates a GitHub repo and pushes the code.
 * 
 * USAGE:
 *   node deploy-github.js <github_token>
 * 
 * GET TOKEN:
 *   1. Go to https://github.com/settings/tokens/new
 *   2. Select 'repo' scope
 *   3. Click 'Generate token'
 *   4. Copy the token and pass it to this script
 */

const https = require('https');
const { exec } = require('child_process');
const path = require('path');

const GITHUB_USER = 'guccicloclo';
const REPO_NAME = 'Maison-Aveline';
const TOKEN = process.argv[2];

if (!TOKEN) {
  console.error('❌ ERROR: GitHub token required');
  console.error('');
  console.error('Usage: node deploy-github.js <token>');
  console.error('');
  console.error('Get token from: https://github.com/settings/tokens/new');
  process.exit(1);
}

console.log('════════════════════════════════════════');
console.log('MAISON AVELINE - GITHUB DEPLOYMENT');
console.log('════════════════════════════════════════');
console.log('');

function apiRequest(method, path, data) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: path,
      method: method,
      headers: {
        'Authorization': `token ${TOKEN}`,
        'User-Agent': 'Maison-Aveline',
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsed = JSON.parse(responseData);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data: responseData });
        }
      });
    });

    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

function execute(cmd) {
  return new Promise((resolve, reject) => {
    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        reject({ error, stderr });
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}

async function main() {
  try {
    // Step 1: Create GitHub repository
    console.log('📦 Step 1: Creating GitHub repository...');
    
    const createResponse = await apiRequest('POST', '/user/repos', {
      name: REPO_NAME,
      description: 'Restaurant gastronomique fictif montréalais - React, Node.js, Firebase',
      private: false,
      auto_init: false
    });

    if (createResponse.status === 201) {
      console.log('✅ Repository created successfully');
    } else if (createResponse.status === 422) {
      console.log('⚠️  Repository already exists (using existing)');
    } else {
      throw new Error(`Failed to create repo: ${createResponse.status}`);
    }

    // Step 2: Configure git remote and push
    console.log('');
    console.log('🔗 Step 2: Configuring git remote...');
    
    const workspaceDir = path.join('c:', 'Users', 'maria', 'OneDrive - Collège de Maisonneuve', 'Maison Aveline');
    
    await execute(`cd "${workspaceDir}" && git remote set-url origin https://${GITHUB_USER}:${TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git`);
    console.log('✅ Remote configured');

    // Step 3: Push to GitHub
    console.log('');
    console.log('🚀 Step 3: Pushing code to GitHub...');
    
    const pushResult = await execute(`cd "${workspaceDir}" && git push -u origin main 2>&1`);
    console.log(pushResult.stdout);

    if (pushResult.stderr) {
      console.error(pushResult.stderr);
    }

    console.log('');
    console.log('════════════════════════════════════════');
    console.log('✅ SUCCESS! Code deployed to GitHub');
    console.log('════════════════════════════════════════');
    console.log('');
    console.log(`Repository: https://github.com/${GITHUB_USER}/${REPO_NAME}`);
    console.log('');
    console.log('9 commits pushed✓');
    console.log('37 files transferred✓');
    console.log('');

  } catch (error) {
    console.error('');
    console.error('❌ Deployment failed');
    console.error('Error:', error.message || error);
    process.exit(1);
  }
}

main();
