import { ChatPanel } from "@/components/chat-panel";
import { SectionLabel } from "@/components/section-label";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

export function AssistantSection({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section
      id="assistant"
      className="scroll-mt-20 border-t border-line bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <SectionLabel>{messages.sections.assistantKicker}</SectionLabel>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.01em] sm:text-5xl">
            {messages.sections.assistantTitle}
          </h2>
        </div>

        <ChatPanel locale={locale} messages={messages.chat} />
      </div>
    </section>
  );
}
