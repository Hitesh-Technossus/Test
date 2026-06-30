interface ReminderBannerProps {
  message: string
  onDismiss: () => void
}

export default function ReminderBanner({ message, onDismiss }: ReminderBannerProps) {
  return (
    <div className="reminder-banner" role="alert">
      <span>{message}</span>
      <button type="button" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  )
}
