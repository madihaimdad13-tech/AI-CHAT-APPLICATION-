const response = await fetch("http://169.58.1.220:5000/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    message: userText,
  }),
});

const data = await response.json();

setMessages((prev) => {
  const updated = [...prev];

  updated[updated.length - 1] = {
    sender: "bot",
    text: data.reply,
  };

  return updated;
});