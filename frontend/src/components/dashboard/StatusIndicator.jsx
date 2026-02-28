export default function StatusIndicator({ connected }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-3 h-3 rounded-full ${
          connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
        }`}
      />
      <span
        className={`text-sm font-medium ${
          connected ? 'text-green-600' : 'text-red-600'
        }`}
      >
        {connected ? 'Live' : 'Disconnected'}
      </span>
    </div>
  );
}
