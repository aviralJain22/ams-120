export default function ClientInfoPanel({ client }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5 mb-6">
      <h2 className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-4">Client Information</h2>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" value={client.name} />
        <Field label="Phone" value={client.phone} />
        <Field
          label="Address"
          value={`${client.address.line1}, ${client.address.city}, ${client.address.state} – ${client.address.zip}`}
        />
        <Field label="Email" value={client.email} />
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500 font-medium mb-0.5">{label}</p>
      <p className="text-slate-100 text-sm font-semibold">{value}</p>
    </div>
  );
}
