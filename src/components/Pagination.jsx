import React from "react";

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const getPaginationItems = () => {
    const items = [];
    const siblingCount = 1; // How many pages to show on each side of current page

    // Logic: Always show first, last, current, and siblings
    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;

    // Always include page 1
    items.push(1);

    if (showLeftDots) {
      items.push("DOTS_LEFT");
    } else if (totalPages > 1) {
      // Fill in pages between 1 and the left sibling if no dots
      for (let i = 2; i < leftSiblingIndex; i++) {
        items.push(i);
      }
    }

    // Current page and its siblings
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
      if (i !== 1 && i !== totalPages) {
        items.push(i);
      }
    }

    if (showRightDots) {
      items.push("DOTS_RIGHT");
    } else if (totalPages > 1) {
      // Fill in pages between right sibling and last page if no dots
      for (let i = rightSiblingIndex + 1; i < totalPages; i++) {
        items.push(i);
      }
    }

    // Always include last page if it's not page 1
    if (totalPages > 1) {
      items.push(totalPages);
    }

    return items;
  };

  const paginationItems = getPaginationItems();

  return (
    <nav className="flex items-center justify-center gap-1 mt-12 mb-8 select-none">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 mr-2 rounded-xl border cursor-pointer border-white/10 text-amber-50/50 hover:text-amber-50 hover:bg-white/5 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed group"
      >
        <span className="group-hover:-translate-x-0.5 inline-block transition-transform">
          &larr;
        </span>
      </button>

      {/* Page Numbers & Dots */}
      <div className="flex items-center gap-2">
        {paginationItems.map((item, index) => {
          if (item === "DOTS_LEFT" || item === "DOTS_RIGHT") {
            return (
              <span
                key={`dots-${index}`}
                className="px-2 text-amber-50/30 animate-pulse cursor-pointer"
              >
                &bull;&bull;&bull;
              </span>
            );
          }

          const isActive = currentPage === item;

          return (
            <button
              key={item}
              onClick={() => onPageChange(item)}
              className={`
                min-w-10 h-10 px-2 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-[#282b30] scale-110 z-10 text-amber-50"
                    : "text-amber-50/60 hover:text-amber-50 hover:bg-white/5"
                }
              `}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 ml-2 rounded-xl border cursor-pointer border-white/10 text-amber-50/50 hover:text-amber-50 hover:bg-white/5 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed group"
      >
        <span className="group-hover:translate-x-0.5 inline-block transition-transform">
          &rarr;
        </span>
      </button>
    </nav>
  );
};

export default Pagination;
