# Deployment Guide

## 1. Deployment Overview

The portfolio frontend is deployed using Vercel and connected to the GitHub repository.

The deployment workflow uses GitHub Actions for continuous integration and Vercel for production hosting.

**Repository:** https://github.com/SakshamYadav1000/Portfolio

## 2. Hosting Configuration

The Vercel project uses the following configuration:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `frontend` |
| Node.js Version | 22.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

## 3. SPA Routing

The application uses client-side route resolution.

Vercel must serve the application entry point for routes that are not physical files.

The `frontend/vercel.json` configuration provides this fallback:

```json id="5s9m4b"
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

This supports direct navigation and browser refreshes on application routes.

## 4. Continuous Integration

GitHub Actions runs the frontend validation workflow on pushes and pull requests targeting the `main` branch.

The CI pipeline performs:

1. Repository checkout.
2. Node.js environment setup.
3. Dependency installation using `npm ci`.
4. ESLint validation.
5. Prettier formatting verification.
6. TypeScript compilation and Vite production build.

A successful workflow confirms that the changes pass the configured automated checks.

## 5. Production Deployment Workflow

The deployment process is:

1. Make changes locally.
2. Run lint, formatting, and production build checks.
3. Commit changes to Git.
4. Push changes to the `main` branch.
5. GitHub Actions executes CI validation.
6. Vercel builds and deploys the connected repository.
7. Verify the production website.

Vercel deployment is managed through its Git integration.

## 6. Production Build

The production build is generated using:

```bash id="2b0z3k"
npm run build
```

Vite generates optimized static assets in `frontend/dist/`.

Vercel serves the generated frontend assets.

## 7. Deployment Verification

After deployment, verify:

- The homepage loads successfully.
- All primary portfolio sections render correctly.
- Project navigation works.
- The Sentinel case-study route loads directly.
- Invalid routes display the application's not-found page.
- Refreshing nested routes works correctly.
- Static assets, fonts, and icons load successfully.
- Browser console contains no unexpected errors.

## 8. Rollback

If a production deployment introduces a regression:

1. Open the Vercel project dashboard.
2. Navigate to the deployment history.
3. Identify the last known-good production deployment.
4. Use Vercel's rollback or redeployment controls.
5. Verify the restored production website.

## 9. Security and Configuration

- Environment secrets must not be committed to Git.
- `.env` files are excluded through `.gitignore`.
- Dependencies are installed from the committed lockfile.
- GitHub Actions validates changes before deployment.
- The current portfolio is a static frontend and does not require a portfolio backend.

## 10. Future Deployment Considerations

If backend functionality is introduced later, deployment architecture, environment variables, API routing, and security requirements must be updated accordingly.