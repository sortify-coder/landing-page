type Message = {
  role: string
  content: string
}

const KNOWLEDGE_BASE = {
  greetings: {
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
    response:
      "Hey there! 👋 I'm Sori, your friendly Sortify assistant! I'm here to chat about our awesome waste management solutions, cool features, our amazing team, and so much more. What's on your mind? 🌍",
  },
  features: {
    keywords: ["feature", "features", "what does", "what can", "capabilities", "functionality"],
    response:
      "Oh, you're gonna love this! 🚀 Sortify is packed with awesome features:\n\n🤖 AI-powered waste identification (just snap a photo!)\n📦 Smart bin integration with real-time monitoring\n🎮 Gamification with rewards and leaderboards (get those points!)\n📚 Educational resources to become a sorting pro\n📊 Real-time tracking and analytics\n👥 Community engagement tools\n\nWhich one sounds most interesting to you? 😊",
  },
  customers: {
    keywords: ["customer", "organization", "municipality", "company", "business"],
    response:
      "Great question! 🏢 We work with awesome organizations like municipalities, waste management companies, property managers, and educational institutions. We help them boost efficiency, get valuable insights, and engage their communities. Ready to see it in action? Schedule a demo at https://calendly.com/sortifyafrica/30min - we'd love to show you! 🎯",
  },
  users: {
    keywords: ["user", "individual", "person", "people", "how to use"],
    response:
      "Love this! 💚 For individual users, Sortify makes waste sorting fun and rewarding! Here's what you get:\n\n📸 Identify waste types with our AI\n🎓 Learn proper sorting techniques\n🏆 Earn rewards through our gamification system\n🌱 Track your environmental impact\n\nDownload our app and start your journey to becoming a sorting superstar! 🌟",
  },
  partners: {
    keywords: ["partner", "partnership", "collaborate", "integration"],
    response:
      "Awesome! 🤝 We love collaborating! We partner with organizations for smart infrastructure integration, providing real-time analytics and IoT solutions that actually make a difference. Interested in joining forces? Hit us up at sortifyafrica@gmail.com or grab a time slot at https://calendly.com/sortifyafrica/30min - let's create something amazing together! 🚀",
  },
  investors: {
    keywords: ["invest", "investor", "funding", "investment", "sponsor"],
    response:
      "Now we're talking! 💰 Sortify is a scalable sustainable technology with multiple revenue streams in a growing market. We're not just making money - we're making a difference! 🌍 For investment inquiries, reach out to sortifyafrica@gmail.com or schedule a meeting at https://calendly.com/sortifyafrica/30min. Let's build the future together! 🌟",
  },
  team: {
    keywords: ["team", "founder", "ceo", "cto", "who", "people behind"],
    response:
      "Meet the dream team! 👥✨\n\n👩‍💼 Ms. Lois Boakye Dankwah - Founder & CEO (the visionary!)\n👨‍💻 Mr. Richmond Owusu A. - Co-Founder & CTO (the tech wizard!)\n🎨 Mr. K. F. Franck Diderique - Design & Brand Lead (the creative genius!)\n📋 Mr. Richard Bobie - Operations Manager (the organizer!)\n\nWe're passionate about making waste management sustainable and fun! 🌱",
  },
  contact: {
    keywords: ["contact", "email", "phone", "reach", "get in touch", "talk", "call"],
    response:
      "Let's connect! 📞 Here are all the ways to reach us:\n\n📧 Email: sortifyafrica@gmail.com\n📅 Schedule a call: https://calendly.com/sortifyafrica/30min\n𝕏 X: @sortifyafrica\n📸 Instagram: @sortify.gh\n💼 LinkedIn: Sortify Africa\n\nWe can't wait to hear from you! 💬",
  },
  demo: {
    keywords: ["demo", "demonstration", "show me", "see it", "watch"],
    response:
      "Yesss! 🎬 Let's show you the magic! You can watch our demo or schedule a personalized walkthrough at https://calendly.com/sortifyafrica/30min. We'll show you exactly how Sortify transforms waste management from boring to brilliant! 🌟",
  },
  pricing: {
    keywords: ["price", "pricing", "cost", "how much", "payment", "subscription"],
    response:
      "Great question! 💵 Our pricing is flexible and tailored to your needs and scale. We believe in fair pricing for maximum impact! For the detailed breakdown, chat with our team at sortifyafrica@gmail.com or schedule a consultation at https://calendly.com/sortifyafrica/30min. We'll find the perfect plan for you! 🎯",
  },
  sustainability: {
    keywords: ["sustainable", "sustainability", "environment", "eco", "green", "climate"],
    response:
      "Now THIS is what we're all about! 🌍💚 Sortify is on a mission to make sustainability the norm. We help reduce contamination in recycling, increase proper waste sorting, and educate communities about environmental responsibility. Every sort counts, and together we can make a real impact on our planet! 🌱✨",
  },
  technology: {
    keywords: ["technology", "tech", "ai", "iot", "smart", "how it works"],
    response:
      "Tech nerds, this one's for you! 🤓 Sortify uses cutting-edge technology:\n\n🤖 AI-powered image recognition (seriously smart!)\n📡 IoT smart bins with real-time monitoring\n☁️ Cloud-based analytics and reporting\n📱 Mobile app for easy access anywhere\n🎮 Gamification engine for engagement\n\nOur tech makes waste sorting simple, effective, and actually fun! 🚀",
  },
}

const GENERAL_RESPONSES = {
  math: {
    keywords: ["math", "calculate", "equation", "solve", "plus", "minus", "multiply", "divide"],
    response: "Ooh, math! 🧮 I can definitely help with calculations and equations. Fire away with your question! 😊",
  },
  weather: {
    keywords: ["weather", "rain", "sunny", "temperature", "forecast"],
    response:
      "I don't have real-time weather data (I wish! ☀️), but I can tell you about Sortify! Is there anything about our platform you'd like to know? 🌍",
  },
  time: {
    keywords: ["time", "what time", "current time", "clock"],
    response: `It's ${new Date().toLocaleTimeString()} right now! ⏰ Anything else I can help you with? 😊`,
  },
  greeting: {
    keywords: ["how are you", "how's it going", "what's up"],
    response:
      "I'm doing fantastic, thanks for asking! 😄 I'm here and ready to help you learn about Sortify or answer any questions you've got. What can I do for you today? 🚀",
  },
  thanks: {
    keywords: ["thank", "thanks", "appreciate", "grateful"],
    response: "You're so welcome! 🙌 Happy to help anytime. Got any other questions? I'm all ears! 👂",
  },
}

function findBestMatch(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase()

  // Check Sortify knowledge base first
  for (const [category, data] of Object.entries(KNOWLEDGE_BASE)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        return data.response
      }
    }
  }

  // Check general responses for flexible question answering
  for (const [category, data] of Object.entries(GENERAL_RESPONSES)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        return data.response
      }
    }
  }

  // Improved default response for general questions
  return "That's an interesting question! While I'm primarily here to help with Sortify-related inquiries, I can also assist with general questions. Feel free to ask me about:\n• Sortify's features and technology\n• Our team and mission\n• Solutions for customers, users, and partners\n• Investment opportunities\n• Contact information\n\nOr ask me anything else - I'll do my best to help!"
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    // Get the last user message
    const lastMessage = messages[messages.length - 1]
    const userContent = lastMessage.content

    // Find best matching response
    const response = findBestMatch(userContent)

    return Response.json({ message: response })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json(
      {
        message:
          "Sorry, I encountered an error. Please try contacting us directly at sortifyafrica@gmail.com or visit our contact page.",
      },
      { status: 500 },
    )
  }
}
