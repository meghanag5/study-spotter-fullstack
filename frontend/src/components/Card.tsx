type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`border p-4 rounded-lg shadow bg-white dark:bg-gray-800 ${className}`}>
      {children}
    </div>
  );
}