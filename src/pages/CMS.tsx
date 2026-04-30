import React, { useState } from 'react';
import { 
  FileText, Folder, Upload, Search, MoreVertical, 
  Download, Eye, Trash2, ChevronRight, File, 
  Filter, Plus, Info, Clock, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CMS: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const documents = [
    { name: "Nexus_User_Manual_v2.pdf", date: "2024-03-12", size: "2.4 MB", cat: "Technical", icon: FileText },
    { name: "SLA_Agreement_Enterprise.pdf", date: "2024-03-10", size: "1.1 MB", cat: "Legal", icon: Shield },
    { name: "Marketing_Assets_Q1.zip", date: "2024-03-08", size: "45.8 MB", cat: "Marketing", icon: Folder },
    { name: "Hardware_Spec_Sheet.pdf", date: "2024-03-05", size: "850 KB", cat: "Technical", icon: FileText },
    { name: "Compliance_Cert_2024.pdf", date: "2024-03-01", size: "3.2 MB", cat: "Legal", icon: Shield },
  ];

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark">Document Manager</h1>
          <p className="text-text-muted mt-1">Centralized content and technical documentation.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsUploading(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Document Explorer */}
        <div className="flex-1 card-premium flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search files..."
                className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <button className="p-2 border border-border rounded-lg hover:bg-background transition-all">
              <Filter className="w-4 h-4 text-muted" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-background/50 border-b border-border sticky top-0 z-10">
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Filename</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Size</th>
                  <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Last Modified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {documents.map((doc, i) => (
                  <motion.tr 
                    key={doc.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelectedDoc(doc.name)}
                    className={cn(
                      "hover:bg-primary/5 transition-colors group cursor-pointer",
                      selectedDoc === doc.name ? "bg-primary/5" : ""
                    )}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <doc.icon className="w-5 h-5 text-primary/60" />
                        <span className="text-sm font-semibold text-dark">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-text-muted bg-background px-2 py-1 rounded border border-border">
                        {doc.cat}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-text-muted">{doc.size}</td>
                    <td className="px-6 py-4 text-xs text-text-muted">{doc.date}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-[400px] card-premium flex flex-col overflow-hidden bg-white">
          <AnimatePresence mode="wait">
            {selectedDoc ? (
              <motion.div
                key={selectedDoc}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex-1 flex flex-col"
              >
                <div className="p-6 border-b border-border bg-background/30">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-16 bg-white border-2 border-border rounded-lg flex items-center justify-center shadow-sm">
                      <FileText className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-white rounded-lg transition-all border border-transparent hover:border-border shadow-sm">
                        <Download className="w-4 h-4 text-muted" />
                      </button>
                      <button className="p-2 hover:bg-white rounded-lg transition-all border border-transparent hover:border-border shadow-sm">
                        <MoreVertical className="w-4 h-4 text-muted" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-dark mt-6">{selectedDoc}</h3>
                  <p className="text-xs text-text-muted mt-1 uppercase font-bold tracking-widest">PDF Document • 2.4 MB</p>
                </div>

                {/* PDF Mock Preview */}
                <div className="flex-1 p-6 bg-muted/20 overflow-y-auto">
                  <div className="bg-white aspect-[1/1.4] w-full shadow-lg rounded p-8 space-y-6">
                    <div className="h-4 bg-background w-3/4 rounded" />
                    <div className="h-2 bg-background w-full rounded" />
                    <div className="h-2 bg-background w-full rounded" />
                    <div className="h-2 bg-background w-5/6 rounded" />
                    <div className="h-32 bg-background/50 w-full rounded-lg flex items-center justify-center">
                      <Clock className="w-8 h-8 text-primary/20" />
                    </div>
                    <div className="h-2 bg-background w-full rounded" />
                    <div className="h-2 bg-background w-full rounded" />
                    <div className="h-2 bg-background w-4/5 rounded" />
                  </div>
                </div>

                <div className="p-6 border-t border-border bg-white flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-white border border-border rounded-lg text-sm font-bold text-dark hover:bg-background transition-all">Share Link</button>
                  <button className="flex-1 btn-primary text-sm">Full View</button>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted mb-4 border border-border border-dashed">
                  <Eye className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-dark">No Document Selected</h3>
                <p className="text-sm text-text-muted mt-2">Select a file from the explorer to preview its contents and properties.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploading(false)}
              className="absolute inset-0 bg-dark/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-dark">Upload Documents</h2>
                <button onClick={() => setIsUploading(false)} className="p-2 hover:bg-background rounded-lg transition-colors">
                  <X className="w-6 h-6 text-muted" />
                </button>
              </div>

              <div className="border-2 border-dashed border-primary/20 rounded-2xl p-12 flex flex-col items-center text-center bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-white rounded-full shadow-premium flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Plus className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-dark">Drag & drop files here</h3>
                <p className="text-sm text-text-muted mt-2">Maximum file size: 50MB. Supported formats: PDF, ZIP, DOCX, JPG.</p>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex justify-end gap-3">
                <button onClick={() => setIsUploading(false)} className="px-6 py-2 border border-border rounded-lg font-semibold text-dark hover:bg-background transition-all">Cancel</button>
                <button className="btn-primary px-8">Start Upload</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CMS;
