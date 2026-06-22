import ChatInterface from "@/components/ChatInterface";

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-lichen">Ask anything</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mist sm:text-4xl">
          AI Sustainability Assistant
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-mist/55">
          Get concise, actionable answers grounded in your own footprint data.
        </p>
      </div>

      <ChatInterface />
    </div>
  );
}
