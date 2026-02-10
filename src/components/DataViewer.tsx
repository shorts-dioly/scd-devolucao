
import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { COLUMNS, CORPORATE_BLUE } from '../constants';

interface DataViewerProps {
  records: MaterialRecord[];
}

export const DataViewer: React.FC<DataViewerProps> = ({ records }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = records.filter(r => 
    Object.values(r).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="px-8 py-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Visualização de Dados</h2>
          <p className="text-sm text-gray-500">Exibindo registros armazenados na planilha 'Dados'.</p>
        </div>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Pesquisar em todas as colunas..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#004a99] outline-none text-sm transition-all"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr style={{ backgroundColor: CORPORATE_BLUE }} className="text-white text-xs font-bold uppercase tracking-wider">
              {COLUMNS.map((col, idx) => (
                <th key={idx} className="px-6 py-4 whitespace-nowrap">{col}</th>
              ))}
              <th className="px-6 py-4 whitespace-nowrap text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors text-sm text-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-[#004a99]">{record.rep}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 border border-gray-200 uppercase">
                      {record.itemType}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">{record.identification}</td>
                  <td className="px-6 py-4 min-w-[200px] truncate">{record.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.quantity}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">{record.sealIn || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">{record.sealOut || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.serialNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.process}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.city}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.agency}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.natureCode}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{record.examNature}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="text-gray-400 hover:text-[#004a99] transition-colors p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={COLUMNS.length + 1} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-gray-400 font-medium">Nenhum registro encontrado.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
        <div>Total de registros: {filteredRecords.length}</div>
        <div className="flex items-center space-x-1">
          <span className="text-[#004a99]">Conexão Segura com Banco de Dados Google Sheets</span>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
