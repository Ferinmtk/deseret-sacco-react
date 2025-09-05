import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Resources() {
  return (
    <>
      <Header />

      {/* Header Section */}
      <div className="resources-header text-center py-5 bg-light">
        <h1>Resources</h1>
        <p>Access forms, downloads, circulars, news, and more</p>
      </div>

      {/* Resources Grid */}
      <div className="resources-container container my-5">
        <div className="row">
          {/* Resource card 1 */}
          <div className="col-md-3 mb-4">
            <div className="resource-card p-3 border rounded text-center">
              <h3>Forms</h3>
              <p>Download membership, loan application, and other SACCO forms.</p>
              <a href="#" className="btn btn-primary btn-sm">Download</a>
            </div>
          </div>

          {/* Resource card 2 */}
          <div className="col-md-3 mb-4">
            <div className="resource-card p-3 border rounded text-center">
              <h3>Downloads</h3>
              <p>Access reports, financial statements, and other important files.</p>
              <a href="#" className="btn btn-primary btn-sm">View</a>
            </div>
          </div>

          {/* Resource card 3 */}
          <div className="col-md-3 mb-4">
            <div className="resource-card p-3 border rounded text-center">
              <h3>Circulars</h3>
              <p>Stay updated with official SACCO circulars and announcements.</p>
              <a href="#" className="btn btn-primary btn-sm">Read</a>
            </div>
          </div>

          {/* Resource card 4 */}
          <div className="col-md-3 mb-4">
            <div className="resource-card p-3 border rounded text-center">
              <h3>News</h3>
              <p>Read the latest updates, events, and news about our SACCO.</p>
              <a href="#" className="btn btn-primary btn-sm">Explore</a>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
