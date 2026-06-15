import SMSInbox from "@/components/SMSInbox";

export default function AlertPage() {
  return (
    <div>
      <header className="px-5 pt-8 pb-5">
        <p className="eyebrow text-tide-deep mb-1">Messages</p>
        <h1 className="font-display text-3xl font-semibold text-seagrass leading-tight">
          SMS Inbox
        </h1>
        <p className="mt-1.5 text-sm text-ink/55">
          Alerts sent by MwaniGuard AI to your phone
        </p>
      </header>
      <SMSInbox />
    </div>
  );
}
