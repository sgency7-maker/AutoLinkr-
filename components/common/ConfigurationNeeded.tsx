
import React from 'react';

const ConfigurationNeeded: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="p-8 bg-white rounded-lg shadow-lg text-center max-w-3xl">
        <h1 className="text-2xl md:text-3xl font-bold text-red-600 mb-4">Supabase Configuration Required</h1>
        <p className="text-md md:text-lg text-gray-700 mb-6">
          Welcome to AutoLinkr! To get started, you need to connect the app to your Supabase backend.
        </p>
        <div className="text-left bg-gray-50 p-6 rounded-md border border-gray-200">
          <p className="font-semibold text-gray-800 text-lg mb-3">Please follow these steps:</p>
          <ol className="list-decimal list-inside space-y-3 text-gray-600">
            <li>
              Open the file <code className="bg-gray-200 text-gray-800 px-2 py-1 rounded font-mono text-sm">services/supabase.ts</code> in your code editor.
            </li>
            <li>
              Inside this file, you will find two placeholder variables:
              <div className="my-2 p-3 bg-gray-200 rounded">
                <code className="text-gray-800 font-mono text-sm">const supabaseUrl = '...';</code><br/>
                <code className="text-gray-800 font-mono text-sm">const supabaseAnonKey = '...';</code>
              </div>
            </li>
            <li>
              Replace the placeholder strings with your actual <strong>Project URL</strong> and <strong>anon public API Key</strong> from your Supabase project dashboard (under Project Settings &gt; API).
            </li>
            <li>
              Save the file. The application should automatically reload with your new configuration.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationNeeded;
