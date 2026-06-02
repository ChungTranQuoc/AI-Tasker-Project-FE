function ClientAIAssistant() {
  return (
    <div className="rounded-xl bg-[#123f32] p-6 text-white">
      <h2 className="text-xl font-bold">AI Assistant</h2>

      <p className="mt-4 text-sm text-white/80">
        I can help you clarify requirements, find suitable experts, and improve
        your project brief.
      </p>

      <button className="mt-5 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#123f32]">
        Start Assistant
      </button>
    </div>
  );
}

export default ClientAIAssistant;