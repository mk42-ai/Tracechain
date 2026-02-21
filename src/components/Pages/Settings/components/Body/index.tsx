import { JSX, useMemo, useState } from "react";
import Input from "../../../../LabeledInput";
import Select from "../../../../Select";
import Toggle from "../../../../Toggle";
// import { toast } from "react-toastify";

const SettingsBody = () => {
    const [activeTab, setActiveTab] = useState("All");
    const [profile, setProfile] = useState({ name: "MK", email: "mk@gmail.com" });
    const [workspace, setWorkspace] = useState({ name: "RTA Compliance Console", tenantId: "tenant-demo-rta-001" });
    const [retention, setRetention] = useState({ evidence: "365d", accessLog: "30d" });
    const displayTags = ["Environment: Production", "Sector: Public", "Owner: security@tracechain.dev"];
    const allowedRegions = ["eu-west-1 (primary)", "eu-central-1", "me-central-1"];
    const auditAlerts = ["secops@rta.gov", "oncall@tracechain.de"];
    const notificationAlerts = ["secops@rta.gov", "oncall@tracechain.de"];
    const [auditPolicies, setAuditPolicies] = useState([
        { title: "Block writes on integrity failure", desc: "Reject ingest requests when Merkle proof cannot be generated.", on: true },
        { title: "Require API key scopes", desc: "Requests without explicit scopes are denied by default.", on: true },
        { title: "Soft-fail on L2 outage", desc: "Queue anchors locally if the L2 chain is unavailable.", on: true },
    ]);
    const [notificationPolicies, setNotificationPolicies] = useState([
        { title: "Email on failed anchor", desc: "Send to on-call security group.", on: true },
        { title: "Email on blocked API key", desc: "Notify when brute-force is suspected.", on: true },
        { title: "Slack / Teams webhook", desc: "Stream security events to your SOC channel.", on: false },
    ]);
    const [authPolicies, setAuthPolicies] = useState([
        { title: "Enforce IP allow-list", desc: "Only allow calls from registered CIDR ranges.", on: true },
        { title: "Rotate keys every 30 days", desc: "Send reminders when keys are nearing expiry.", on: true },
        { title: "Require signed requests", desc: "HMAC signature required for high-risk endpoints.", on: false },
    ]);

    const togglePolicy = (title: string, items: { title: string; desc: string; on: boolean }[], setter: (val: typeof items) => void) => {
        setter(items.map((item) => (item.title === title ? { ...item, on: !item.on } : item)));
    };

    const toastTheme = {
        style: { background: "#0E1418", color: "#E6E6E6", border: "1px solid #2D7186" },
        progressStyle: { background: "#2D7186" },
        iconTheme: { primary: "#2D7186", secondary: "#0E1418" },
    };

    const profileSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-4">
            <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Profile</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Name"
                    value={profile.name}
                    onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                    inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
                />
                <Input
                    label="Email address"
                    value={profile.email}
                    onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                    inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
                />
            </div>
        </div>
    );

    const workspaceSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-3">
            <div>
                <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Workspace identity</p>
                <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">
                    Name and tenant identifiers used in audit reports and on-chain proofs.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Workspace name"
                    value={workspace.name}
                    onChange={(e) => setWorkspace((prev) => ({ ...prev, name: e.target.value }))}
                    inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
                />
                <Input
                    label="Tenant ID"
                    value={workspace.tenantId}
                    onChange={(e) => setWorkspace((prev) => ({ ...prev, tenantId: e.target.value }))}
                    inputClassName="h-11 bg-[#0E1418] border border-[#3A464F] rounded-md px-3 py-2.5 text-[13px] font-sohne font-normal leading-5 text-[#E0E0E0] placeholder:text-[#607078] outline-none focus:border-[#66B4CC] transition-colors"
                />
            </div>
            <div>
                <p className="text-[12px] font-sohne font-medium leading-5 text-[#9AB6BE]">Display tags</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {displayTags.map((tag) => (
                        <span key={tag} className="bg-[#0F3C4E] text-[#7FD0E8] border border-[#1F566A] px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );

    const retentionSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-3">
            <div>
                <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Data retention & regions</p>
                <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">
                    Control where evidence is stored and how long raw logs are kept.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                    label="Evidence retention"
                    value={retention.evidence}
                    onChange={(val) => setRetention((prev) => ({ ...prev, evidence: val }))}
                    options={[
                        { label: "365 days", value: "365d" },
                        { label: "180 days", value: "180d" },
                        { label: "90 days", value: "90d" },
                    ]}
                />
                <Select
                    label="Access log retention"
                    value={retention.accessLog}
                    onChange={(val) => setRetention((prev) => ({ ...prev, accessLog: val }))}
                    options={[
                        { label: "30 days", value: "30d" },
                        { label: "60 days", value: "60d" },
                        { label: "90 days", value: "90d" },
                    ]}
                />
            </div>
            <div>
                <p className="text-[12px] font-sohne font-medium leading-5 text-[#9AB6BE]">Allowed regions</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {allowedRegions.map((region) => (
                        <span key={region} className="bg-[#1E1E1E] text-[#A3A3A3] border border-[#3A3A3A] px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5">
                            {region}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );

    const auditSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-3">
            <div>
                <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Audit policies</p>
                <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">
                    Define how strict TraceChain should be when it detects anomalies.
                </p>
            </div>
            <div className="space-y-3">
                {auditPolicies.map((item) => (
                    <div key={item.title} className="bg-[#0E1418] border border-[#2F353A] rounded-md px-3 py-2 flex items-start justify-between gap-3">
                        <div>
                            <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">{item.title}</p>
                            <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">{item.desc}</p>
                        </div>
                        <Toggle checked={item.on} onChange={() => togglePolicy(item.title, auditPolicies, setAuditPolicies)} />
                    </div>
                ))}
            </div>
            <div>
                <p className="text-[12px] font-sohne font-medium leading-5 text-[#9AB6BE]">Alert recipients</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {auditAlerts.map((email) => (
                        <span key={email} className="bg-[#1E1E1E] text-[#A3A3A3] border border-[#3A3A3A] px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5">
                            {email}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );

    const notificationsSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-3">
            <div>
                <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Notifications & alerts</p>
                <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">
                    Decide who gets alerted when something unusual happens.
                </p>
            </div>
            <div className="space-y-3">
                {notificationPolicies.map((item) => (
                    <div key={item.title} className="bg-[#0E1418] border border-[#2F353A] rounded-md px-3 py-2 flex items-start justify-between gap-3">
                        <div>
                            <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">{item.title}</p>
                            <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">{item.desc}</p>
                        </div>
                        <Toggle checked={item.on} onChange={() => togglePolicy(item.title, notificationPolicies, setNotificationPolicies)} />
                    </div>
                ))}
            </div>
            <div>
                <p className="text-[12px] font-sohne font-medium leading-5 text-[#9AB6BE]">Alert recipients</p>
                <div className="flex flex-wrap gap-2 mt-2">
                    {notificationAlerts.map((email) => (
                        <span key={email} className="bg-[#1E1E1E] text-[#A3A3A3] border border-[#3A3A3A] px-3 py-1 rounded-full text-[12px] font-sohne font-normal leading-5">
                            {email}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );

    const authSection = (
        <div className="bg-glass rounded-2xl border border-[#1F3C44] p-4 space-y-3">
            <div>
                <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">Authentication defaults</p>
                <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">
                    Harden API access across all keys and integrations.
                </p>
            </div>
            <div className="space-y-3">
                {authPolicies.map((item) => (
                    <div key={item.title} className="bg-[#0E1418] border border-[#2F353A] rounded-md px-3 py-2 flex items-start justify-between gap-3">
                        <div>
                            <p className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6]">{item.title}</p>
                            <p className="text-[12px] font-sohne font-normal leading-5 text-[#9AB6BE]">{item.desc}</p>
                        </div>
                        <Toggle checked={item.on} onChange={() => togglePolicy(item.title, authPolicies, setAuthPolicies)} />
                    </div>
                ))}
            </div>
        </div>
    );

    const allSections = [profileSection, workspaceSection, retentionSection, auditSection, notificationsSection, authSection];

    const sectionsByTab: Record<string, JSX.Element[]> = useMemo(
        () => ({
            All: allSections,
            Profile: [profileSection],
            "Workspace identity": [workspaceSection],
            "Data retention & regions": [retentionSection],
            "Audit policies": [auditSection],
            "Notifications & alerts": [notificationsSection],
            "Authentication defaults": [authSection],
        }),
        [profileSection, workspaceSection, retentionSection, auditSection, notificationsSection, authSection]
    );

    const tabs = Object.keys(sectionsByTab);
    const visibleSections = sectionsByTab[activeTab] ?? allSections;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: hook up API call
        console.log("Settings payload", {
            profile,
            workspace,
            retention,
            auditPolicies,
            notificationPolicies,
            authPolicies,
        });
        // toast.success("Settings saved (mock). Wire API to persist.", toastTheme);
    };

    return (
        <form className="mt-3 space-y-4" onSubmit={handleSubmit}>
            <div className="flex gap-4">
                <div className="w-56 bg-[#0E1418] border border-[#1F3C44] rounded-xl p-2 space-y-1 self-start">
                    {tabs.map((item) => (
                        <div
                            key={item}
                            onClick={() => setActiveTab(item)}
                            className={`px-3 py-2 rounded-md text-[13px] font-sohne font-medium leading-5 cursor-pointer ${activeTab === item ? "bg-[#0F3C4E] text-[#7FD0E8]" : "text-[#CECECE] hover:bg-[#1B2830]"}`}
                        >
                            {item}
                        </div>
                    ))}
                </div>

                <div className="flex-1 space-y-4 yScrollbar h-[calc(100vh-100px)] pe-2">
                    {visibleSections}
                    <div className="flex justify-end">
                        <button type="submit" className="bg-[#2D7186] hover:bg-[#3690ad] transition-colors text-[13px] font-sohne font-medium leading-5 text-[#FAF9F6] px-5 py-2.5 rounded-md">
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default SettingsBody;
