// This object maps a citation key to its location in the PDF.
// You will need to manually find and adjust these coordinates.
// 'pageNumber' is the page in the PDF (1-based index).
// 'styles' are CSS properties for the highlight box.
//
// HOW TO GET COORDINATES:
// 1. Run the app and open browser dev tools.
// 2. Inspect the `.pdf-page-wrapper` for the correct page.
// 3. Add a new <div> inside it manually (e.g., <div style="position:absolute; background:red;"></div>)
// 4. Adjust 'top', 'left', 'width', 'height' until it covers the text.
// 5. Copy those values here. Use percentages (%) to be responsive.

export const HIGHLIGHT_MAP = {
  // [1] "Maersk's results continued to improve..."
  citation_1_page_3: {
    pageNumber: 3,
    styles: {
      top: '22%',
      left: '7.1%',
      width: '85.8%',
      height: '2.8%'
    }
  },
  
  // [2] "EBITDA increased to USD 2.3bn..."
  citation_2_page_5: {
    pageNumber: 5,
    styles: {
      top: '25.5%',
      left: '7.1%',
      width: '85.8%',
      height: '2.8%'
    }
  },

  // [3] "Gain on sale of non-current assets..."
  citation_3_page_15: {
    pageNumber: 15,
    styles: {
      top: '32.3%',
      left: '7.5%',
      width: '38%',
      height: '2%'
    }
  }
};

