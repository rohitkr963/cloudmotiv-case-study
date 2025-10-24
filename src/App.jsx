import React, { useState, useEffect } from 'react';
import PdfViewer from './components/PdfViewer';
import Analysis from './components/Analysis';
import { HIGHLIGHT_MAP } from './highlightMap'; // Import your coordinate map
import './App.css';

// Configure the worker for react-pdf
// This is critical for it to work in modern browsers
import { pdfjs } from 'react-pdf';
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

function App() {
  // This state controls which item is highlighted.
  // It will store a key from your HIGHLIGHT_MAP, or null.
  const [highlightKey, setHighlightKey] = useState(null);

  // Get the highlight data (page and styles) from the map
  const highlightData = HIGHLIGHT_MAP[highlightKey] || null;

  // Auto-scroll to highlighted page when highlightKey changes
  useEffect(() => {
    if (highlightData) {
      const pageElement = document.getElementById(`pdf-page-${highlightData.pageNumber}`);
      if (pageElement) {
        pageElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [highlightKey, highlightData]);

  return (
    <div className="app-container">
      <div className="pdf-viewer-container">
        <PdfViewer 
          file="/Maersk Q2 2025 Interim Report.pdf" 
          highlightData={highlightData}
        />
      </div>
      <div className="analysis-container">
        <Analysis setHighlightKey={setHighlightKey} />
      </div>
    </div>
  );
}

export default App;

