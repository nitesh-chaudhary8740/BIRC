const TabShell = ({ children }) => {
  return (
    <div
      className="
        bg-white border border-gray-200 rounded-lg shadow-sm
        overflow-hidden
      "
    >
      <div
        className="
          max-h-[60vh] 
          overflow-y-auto
        "
      >
        {children}
      </div>
    </div>
  );
};

export default TabShell;