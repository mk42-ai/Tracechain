import { RequestDetailsData } from "../types";

interface RequestDetailsProps {
  data: RequestDetailsData;
}

const RequestDetails = ({ data }: RequestDetailsProps) => {
  return (
    <div className="bg-glass rounded-2xl border border-[#1F3C44] shadow-lg overflow-hidden">
      <div className="bg-gradient-linear px-4 py-2 flex items-center gap-2">
        <span className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
          Request details
        </span>
        <span className="text-[12px] font-sohne font-medium leading-4 text-[#7FD0E8]">
          Selected Request :
        </span>
        <span className="text-[12px] font-sohne font-semibold leading-4 text-[#E6E6E6]">
          {data.selectedKey}
        </span>
      </div>

      <div className="p-5 space-y-5">
        <div className="space-y-2">
          <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Masked secret</p>
          <div className="bg-[#0E1418] border border-[#3A464F] rounded-md p-3 space-y-2">
            <div className="text-[12px] font-sohne font-semibold leading-4 text-[#9AB6BE]">API key</div>
            <div className="text-[13px] font-mono font-normal leading-5 text-[#E0E0E0]">{data.apiKeyMasked}</div>
          </div>
          <p className="text-[13px] font-sohne font-normal leading-5 text-[#9AB6BE]">
            For security reasons, the full secret is only shown immediately after creation.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Scope &amp; environment</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#1A1F22] border border-[#2F353A] rounded-md px-3 py-2 space-y-1">
              <div className="text-[12px] font-sohne font-medium leading-4 text-[#9AB6BE]">Environment</div>
              <div className="text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0]">{data.environment}</div>
            </div>
            <div className="bg-[#1A1F22] border border-[#2F353A] rounded-md px-3 py-2 space-y-1">
              <div className="text-[12px] font-sohne font-medium leading-4 text-[#9AB6BE]">Created</div>
              <div className="text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0]">{data.createdAt}</div>
            </div>
            <div className="bg-[#1A1F22] border border-[#2F353A] rounded-md px-3 py-2 space-y-1">
              <div className="text-[12px] font-sohne font-medium leading-4 text-[#9AB6BE]">Last used</div>
              <div className="text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0]">
                {data.lastUsed} • {data.lastUsedContext}
              </div>
            </div>
            <div className="bg-[#1A1F22] border border-[#2F353A] rounded-md px-3 py-2 space-y-1">
              <div className="flex items-center justify-between">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#9AB6BE]">Owner</div>
                <button className="text-[11px] font-sohne font-medium leading-4 text-[#7FD0E8] underline">Copy</button>
              </div>
              <div className="text-[13px] font-sohne font-normal leading-5 text-[#7FD0E8]">{data.owner}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.scopes.map((scope) => (
              <span
                key={scope}
                className="bg-[#2F2F2F] text-[#A3A3A3] border border-[#3A3A3A] px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5"
              >
                {scope}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Audit trail</p>
          <div className="bg-[#0E1418] border border-[#3A464F] rounded-md p-3">
            <p className="text-[12px] font-mono font-normal leading-5 text-[#CECECE] whitespace-pre-line">{data.auditTrail}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
