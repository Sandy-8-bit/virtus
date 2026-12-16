import Link from "next/link";
import Image from "next/image";

const clients = [
  { name: "Avery Bennett", date: "2025-04-12", amount: "$108,551", status: "Completed", remarks: "Processed successfully" },
  { name: "ManikaVasagam", date: "2025-05-23", amount: "$175,000", status: "Completed", remarks: "Processed successfully" },
  { name: "Morgan Patel", date: "2025-06-18", amount: "$235,400", status: "Completed", remarks: "Processed successfully" },
  { name: "Taylor Brooks", date: "2025-07-29", amount: "$310,250", status: "Completed", remarks: "Processed successfully" },
  { name: "Riley Chen", date: "2025-09-04", amount: "$425,600", status: "Completed", remarks: "Processed successfully" },
  { name: "Cameron Hayes", date: "2025-10-16", amount: "$512,900", status: "Completed", remarks: "Processed successfully" },
  { name: "Jagadeeshan", date: "2025-11-21", amount: "$640,750", status: "Completed", remarks: "Processed successfully" },
  { name: "Shanmugha Pandian", date: "2025-12-15", amount: "$725,300", status: "Completed", remarks: "Processed successfully" },
  { name: "Santhosh", date: "2026-01-19", amount: "$894,100", status: "Completed", remarks: "Processed successfully" },
  { name: "Quinn Foster", date: "2026-02-12", amount: "$1,075,000", status: "Completed", remarks: "Processed successfully" },
];

const rowCountries = [
  { flag: "us", name: "United States" },
  { flag: "in", name: "India" },
  { flag: "in", name: "India" },
  { flag: "in", name: "India" },
  { flag: "gb", name: "United Kingdom" },
  { flag: "de", name: "Germany" },
  { flag: "au", name: "Australia" },
  { flag: "us", name: "United States" },
  { flag: "in", name: "India" },
  { flag: "gb", name: "United Kingdom" },
];

export default function DashboardPage() {
  return (
    <main className="client-dashboard">
      <header className="dashboard-header"><Link href="/" className="dashboard-brand">VIRTUSS <span>Dashboard</span></Link><Link href="/">Back to home</Link></header>
      <div className="dashboard-content">
        <p className="eyebrow">Dashboard</p>
        <h1>Hello, welcome!</h1>
        <div className="dashboard-title"><div><h2>Client Details</h2><p>Fictional sample records</p></div><span>10 clients</span></div>
        <div className="table-scroll" role="region" aria-label="Client details" tabIndex={0}>
          <table><thead><tr><th scope="col">S.No</th><th scope="col">Client Name</th><th scope="col">Date</th><th scope="col">Amount</th><th scope="col">Status</th><th scope="col">Remarks</th></tr></thead>
            <tbody>{[...clients].reverse().map((client, index) => <tr key={client.name}><td>{String(index + 1).padStart(2, "0")}</td><th scope="row"><Image className="client-flag" src={`/flags/${rowCountries[index].flag}.svg`} alt={rowCountries[index].name} width={25} height={17} />{client.name}</th><td><time dateTime={client.date}>{client.date}</time></td><td>{client.amount}</td><td><span className={`client-status ${client.status.toLowerCase().replace(" ", "-")}`}>{client.status}</span></td><td>{client.remarks}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
