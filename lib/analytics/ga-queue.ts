// GA4 の準備ができるまでイベントをためておく待ち行列。
//
// GA の初期化スクリプト（afterInteractive）より先にページの effect が動くと、
// sendGAEvent は送り先が無いためイベントを捨ててしまう（画面を開いた瞬間のイベントが届かない）。
// 準備ができるまで待ち、起きた順のまま送る。計測が無効な環境では時間切れで破棄する。

export type GaQueueOptions = {
  isReady: () => boolean;
  /** 準備を確かめる間隔（ミリ秒） */
  intervalMs?: number;
  /** この時間を過ぎても準備できなければ破棄する（ミリ秒） */
  timeoutMs?: number;
};

export function createGaQueue<T>(deliver: (item: T) => void, { isReady, intervalMs = 200, timeoutMs = 30_000 }: GaQueueOptions) {
  const pending: T[] = [];
  let timer: ReturnType<typeof setInterval> | null = null;

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
  };
  // 1件の失敗で残りを止めない
  const flush = () => {
    while (pending.length) {
      try {
        deliver(pending.shift()!);
      } catch (e) {
        console.warn("[analytics] send failed:", e instanceof Error ? e.message : e);
      }
    }
  };

  return function push(item: T): void {
    pending.push(item);
    if (isReady()) {
      stop();
      flush();
      return;
    }
    if (timer) return;
    const startedAt = Date.now();
    timer = setInterval(() => {
      if (isReady()) {
        stop();
        flush();
      } else if (Date.now() - startedAt > timeoutMs) {
        stop();
        pending.length = 0;
      }
    }, intervalMs);
  };
}

/** 共通レイアウトの GA4 タグが動き、送り先（dataLayer）ができているか */
export function isGaReady(): boolean {
  return Array.isArray((window as unknown as { dataLayer?: unknown[] }).dataLayer);
}
