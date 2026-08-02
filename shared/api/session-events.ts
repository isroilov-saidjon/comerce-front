/**
 * API qatlami bilan sessiya modeli o'rtasidagi bir tomonlama signal.
 *
 * `shared/api` yuqori qatlamlarni (entities) bilmasligi kerak, shuning uchun
 * "sessiya tugadi" hodisasi shu yerda e'lon qilinadi — `entities/session` esa
 * unga obuna bo'lib, store'ni tozalaydi.
 */

type Listener = () => void;

const listeners = new Set<Listener>();

export function onSessionExpired(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function emitSessionExpired(): void {
  listeners.forEach((listener) => {
    listener();
  });
}
