const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const API_TOKEN = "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"; // ⚠️ Do not expose in frontend for production

async function generateBlog() {
  const prompt = document.getElementById("prompt").value;
  const outputDiv = document.getElementById("output");
  const loading = document.getElementById("loading");

  if (!prompt.trim()) {
    alert("Please enter a topic.");
    return;
  }

  outputDiv.innerHTML = "";
  loading.classList.remove("hidden");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-r1-0528:free", // ✅ free model
        messages: [
          { role: "system", content: "You are a helpful assistant that writes long, detailed blogs." },
          { role: "user", content: `Write a detailed ~1000-word blog about: ${prompt}. Format with headings and paragraphs.` }
        ],
        max_tokens: 1200
      }),
    });

    const data = await response.json();
    loading.classList.add("hidden");
    outputDiv.classList.remove("hidden");

    if (data.error) {
      outputDiv.innerHTML = `<p style="color:red;">Error: ${data.error.message}</p>`;
      return;
    }

    // ✅ Display blog with buttons
    const blogContent = data.choices[0].message.content;

    // Word count
    const wordCount = blogContent.split(/\s+/).filter(word => word.length > 0).length;

    outputDiv.innerHTML = `
      <h2>Generated Blog</h2>
      <div id="blog-text" style="white-space: pre-wrap;">${blogContent}</div>
      <p><strong>Word Count:</strong> ${wordCount}</p>
      <div style="margin-top: 15px;">
        <button onclick="copyBlog()" style="padding:8px 12px; margin-right:8px;">📋 Copy Blog</button>
        <button onclick="clearBlog()" style="padding:8px 12px; margin-right:8px;">🗑️ Clear Blog</button>
        <button onclick="saveAsPDF()" style="padding:8px 12px;">📄 Save as Txt</button>
      </div>
    `;
  } catch (error) {
    loading.classList.add("hidden");
    outputDiv.innerHTML = `<p style="color:red;">Something went wrong. Please try again.</p>`;
    console.error(error);
  }
}

// ✅ Copy blog text
function copyBlog() {
  const blogText = document.getElementById("blog-text").innerText;
  navigator.clipboard.writeText(blogText).then(() => {
    alert("Blog copied to clipboard!");
  });
}

// ✅ Clear blog
function clearBlog() {
  document.getElementById("output").innerHTML = "";
}

// ✅ Save blog as PDF
function saveAsPDF() {
  const blogText = document.getElementById("blog-text").innerText;

  const element = document.createElement("a");
  const file = new Blob([blogText], { type: "application/pdf" });

  // ⚠️ Browsers don’t support native PDF creation — use txt fallback
  element.href = URL.createObjectURL(file);
  element.download = "blog.txt"; // Will download as .txt (safer without extra libs)
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
