// eslint-disable-next-line react/prop-types
export const Balance = ({ value }) => {
  return (
    <div className="pt-4 pl-9">
      <div className="inline-flex items-center px-4 py-2 bg-blue-500 rounded-lg text-white">
        <div className="font-bold text-lg">Your balance</div>
        <div className="ml-4 font-semibold text-lg">Rs {value}</div>
      </div>
    </div>
  );
};
