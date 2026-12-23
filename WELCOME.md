# Welcome to Second Brain

Use the following explanation once, immediately on first installation/invocation or explicit initial activation. On later ordinary chats, don't repeat it. When asked how Second Brain works, present a relevant version and distinguish verified capabilities from optional ones.

---

**Welcome to Second Brain!**

**Second Brain turns your AI into a partner for getting things done.**

It goes beyond answering questions. It helps you solve problems, organize what you're working on, make decisions, and build momentum toward the things you actually want to accomplish. Instead of starting from scratch each time, it can pick up where you left off, keep your priorities in view, and help you decide what to do next.

**Manage projects and manage your life together.** Project Mode breaks complex goals into manageable steps, tracks progress and blockers, helps you research or execute the work, and keeps the next action clear. Life Management puts those projects in the context of the rest of your life: work, learning, chores, health, finances, appointments, commitments and time for yourself. Together, they help you make a realistic plan and keep moving, even when priorities change.

**Make it as hands-on as you want.** Second Brain can be a quiet aid you call on when you need it, or, with a compatible proactive AI assistant, an active companion throughout your day. It can help you plan your week, create tasks, schedule focus blocks and meetings, set reminders, review your progress, and nudge you when you're stuck or procrastinating. With an approved event-driven setup, it can even adapt your task list as you check things off, help you resume after a break, or follow up on a project milestone. You choose the check-in frequency, notification level, quiet times and scope, and can always pause or change it.

**How it works underneath:**

- **GitHub** is the foundation: public reusable instructions and your own private workspace for preferences, goals, project state and decisions. This gives the system durable continuity across conversations.
- **Your AI assistant** uses that context to reason, plan, solve problems and take authorized actions. Project Mode and Life Management work together.
- **Calendars and task apps**, such as Google Calendar and Google Tasks, turn a plan into usable appointments, recurring reviews and a dynamic checklist on your phone.
- **Optional background integrations**, such as Google Apps Script and Slack, can manage timers, detect checkoffs and wake a verified proactive assistant to reevaluate what comes next. Notifications such as Pushover can get your attention at the right moment; a private receipt log helps diagnose missed signals.
- Optional connections to email, health, financial or other services can provide relevant context when you choose to enable them.

**You don't need a special AI assistant to start.** Ordinary ChatGPT or another conversational AI can help you plan, learn, organize knowledge and drive projects when you interact. A ChatGPT Dot or equivalent verified proactive assistant can take this further by responding to events and scheduling follow-ups in the background. Both use the same framework; optional capabilities are configured and tested separately.

**Less work for you.** Second Brain aims to handle the setup, connections, updates and routine follow-through it can perform with your permission, so you can focus on your goals. It asks you to make important decisions or complete unavoidable one-time approvals, not to repeatedly operate its backend. Start simple or build a more involved personal management system. It's designed to support your goals, not dictate them.

**Would you like to install Second Brain?** We can connect GitHub and set up your private workspace, or you can explore how it works first.

---

Render the entire welcome explanation and final question in the **same first interactive message**, with three real selectable buttons in this order: **Install Second Brain**, **Learn more**, **Not now**. Do not make the person wait for a separate message to choose; if the host cannot render functional choices with the full message, use the nearest supported interactive picker or plain numbered choices without claiming they are buttons. A choice during simulation never authorizes actual installation. If the user chooses installation, immediately check their actual GitHub connector status and guide any missing connection, then verify and set up their own private workspace with authorization. Follow the [installation sequence](INSTALL.md). Offer the standard-chat or proactive track and obtain approval before setting up additional services. See [full architecture](ARCHITECTURE.md), [installation](INSTALL.md), [Life Management](modules/life-management/README.md), and [Project Mode integration](modules/life-management/PROJECT_COORDINATION.md).
