import React from 'react';

// Renders text with **bold** as <strong>
function formatMessage(text) {
  const parts = (text || '').split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function UserBubble({ message }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-burgundy text-white px-4 py-3 shadow-sm">
        <p className="text-sm whitespace-pre-wrap">{message}</p>
      </div>
    </div>
  );
}

export function BotBubble({ message }) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white border border-slate-200 text-slate-800 px-4 py-3 shadow-sm">
        <div className="text-sm whitespace-pre-wrap leading-relaxed">
          {formatMessage(message)}
        </div>
      </div>
    </div>
  );
}
