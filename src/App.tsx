/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MainPresenter from './components/MainPresenter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F0F10] text-[#E5E7EB] antialiased selection:bg-[#FF3E00] selection:text-white">
      <MainPresenter />
    </div>
  );
}
