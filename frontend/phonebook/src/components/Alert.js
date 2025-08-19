const Alert = ({ type, message, onClose }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  
  return (
    <div className={`${bgColor} text-white p-4 rounded mb-4 flex justify-between`}>
      <span>{message}</span>
      <button onClick={onClose} className="font-bold">&times;</button>
    </div>
  );
};

export default Alert;