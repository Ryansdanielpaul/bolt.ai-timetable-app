import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Zap, Calendar, Download, RefreshCw } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import TimetableView from './TimetableView';

const TimetableGenerator: React.FC = () => {
  const { batches, timetables, generateTimetable } = useData();
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTimetable, setCurrentTimetable] = useState<any>(null);

  const handleGenerate = async () => {
    if (!selectedBatchId) return;
    
    setIsGenerating(true);
    try {
      const newTimetable = await generateTimetable(selectedBatchId);
      setCurrentTimetable(newTimetable);
    } catch (error) {
      console.error('Error generating timetable:', error);
    }
    setIsGenerating(false);
  };

  const existingTimetable = selectedBatchId 
    ? timetables.find(tt => tt.batchId === selectedBatchId)
    : null;

  return (
    <div className="space-y-6">
      {/* Generator Controls */}
      <GlassCard className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            AI-Powered Timetable Generator
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Batch
            </label>
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-black/30 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            >
              <option value="">Choose a batch...</option>
              {batches.map(batch => (
                <option key={batch.id} value={batch.id}>
                  {batch.name} - {batch.department}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-3">
            <Button
              onClick={handleGenerate}
              disabled={!selectedBatchId || isGenerating}
              className="flex items-center gap-2"
            >
              {isGenerating ? (
                <LoadingSpinner size="sm" />
              ) : (
                <Zap className="w-4 h-4" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Timetable'}
            </Button>

            {(existingTimetable || currentTimetable) && (
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => window.print()}
              >
                <Download className="w-4 h-4" />
                Export PDF
              </Button>
            )}
          </div>
        </div>

        {/* Algorithm Info */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">AI Algorithm Features</h4>
          <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
            <li>• Intelligent conflict resolution for teacher and room scheduling</li>
            <li>• Optimal distribution of subjects across the week</li>
            <li>• Respects teacher availability and maximum hours constraints</li>
            <li>• Allocates continuous slots for lab sessions</li>
            <li>• Maintains balanced daily workload (6-7 hours max)</li>
          </ul>
        </div>
      </GlassCard>

      {/* Generated Timetable */}
      {(currentTimetable || existingTimetable) && (
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Generated Timetable
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Batch: {batches.find(b => b.id === selectedBatchId)?.name}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Last updated: {new Date((currentTimetable || existingTimetable).lastModified).toLocaleString()}
              </span>
              <Button size="sm" variant="ghost" onClick={handleGenerate}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <TimetableView timetable={currentTimetable || existingTimetable} />
        </GlassCard>
      )}

      {/* Instructions */}
      {!selectedBatchId && (
        <GlassCard className="p-6">
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Select a batch to get started
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Choose a batch from the dropdown above to generate an AI-optimized timetable
            </p>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default TimetableGenerator;