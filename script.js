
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
      const response = await fetch("https://ai-blog-backend-ztny.onrender.com/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await response.json();
      loading.classList.add("hidden");

      if (data.error) {
        outputDiv.innerHTML = `<p style="color:red;">Error: ${data.error}</p>`;
        return;
      }

      const blogContent = data.blog;

      const wordCount = blogContent.split(/\s+/).filter(w => w.length > 0).length;
      outputDiv.classList.remove("hidden");

      outputDiv.innerHTML = `
        <h2>Generated Blog</h2>
        <div id="blog-text" style="white-space: pre-wrap;">${blogContent}</div>
        <p><strong>Word Count:</strong> ${wordCount}</p>
        <button onclick="copyBlog()">📋 Copy</button>
        <button onclick="clearBlog()">🗑️ Clear</button>
        <button onclick="saveAsTxt()">📄 Save</button>
      `;
    } catch (error) {
      loading.classList.add("hidden");
      outputDiv.innerHTML = `<p style="color:red;">Something went wrong.</p>`;
      console.error(error);
    }
  }

  // 📋 Copy function
  function copyBlog() {
    const blogText = document.getElementById("blog-text").innerText;
    navigator.clipboard.writeText(blogText).then(() => {
      alert("Blog copied to clipboard!");
    });
  }

  // 🗑️ Clear function
  function clearBlog() {
    document.getElementById("output").innerHTML = "";
    const outputDiv = document.getElementById("output");
    outputDiv.classList.add("hidden");
  }

  // 📄 Save as TXT function
  function saveAsTxt() {
    const blogText = document.getElementById("blog-text").innerText;
    const blob = new Blob([blogText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blog.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
