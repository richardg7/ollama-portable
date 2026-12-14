const t=`![Logo](/ollamaportablelogo.png)\r
\r
# Welcome to Ollama Portable\r
**A portable web interface for running local LLMs**\r
\r
#### What is this?\r
\r
Ollama Portable combines [Ollama](https://github.com/ollama/ollama), [Hollama](https://github.com/fmaclen/hollama) and [Caddy](https://github.com/caddyserver/caddy) into a single, self-contained package.\r
Everything runs directly from one folder, no external dependencies or system changes required.\r
\r
No installation. No setup. No admin rights needed.\r
\r
---\r
\r
#### How to use Ollama Portable\r
\r
**1. Open the web interface**\r
\r
Once the server is running, open your browser and go to:\r
\r
\`\`\`\r
http://localhost:47474/autosetup.html\r
\`\`\`\r
\r
This will automatically load your saved models and settings.\r
\r
---\r
\r
**2. Start chatting**\r
\r
Click the **New Session** button at the top left of the page to immediately start chatting with the default Gemma 4 model.\r
\r
---\r
\r
**3. Add more models**\r
\r
Click the **Settings** button at the bottom left of the page. In the **Pull Model** field, enter the name of the model you want to download, then click the download button next to it.\r
\r
Not sure which model to use? Click the **Ollama Library** link to browse all available models.\r
\r
---\r
\r
**4. Save your sessions and settings**\r
\r
Click the **Settings** button at the bottom left of the page, then export your preferences or sessions. Copy the generated JSON file to:\r
\r
\`\`\`\r
[your drive]:\\ollama-portable\\webui\\build\\settings\r
\`\`\`\r
\r
Your settings and sessions will be automatically restored the next time you launch Ollama Portable.\r
\r
---\r
\r
#### About\r
\r
Built by the team behind [EKHOS AI](https://ekhos.ai) — Professional-grade Local AI transcription app built for users who prioritize privacy, security, and full data control.`;export{t as default};
