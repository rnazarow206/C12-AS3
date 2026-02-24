import { BiBox, BiRocket } from "react-icons/bi";
import { FiAlertOctagon, FiFileText } from "react-icons/fi";

const Stats = () => {
  const stats = [
    {
      label: 'Ähli sargytlar',
      value: 0,
      icon: <BiRocket className="w-8 h-8 text-orange-500" />,
      bgColor: 'bg-orange-50',
    },
    {
      label: 'Ýerine ýetirilýän sargytlar',
      value: 0,
      icon: <FiFileText className="w-8 h-8 text-blue-600" />,
      bgColor: 'bg-indigo-50',
    },
    {
      label: 'Ýerine ýetirilen sargytlar',
      value: 0,
      icon: <BiBox className="w-8 h-8 text-green-500" />,
      bgColor: 'bg-green-50',
    },
    {
      label: 'Ýatyrylan sargytlar',
      value: 0,
      icon: <FiAlertOctagon className="w-8 h-8 text-red-500" />,
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 gap-4 max-w-md">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`${stat.bgColor} rounded-2xl p-4 flex items-center transition-transform hover:scale-[1.02] cursor-pointer`}
        >
          {/* Контейнер для иконки */}
          <div className="bg-white p-2 rounded-xl shadow-sm flex items-center justify-center">
            {stat.icon}
          </div>

          {/* Текст */}
          <div className="ml-6">
            <div className="text-lg font-bold text-gray-900">{stat.value}</div>
            <div className="text-gray-500 text-xs">
              {stat.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;