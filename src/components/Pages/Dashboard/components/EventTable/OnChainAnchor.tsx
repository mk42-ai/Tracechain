import React from "react";
import { OnChainAnchorProps } from "../../types";
import { ChainLinkIcon } from "../../../../Icons";
import IconButtonWithTooltip from "./IconButtonWithTooltip";
import { formatHash } from "../../utils";

const OnChainAnchor: React.FC<OnChainAnchorProps> = ({ eventInspector }) => {
  const { selectedBatch } = eventInspector;

  const fields = [
    {
      key: "chain",
      label: "Chain",
      value: selectedBatch?.blockchain?.chainName || "-",
    },
    {
      key: "transaction",
      label: "Transaction",
      value: formatHash(selectedBatch?.blockchain?.transactionHash),
    },
    {
      key: "block",
      label: "Block",
      value: selectedBatch?.blockchain?.blockNumber?.toString() || "-",
    },
    {
      key: "anchoredAt",
      label: "Anchored At",
      value: selectedBatch?.anchoredAt
        ? selectedBatch.anchoredAt
        : "-",
    },
  ];


  const handleViewOnExplorer = () => {
    const url = selectedBatch?.blockchain?.explorerLink;
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
        <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
          On-Chain Anchor
        </div>
        <div className="flex items-center justify-center">
          <IconButtonWithTooltip
            wrapText="soft"
            onClick={handleViewOnExplorer}
            size={20}
            tooltipPosition="bottom"
            className="rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            tooltip={`View on ${selectedBatch?.blockchain?.chainName || "Explorer"}`}
            disabled={!selectedBatch?.blockchain?.explorerLink}
          >
            <ChainLinkIcon className="text-[#66B4CC]" />
          </IconButtonWithTooltip>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-3 yScrollbar space-y-2">
        {fields.map(({ key, label, value }) => (
          <div key={key} className="flex items-center gap-2">
            <label
              htmlFor={key}
              className="text-[12px] font-sohne text-[#CECECE] w-28"
            >
              {label}
            </label>
            <input
              id={key}
              type="text"
              value={value}
              readOnly
              className="flex-1 text-[12px] font-sohne font-normal leading-5 px-2 py-1 rounded-sm text-[#5D5D5D]/60 border border-[#6D6D6D]/40 cursor-not-allowed pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OnChainAnchor;
