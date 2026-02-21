import Input from "../../../LabeledInput";

const quickScopes = [
  { label: "ingest:events", active: true },
  { label: "read:batches", active: true },
  { label: "read:explorer", active: false },
  { label: "admin:keys", active: false },
];

const QuickCreateKey = () => {
  return (
    <div className="bg-glass rounded-2xl border border-[#1F3C44] shadow-lg overflow-hidden">
      <div className="bg-gradient-linear px-4 py-2">
        <span className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">Quick create key</span>
      </div>
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="Key name"
            placeholder="e.g. rta-prod-ingestor"
            labelClassName="mb-2 text-[14px] font-sohne font-medium leading-5 text-[#F0F0F0]"
            inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
          />
          <Input
            label="Environment"
            placeholder="Production"
            labelClassName="mb-2 text-[14px] font-sohne font-medium leading-5 text-[#F0F0F0]"
            inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
          />
        </div>
        <div className="space-y-2 flex flex-col gap-1 m-0">
          <label className="text-[14px] font-sohne font-medium leading-5 text-[#F0F0F0]">Scopes</label>
          <div className="flex flex-wrap gap-2">
            {quickScopes.map((scope) => (
              <span
                key={scope.label}
                className={`${scope.active ? "bg-[#0F3C4E] text-[#7FD0E8] border border-[#1F566A]" : "bg-[#2F2F2F] text-[#A3A3A3] border border-[#3A3A3A]"} px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5`}
              >
                {scope.label}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-[12px] font-sohne font-normal leading-5 text-[#999] italic">
            New keys are masked after creation. Store them securely in your secrets manager.
          </p>
          <button className="bg-[#2D7186] hover:bg-[#3690ad] transition-colors text-[14px] font-sohne font-medium leading-5 text-[#FAF9F6] px-5 py-2.5 rounded-md w-full md:w-auto">
            Generate
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickCreateKey;
