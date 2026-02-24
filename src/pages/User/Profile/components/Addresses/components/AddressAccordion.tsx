import React, { useState } from 'react';
import type { AddressT } from '../../../../../../types/User';
import { LuChevronDown, LuPencil, LuTrash2 } from 'react-icons/lu';

interface AddressAccordionProps {
  data: AddressT;
  index: number;
}

function AddressAccordion({ data, index }: AddressAccordionProps) {
  // Состояние для открытия/закрытия
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden mb-4 transition-all">
      {/* Заголовок (Кликабельная область) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 hover:bg-gray-100 transition-colors"
      >
        <span className="font-semibold text-gray-800 text-lg">
          {data.address}
        </span>
        <LuChevronDown 
          className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={20}
        />
      </button>

      {/* Выпадающее тело карточки */}
      <div 
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-5 border-t border-gray-100 space-y-4">
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-bold text-gray-900">Salgy:</span> {data.fullAddress}
            </p>
            <p>
              <span className="font-bold text-gray-900">Salgy barada ginishleyin:</span> {data.description}
            </p>
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-3 pt-2">
            <button 
              className="flex-1 flex items-center justify-center gap-2 border border-blue-600 text-blue-600 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-50 active:bg-blue-100 transition-colors"
              onClick={(e) => { e.stopPropagation(); /* ваша логика */ }}
            >
              <LuPencil size={16} />
              Üýtgetmek
            </button>
            <button 
              className="flex-1 flex items-center justify-center gap-2 border border-red-500 text-red-500 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50 active:bg-red-100 transition-colors"
              onClick={(e) => { e.stopPropagation(); /* ваша логика */ }}
            >
              <LuTrash2 size={16} />
              Pozmak
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddressAccordion;