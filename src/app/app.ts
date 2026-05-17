import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  template: `
    <div class="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-white px-4 font-sans">
      <div class="max-w-md w-full bg-[#111111] border border-white/5 rounded-2xl p-8 text-center shadow-xl">
        <div class="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 2 11 13"></path>
            <path d="m22 2-7 20-4-9-9-4 20-7z"></path>
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-white mb-2">TCG Agent is Active</h1>
        <p class="text-neutral-400 text-sm mb-8">
          The Capital Guru Telegram verification bot is running and listening for orders in the admin channel.
        </p>
        <div class="bg-black/50 text-neutral-300 text-xs font-mono py-3 px-4 rounded-lg flex items-center justify-between border border-white/5">
          <span>Webhook Status</span>
          <span class="flex items-center gap-2 text-emerald-400">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Listening
          </span>
        </div>
      </div>
    </div>
  `
})
export class App {}
