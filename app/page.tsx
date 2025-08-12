"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Instagram, CheckCircle, Sparkles } from "lucide-react"
import jsPDF from "jspdf"

export default function HomePage() {
  const samplePrompts = [
    "Act like a millionaire mentor. I'm a broke college student with zero funds. Give me a detailed, step-by-step plan to make my first ¥10,000 online within 90 days.",
    "I only have 10 minutes per day to work on a side hustle. Based on my skills in [insert skill] and interests in [insert interest], recommend a highly profitable side hustle that fits my schedule.",
    "Hey ChatGPT, don't act successful. Act practical. Break down a real ¥0 to ¥5K journey someone can follow — no glamor, just execution.",
    "I want to transform my mindset, habits, and productivity in 90 days. Create a simple, structured plan with daily and weekly tasks — focused on personal growth, fitness, and skill development.",
    "Show me how to use AI and automation to build a 24/7 passive income business — with no upfront investment, low competition, and long-term sustainability.",
  ]

  const handleDownloadPDF = () => {
    // Prepare the content with all 61 prompts
    const pdfContent = `Top Secret Prompt 1 TO 61

1. Act like a millionaire mentor. I'm a broke college student with zero funds. Give me a detailed, step-by-step plan to make my first ¥10,000 online within 90 days.

2. I only have 10 minutes per day to work on a side hustle. Based on my skills in [insert skill] and interests in [insert interest], recommend a highly profitable side hustle that fits my schedule. Create a daily action plan that helps me start earning within 30 days.

3. Give me a low-effort, high-leverage side hustle I can do on weekends to build an income stream over 90 days.

4. Design a ¥10 to ¥10,000 escape plan that turns your free time, broken tech, and cracked confidence into digital leverage no skills, no team, just raw hunger.

5. Assume I'm a slow learner. Now teach me [insert subject] so simply, visually, and practically, that failing isn't even an option even if I try.

6. I want to transform my mindset, habits, and productivity in 90 days. Create a simple, structured plan with daily and weekly tasks — focused on personal growth, fitness, and skill development. Include clear strategies to overcome procrastination and stay consistent throughout.

7. I want to start a profitable local business with minimal investment. Based on my location in [insert city], suggest high-demand business ideas that require little capital. Give me a roadmap to validate, launch, and get my first customers in 30 days.

8. Act like a self-made entrepreneur who started with ¥0 and built a successful business. Explain, step by step, how anyone can do the same — starting from scratch, with no money, no contacts, and just a phone.

9. Hey ChatGPT, don't act successful. Act practical. Break down a real ¥0 to ¥5K journey someone can follow — no glamor, just execution.

10. What if I post one Reel every day for 30 days — but I don't want to look desperate or random. Can you give me a plan that turns attention into actual results? From planning to posting, tell me what to do each day — even if I have zero editing skills and overthink every caption.

11. How can I turn my thoughts into content that connects — and eventually, cash? Give me a roadmap to turn deep thoughts into digital leverage. 30 days. Let's go.

12. I want to learn trading in 30 days — without hype, losses, or confusion. Build me a simple daily plan to fix overtrading, impulsive entries, and FOMO through journaling, psychology, and chartwork.

13. I want to grow on YouTube in 2025 but I'm confused. What content format actually works: Shorts, livestreams, or long videos? Explain how the algorithm really works this year. And tell me what kind of content actually gets views and subs.

14. Show me how to use AI and automation to build a 24/7 passive income business — with no upfront investment, low competition, and long-term sustainability. Break it down step-by-step with tools, workflows, and real examples.

15. I love gaming — but I want to turn it into income. Not just streaming. Not just YouTube. Show me underrated ways to make money through mobile and PC games even if I'm starting with ¥0 and no audience.

16. Hi ChatGPT, I want to start a franchise business in India — something like Domino's, Momo Street, or any popular chain. How do I get started, what's the investment, and how do I know which one's right for me?

17. I want to start my own potato chips business from scratch in India — with limited money, basic equipment, and zero brand. How do I build it from my kitchen to local stores to regional fame? Give me a 30-day roadmap to go from test batch to first real customer.

18. I want to start a small business selling handwritten notes — digital or physical. I have neat handwriting, subject knowledge, and a phone. How can I turn this into a consistent income stream in 30 days, starting with ¥0? Give me a plan to create, promote, and sell — even if I have zero audience.

19. So, someone on Reddit figured out how to turn ChatGPT into an automated money printer — no code, no capital. Is it real? Risky? Repeatable? Break it down for me: what's the method, what are the risks, and how can I make it better before the loophole closes?

20. Help me build a system that works while I sleep — one that prints cash, gives me freedom, and never asks for permission. No investors. No bosses. Just digital leverage, automation, and grit.

21. Hi ChatGPT, I want to pay my college fees without asking anyone. I have access to Canva and some free time. Can you help me build a plan to start earning using Canva — even if I'm just a beginner? I need something low-investment but with real income potential.

22. I use Notion to stay organized. Can I turn my personal dashboards, habit trackers, or study planners into a product? Show me how to sell Notion templates on platforms like Gumroad — starting with ¥0.

23. I'm surrounded by local markets and online deals. Can I buy low and sell high even starting with just ¥500? Give me a plan for flipping books, gadgets, or fashion items to grow money fast.

24. I'm good at [insert skill: MS Word, coding basics, resume writing, speaking English]. Can I create a paid mini-course or host workshops online without being an expert? Give me a simple roadmap that works with zero audience and minimal tools.

25. Act like my personal finance coach. I want to get clarity on what I earn, spend, waste — and how I can save and grow my money. Ask what you need, then give me a simple plan I can actually stick to.

26. I want to build a daily writing habit — but I don't know what to write, how to stay consistent, or how to turn it into something valuable. Give me a 30-day writing challenge that improves my skills and helps me build an audience at the same time.

27. What's the smallest amount someone can flip into something life-changing? Asking for a friend... He's got ¥1,500 and a big dream — now he just needs the right plan.

28. I love using Pinterest and collecting aesthetic ideas. Can I turn this habit into a side hustle? Give me a step-by-step plan to make money with Pinterest — even if I don't have a blog, product, or audience yet.

29. I spend hours scrolling Reddit — reading niche posts, comments, and weirdly useful advice. Can I actually turn that into income or content? Give me a 30-day roadmap to use Reddit as a tool for research, idea mining, and digital leverage.

30. Tomorrow you are starting from scratch: no money, no job, no one you know. All you have is a laptop with internet access. Your goal: to earn 1 million dollars in 12 months. Explain the detailed roadmap you will follow step by step to achieve this goal.

31. You've got 2 hours, a Google Doc, and a folder full of screenshots. Your mission? Sell 25 copies of it for $249 each. What are you putting inside that doc — and who's buying?

32. I want to create a successful faceless YouTube channel with AI. What's the best niche, content style, and monetization strategy in 2025? Give me a 30-day plan to go from idea to first upload.

33. I'm a broke freelancer with zero momentum. Turn me into a 6-figure specialist in 90 days. Give me the exact roadmap skill, offer, positioning, and pipeline. Break it down like a hit list. No fluff.

34. Hey ChatGPT, there are too many options, too much noise. Can you give me just ONE simple online business idea I can start from my room — with no money, no team, and zero confusion? Break it down like I'm your younger sibling. Make it so simple, I can't mess it up.

35. I'm not trying to do more — I'm trying to get paid for what I already do. Act like an expert in hidden income. How can I turn my daily actions into money-making content, products, or services using ChatGPT — without adding extra work?

36. Act like a digital survivalist: How can you use AI tools, grit, and urgency to earn $2,000 online in the next 2 days? Break it down hour-by-hour — no fluff, just pure beast mode strategy.

37. I'm at rock bottom. Broke, burnt out, and barely confident. Give me a no-fluff 90-day rebuild plan — money, mindset, and momentum from scratch. Treat this like it's my comeback story.

38. Hey ChatGPT: If your life depended on making ¥1 million in 24 hours — no fluff, no theory — what's the fastest, most ruthless step-by-step execution plan?

39. I don't want trends. I want timeless, high-value skills that make money 10x over. Give me a list of digital skills, services, or products people will still pay for in 2026 — ones I can start learning or offering today, even with ¥0.

40. I don't want to be another freelancer chasing clients. I want to build a personal brand that makes clients come to me — on autopilot. What's the 30-day plan to turn my skills into a magnetic brand that attracts leads, sales, and respect?

41. Act like I've hit rock bottom — zero motivation, zero energy, total fog. Create my personal emergency protocol: Give me 5 physical actions, 1 wake up phrase, a clarity reset, and a 5-step checklist to reconnect with my purpose — like my life depends on it.

42. Hi ChatGPT, imagine you have only ¥50 in your wallet and a Wi-Fi connection. No fancy gear. No special talent. Tell me how would you turn that ¥50 into ¥5,000?

43. ChatGPT, imagine you have zero followers, no personal brand, and you're too shy to show your face on camera. You still need to build a faceless digital income stream using AI tools and make it work in 30 days. Break it down step-by-step like your life depends on it.

44. ChatGPT, I've got ¥0 in my pocket and zero audience. Now show me how you'd build a ¥5K/month digital product system using just free tools, AI, and zero inventory. Make it run on autopilot after setup with a monetization plan and a smart growth loop.

45. Act like my co-founder. I want to launch a digital service agency (like resume design, SEO audits, or branding) that actually sells. Break down the step-by-step plan to take me from ¥0 to ¥1,200/month fast, lean, and client-ready.

46. Give me a weekend money plan. I've got 6 hours free, ¥0 to invest, and a laptop. What should I build, post, or sell by Monday to make my first online income? Make it so simple I can't mess it up even if I've never sold anything before.

47. I want to launch a "one-person digital shop" this weekend just me, my laptop, and ¥0. Give me 3 high-demand, low effort digital products I can build and list in 48 hours.

48. I want to turn my everyday habits into income. If I scroll Instagram, watch YouTube, or chat on WhatsApp how can I flip that screen time into a side hustle? Give me 3 weird but smart ways to monetize my daily phone usage.

49. ChatGPT, you've got just one skill and you're determined to master it in 30 days. What's your 30-day plan to go from beginner to confident creator? And how will you turn that one skill into your first $1,000 online?

50. If I gave you a laptop, Wi-Fi, and a 7-day deadline to earn your first $100 online but you couldn't use ChatGPT what would you build, sell, or offer to hit that goal?

51. You've got just one weekend, a blank Notion page, and zero audience. What kind of digital product can you create, package, and sell by Sunday night without recording a single video or writing a full-blown course?

52. You wake up with zero followers but one powerful case study in your niche. How would you leverage that single win to land your first three paying clients in 7 days without spending a dime on ads?

53. You wake up and find your entire online presence wiped clean no portfolio, no followers, no website. But you still have your skills and your laptop. What's your 3-step plan to rebuild fast and land your first client in 7 days?

54. If you could teach one skill online no matter your current audience what would you teach, and how would you turn it into a $1,000 offer in 14 days? Bonus: You can only use free tools to launch it.

55. If you had to make $500 online this week with just your phone and zero budget what exact steps would you take starting today? No excuses. No fluff. Just raw strategy and execution.

56. If you could build a tiny digital product in 48 hours that solves one clear problem what would it be, and who is it for? What's your plan to launch and sell it fast?

57. If I had to get my first paying client by Friday using just DMs this is what I'd offer and how I'd pitch it. I'd start by identifying 10 people already posting content and offer a quick win they can't ignore.

58. If I had to build a digital product with just one Google Doc and $0 budget — what would I create, and how would I sell it in 7 days?

59. I want a project that is fully AI-powered and semi-automated. Provide me with 588 business models that require only a phone and generate $5,000 per month.

60. I've got just $10 in my pocket and 48 hours to turn it into $200 so I can surprise my sister with something she's been wishing for. What's the fastest, smartest play?

61. I've got just one weekend, $20 in my pocket, and a promise to take my best friend out for a surprise. How can I flip this $20 into $300 by Sunday night without leaving my house?`

    // Generate a styled PDF (white background, black text, centered title at 28px)
    const doc = new jsPDF({ unit: "pt", format: "a4" })

    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const marginX = 48
    const marginTop = 56
    const lineHeight = 22
    const maxLineWidth = pageWidth - marginX * 2

    // Background white (PDFs are white by default, but we fill to be explicit)
    doc.setFillColor(255, 255, 255)
    doc.rect(0, 0, pageWidth, pageHeight, "F")

    // Title
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(28)
    doc.text("Top Secrent Prompt 1-61", pageWidth / 2, marginTop, { align: "center" })

    // Body text
    doc.setFontSize(14)
    let cursorY = marginTop + 36

    // Remove the first heading line from content to avoid duplicate title in body
    const contentLines = pdfContent
      .split("\n")
      .slice(2) // drop the heading and the blank line after it
      .join("\n")

    const wrapped = doc.splitTextToSize(contentLines, maxLineWidth)

    wrapped.forEach((line: string) => {
      if (cursorY > pageHeight - 56) {
        doc.addPage()
        // Repaint white background explicitly on new page
        const w = doc.internal.pageSize.getWidth()
        const h = doc.internal.pageSize.getHeight()
        doc.setFillColor(255, 255, 255)
        doc.rect(0, 0, w, h, "F")
        doc.setTextColor(0, 0, 0)
        doc.setFontSize(14)
        cursorY = marginTop
      }
      doc.text(line, marginX, cursorY)
      cursorY += lineHeight
    })

    doc.save("Top-Secret-Prompts-Collection.pdf")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24 max-w-6xl mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-8 w-8 text-green-600 mr-3" />
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
              Top Secret Prompts Collection
            </h1>
            <Sparkles className="h-8 w-8 text-green-600 ml-3" />
          </div>
          <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
            Unlock the power of AI with our exclusive collection of money-making prompts. Transform your financial
            future with proven strategies for online income, side hustles, and entrepreneurship.
          </p>
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold mb-12 shadow-lg hover:shadow-xl transition-all"
            onClick={handleDownloadPDF}
          >
            <Download className="mr-2 h-5 w-5" />
            Get Your Prompts Now
          </Button>

          
        </div>
      </section>

      {/* About Section */}
      <section className="px-4 py-16 bg-gradient-to-br from-slate-50 to-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">What's Inside This Collection?</h2>
          <div className="text-lg text-slate-600 leading-relaxed space-y-6">
            <p>
              Our Top Secret Prompts Collection contains powerful AI prompts designed to help you build wealth, start
              profitable businesses, and create multiple income streams from scratch.
            </p>
            <p>
              Whether you're a broke student, aspiring entrepreneur, or looking to escape the 9-5 grind, these prompts
              will help you:
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900 text-xl mb-3">Build Wealth Fast</h3>
                <p className="text-slate-600">
                  Get step-by-step plans to make your first ¥10,000 online within 90 days, even starting with ¥0
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900 text-xl mb-3">Start Side Hustles</h3>
                <p className="text-slate-600">
                  Discover profitable side hustles that work with just 10 minutes a day and minimal investment
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-slate-900 text-xl mb-3">Automate Income</h3>
                <p className="text-slate-600">Build 24/7 passive income systems using AI and automation tools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-4">Sample Prompts</h2>
          <p className="text-xl text-slate-600 text-center mb-12">
            Here's a taste of the powerful prompts in your collection
          </p>
          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
            {samplePrompts.map((prompt, index) => (
              <Card
                key={index}
                className="border-2 border-slate-200 hover:border-green-400 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-md">
                      {index + 1}
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium text-sm">{prompt}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-slate-600 text-xl font-semibold">
              ...plus dozens more money-making prompts in the complete collection!
            </p>
          </div>
        </div>
      </section>

      {/* Download/Purchase Section */}
      <section className="px-4 py-16 bg-gradient-to-br from-green-50 to-green-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Ready to Transform Your Financial Future?
          </h2>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Download your complete collection of money-making prompts and start building the wealth and freedom you've
            always dreamed of.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-12 py-6 text-xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
            onClick={handleDownloadPDF}
          >
            <Download className="mr-3 h-6 w-6" />
            Download Free PDF
          </Button>
          <p className="text-sm text-slate-500 mt-6">✨ Instant download • No email required • 100% Free</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 mb-4 md:mb-0">© 2024 Top Secret Prompts Collection. All rights reserved.</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
          >
            <Instagram className="h-5 w-5" />
            <span>Follow us on Instagram</span>
          </a>
        </div>
      </footer>
    </div>
  )
}
