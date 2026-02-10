
import React, { useState, useRef } from 'react';
import { MaterialRecord, RecipientOption } from '../types';
import { RECIPIENT_OPTIONS } from '../constants';
import { toast } from 'react-hot-toast';

interface CsvImportProps {
  onImportComplete: (data: MaterialRecord[]) => void;
  onCancel: () => void;
}

export const CsvImport: React.FC<CsvImportProps> = ({ onImportComplete, onCancel }) => {
  const [step, setStep] = useState<'upload' | 'assign'>('upload');
  const [parsedData, setParsedData] = useState<Partial<MaterialRecord>[]>([]);
  const [repAssignments, setRepAssignments] = useState<Record<string, RecipientOption>>({});
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File): Promise<Partial<MaterialRecord>[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = (e.target?.result as string).replace(/^\uFEFF/, '');
          const lines = content.split(/\r?\n/).filter(l => l.trim() !== '');
          const records: Partial<MaterialRecord>[] = [];
          
          lines.slice(1).forEach(row => {
            const cols = row.split(';').map(c => c.replace(/^"|"$/g, '').trim());
            if (cols.length >= 14) {
              records.push({
                rep: cols[0], id: cols[1], itemType: cols[2], identification: cols[3],
                description: cols[4], quantity: parseInt(cols[5]) || 0, sealIn: cols[6], sealOut: cols[7],
                serialNumber: cols[8], process: cols[9], city: cols[10], agency: cols[11],
                natureCode: cols[12], examNature: cols[13], uid: Math.random().toString(36).substr(2, 9)
              });
            }
          });
          resolve(records);
        } catch (err) { reject(err); }
      };
      reader.readAsText(file, 'UTF-8');
    });
  };

  const handleFiles = async (files: FileList) => {
    setIsLoading(true);
    try {
      let allRecords: Partial<MaterialRecord>[] = [];
      for (let i = 0; i < files.length; i++) {
        const records = await processFile(files[i]);
        allRecords = [...allRecords, ...records];
      }

      if (allRecords.length === 0) throw new Error("Nenhum dado válido nos arquivos.");

      const uniqueReps = Array.from(new Set(allRecords.map(r => r.rep || 'Sem REP')));
      const initialAssignments: Record<string, RecipientOption> = {};
      uniqueReps.forEach(rep => initialAssignments[rep] = 'Policia Civil - PCPR');

      setParsedData(allRecords);
      setRepAssignments(initialAssignments);
      setStep('assign');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'assign') {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-200 animate-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Configurar Destinatários</h3>
            <p className="text-slate-500 text-sm">Agrupado por REP ({Object.keys(repAssignments).length} grupos encontrados)</p>
          </div>
          <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-black uppercase">
            {parsedData.length} itens totais
          </span>
        </div>
        
        <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
          {Object.keys(repAssignments).map(rep => (
            <div key={rep} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-colors">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm mr-4 font-bold text-xs">REP</div>
                <span className="font-bold text-slate-700">{rep}</span>
              </div>
              <select 
                value={repAssignments[rep]}
                onChange={(e) => setRepAssignments(prev => ({ ...prev, [rep]: e.target.value as RecipientOption }))}
                className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
              >
                {RECIPIENT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end space-x-3 border-t pt-6">
          <button onClick={onCancel} className="px-6 py-2 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">Descartar</button>
          <button 
            onClick={() => onImportComplete(parsedData.map(r => ({
              ...r as MaterialRecord, 
              recipient: repAssignments[r.rep || 'Sem REP'],
              timestamp: new Date().toISOString()
            })))}
            className="px-8 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-95"
          >
            Confirmar Importação
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
      className="flex flex-col items-center justify-center py-16 border-4 border-dashed border-slate-200 rounded-[40px] bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-300 transition-all group"
    >
      {isLoading ? (
        <div className="flex flex-col items-center animate-pulse">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="font-bold text-slate-600">Lendo arquivos...</p>
        </div>
      ) : (
        <>
          <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform shadow-indigo-100">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900">Arraste seus CSVs</h3>
          <p className="text-slate-500 text-sm mb-8 text-center max-w-xs">Suporta múltiplos arquivos simultâneos separados por ponto e vírgula (;).</p>
          
          <input 
            type="file" multiple accept=".csv" ref={fileInputRef} 
            onChange={(e) => e.target.files && handleFiles(e.target.files)} 
            className="hidden" 
          />
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="px-10 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl shadow-sm hover:shadow-xl hover:bg-white hover:border-indigo-200 transition-all flex items-center"
          >
            Selecionar Arquivos
            <svg className="w-5 h-5 ml-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
};