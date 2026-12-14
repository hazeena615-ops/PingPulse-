
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function PageLayout({ title, description, children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Navbar />

        <div className="dashboard-content">
          <div className="dashboard-heading">
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}

export default PageLayout;
