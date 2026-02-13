# How to Upload to GitHub

Follow these steps to upload your Notes app to a public GitHub repository:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `notes-app` (or any name you prefer)
   - **Description**: "A modern note-taking app with rich text editing, folder organization, and search"
   - **Visibility**: Select **"Public"**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands:

```bash
cd "/Users/ahmad/Desktop/project/note taking app"

# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/notes-app.git

# Push your code to GitHub
git push -u origin main
```

## Step 3: Verify Upload

1. Go back to your GitHub repository page
2. Refresh the page
3. You should see all your files uploaded!

## Alternative: Using GitHub CLI (if installed)

If you have GitHub CLI installed, you can use:

```bash
cd "/Users/ahmad/Desktop/project/note taking app"
gh repo create notes-app --public --source=. --remote=origin --push
```

## Important Notes

- Make sure you're logged into GitHub in your browser
- The repository will be public, so anyone can see your code
- Your `.gitignore` file ensures `node_modules` and other unnecessary files won't be uploaded
- The `dist` folder (build output) is also ignored - users can build it themselves

## Next Steps After Uploading

1. Add a repository description on GitHub
2. Consider adding topics/tags to your repository
3. Update the README if needed
4. Share the repository link in your assignment submission

