import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';

// Import the CSS for the text/annotation layers
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// This component receives the file path and highlight data as props
function PdfViewer({ file, highlightData }) {
  const [numPages, setNumPages] = useState(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  // This creates an array of numbers: [1, 2, 3, ..., numPages]
  const pages = Array.from(new Array(numPages || 0), (el, index) => index + 1);

  return (
    <Document 
      file={file} 
      onLoadSuccess={onDocumentLoadSuccess}
    >
      {pages.map((pageNumber) => (
        <div 
          key={pageNumber} 
          id={`pdf-page-${pageNumber}`}
          className="pdf-page-wrapper"
        >
          
          {/* This is the core logic!
            We only render the highlight box if the highlightData prop
            exists AND its pageNumber matches the current page.
          */}
          {highlightData && highlightData.pageNumber === pageNumber && (
            <div 
              className="highlight-box"
              style={{
                ...highlightData.styles,
                position: 'absolute',
                backgroundColor: 'rgba(255, 255, 0, 0.3)',
                pointerEvents: 'none',
                zIndex: 1
              }} 
            />
          )}

          {/* Render the PDF page */}
          <Page
            pageNumber={pageNumber}
            width={700} // You can adjust this width
            // Enable text layer for text selection
            renderTextLayer={true} 
          />
        </div>
      ))}
    </Document>
  );
}

export default PdfViewer;
