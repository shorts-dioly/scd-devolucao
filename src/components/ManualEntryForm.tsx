
import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { CORPORATE_BLUE } from '../constants';

interface ManualEntryFormProps {
  onSave: (data: MaterialRecord) => void;
}

export const ManualEntryForm: React.FC<ManualEntryFormProps> = ({ onSave }) => {
  const [formData, setFormData] = useState<Partial<MaterialRecord>>({
    quantity: 1,
    itemType: 'Equipamento'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      onSave({
        ...formData as MaterialRecord,
        timestamp: new Date().toISOString()
      });
      setFormData({ quantity: 1, itemType: 'Equipamento' });
      setLoading(false);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'quantity' ? parseInt(value) || 0 : value 
    }));
  };

  const InputField = ({ label, name, type = "text", placeholder = "", required = false }: any) => (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label} {required && <span className="text-red-500">*</span>}</label>
      <input
        type={type}
        name={name}
        value={(formData as any)[name] || ''}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#004a99] focus:border-transparent outline-none transition-all text-sm"
      />
    </div>
  );

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden max-w-4xl mx-auto">
      <div style={{ backgroundColor: CORPORATE_BLUE }} className="px-6 py-4 text-white">
        <h2 className="text-lg font-bold flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Cadastro Manual de Devolução
        </h2>
        <p className="text-xs opacity-80">Preencha todos os campos obrigatórios abaixo.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-[#004a99] uppercase mb-3 border-b pb-1">Identificação</h3>
            <InputField label="REP" name="rep" required placeholder="Ex: 2024-001" />
            <InputField label="ID" name="id" required placeholder="Ex: M-102" />
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo do Item</label>
              <select 
                name="itemType" 
                value={formData.itemType} 
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#004a99] outline-none text-sm"
              >
                <option>Equipamento</option>
                <option>Documento</option>
                <option>Vestuário</option>
                <option>Veículo</option>
                <option>Outros</option>
              </select>
            </div>
            <InputField label="Identificação" name="identification" placeholder="Número de controle" />
            <InputField label="Nº Série" name="serialNumber" placeholder="Serial original" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-bold text-[#004a99] uppercase mb-3 border-b pb-1">Detalhes do Item</h3>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Descrição</label>
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#004a99] outline-none text-sm h-24"
                placeholder="Descreva as condições do material..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <InputField label="Quantidade" name="quantity" type="number" required />
               <InputField label="Lacre Entrada" name="sealIn" placeholder="Lacre Origem" />
            </div>
            <InputField label="Lacre Saída" name="sealOut" placeholder="Lacre Destino" />
          </div>

          <div className="md:col-span-2 mt-4 space-y-1">
             <h3 className="text-xs font-bold text-[#004a99] uppercase mb-3 border-b pb-1 text-center">Procedência e Exame</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField label="Processo" name="process" placeholder="Nº do Processo" />
                <InputField label="Cidade" name="city" placeholder="Cidade de Origem" />
                <InputField label="Órgão" name="agency" placeholder="Órgão Solicitante" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Cód Natureza" name="natureCode" placeholder="Código" />
                <InputField label="Natureza do Exame" name="examNature" placeholder="Tipo de perícia" />
             </div>
          </div>
        </div>

        <div className="mt-10 flex justify-end space-x-4 border-t pt-6">
          <button
            type="button"
            onClick={() => setFormData({ quantity: 1, itemType: 'Equipamento' })}
            className="px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
          >
            Limpar Campos
          </button>
          <button
            type="submit"
            disabled={loading}
            style={{ backgroundColor: loading ? '#ccc' : CORPORATE_BLUE }}
            className="px-10 py-2.5 text-sm font-bold text-white rounded-lg shadow-lg hover:opacity-90 transition-all flex items-center"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Enviando...
              </>
            ) : (
              'Salvar Registro'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
